import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE_ROOT =
  process.env.DATATOOLS_ROOT || path.resolve(__dirname, "..", "..");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, relPath), "utf8"));
}

// 1. Shared-core byte-identity check (mirrors root check-shared-drift.sh)
const SHARED_PAIRS = [
  [
    "dripgrep-vscode-db/src/tlsCore.ts",
    "dripdb-mcp/src/server/db/tlsCore.ts",
  ],
  [
    "dripdb-mcp/src/credentialInboxCore.ts",
    "dripview/src/credentialInboxCore.ts",
  ],
  [
    "dripgrep-vscode-db/src/sqlTokenizer.ts",
    "dripdb-mcp/src/server/sqlTokenizer.ts",
  ],
];

for (const [leftRel, rightRel] of SHARED_PAIRS) {
  const leftPath = path.join(WORKSPACE_ROOT, leftRel);
  const rightPath = path.join(WORKSPACE_ROOT, rightRel);
  if (!fs.existsSync(leftPath) || !fs.existsSync(rightPath)) {
    throw new Error(`Missing shared-core file: ${leftRel} or ${rightRel}`);
  }
  const leftBuf = fs.readFileSync(leftPath);
  const rightBuf = fs.readFileSync(rightPath);
  assert.ok(
    leftBuf.equals(rightBuf),
    `Shared-core drift detected between ${leftRel} and ${rightRel}`
  );
  console.log(`OK shared-core: ${leftRel} == ${rightRel}`);
}

// 2. Manifest & protocol wiring check
const suitePkg = readJson("drip-suite/package.json");
const vscodePkg = readJson("dripgrep-vscode/package.json");
const viewPkg = readJson("dripview/package.json");
const dbPkg = readJson("dripgrep-vscode-db/package.json");
const mcpPkg = readJson("dripdb-mcp/package.json");

const expectedPackIds = [vscodePkg, viewPkg, dbPkg, mcpPkg].map(
  (p) => `${p.publisher}.${p.name}`
);
assert.deepEqual(
  suitePkg.extensionPack,
  expectedPackIds,
  "drip-suite extensionPack does not match bundled extension manifests"
);
assert.equal(viewPkg.dataViewerDeepLink?.version, 1);
assert.ok(
  viewPkg.dataViewerDeepLink?.command,
  "dripview must declare dataViewerDeepLink.command"
);
assert.equal(dbPkg.dataSearchSource?.version, 1);
assert.equal(dbPkg.dataConnectionProvider?.version, 1);
assert.ok(
  Array.isArray(mcpPkg.extensionDependencies) &&
    mcpPkg.extensionDependencies.includes("dripgrep.dripdb"),
  "dripdb-mcp must depend on dripgrep.dripdb"
);
console.log("OK manifests & protocol declarations:", expectedPackIds.join(", "));

// 3. Live 3-repo pipeline smoke test: dripgrep -> dripgrep-vscode -> dripview DuckDB
const exe = process.platform === "win32" ? "dripgrep.exe" : "dripgrep";
const binCandidates = [
  process.env.DRIPGREP_BIN,
  path.join(WORKSPACE_ROOT, "dripgrep", "target", "debug", exe),
  path.join(WORKSPACE_ROOT, "dripgrep", "target", "release", exe),
].filter(Boolean);
const dripgrepBin = binCandidates.find((p) => fs.existsSync(p));
if (!dripgrepBin) {
  throw new Error(
    `dripgrep binary not found; checked: ${binCandidates.join(", ")}`
  );
}

const vscodeRequire = createRequire(
  path.join(WORKSPACE_ROOT, "dripgrep-vscode", "package.json")
);
const esbuild = vscodeRequire("esbuild");
const vscodeCoreEntry = [
  'export { computeFormatFilters } from "./src/shared/formats";',
  'export { discoverViewers, resolveViewer } from "./src/viewerProtocol";',
  'export { generateFileSql, generateMatchSql } from "./src/sqlGenerator";',
  'export { getFormatCapabilities } from "./src/capabilities";',
].join("\n");
const coreBundle = await esbuild.build({
  stdin: {
    contents: vscodeCoreEntry,
    resolveDir: path.join(WORKSPACE_ROOT, "dripgrep-vscode"),
    sourcefile: "verify-ecosystem-core-entry.ts",
    loader: "ts",
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
  target: "node20",
});
const coreModule = { exports: {} };
new Function("require", "module", "exports", coreBundle.outputFiles[0].text)(
  vscodeRequire,
  coreModule,
  coreModule.exports
);
const {
  computeFormatFilters,
  discoverViewers,
  generateFileSql,
  generateMatchSql,
  getFormatCapabilities,
  resolveViewer,
} = coreModule.exports;

const dripviewRequire = createRequire(
  path.join(WORKSPACE_ROOT, "dripview", "package.json")
);
const { DuckDBInstance } = dripviewRequire("@duckdb/node-api");

// Validate --type-list --json compatibility with dripgrep-vscode
const typeListRes = spawnSync(dripgrepBin, ["--type-list", "--json"], {
  encoding: "utf8",
});
assert.equal(typeListRes.status, 0, typeListRes.stderr);
const typeList = JSON.parse(typeListRes.stdout);
assert.ok(Array.isArray(typeList) && typeList.length > 0);
const computedFilters = computeFormatFilters(
  typeList,
  typeList.filter((s) => !s.defaultEnabled).map((s) => s.id)
);
assert.equal(computedFilters.noneSelected, false);
for (const spec of typeList) {
  const caps = getFormatCapabilities(spec.id);
  assert.ok(caps.label.length > 0);
}
console.log(`OK type-list contract: ${typeList.length} formats verified`);

// Validate viewer discovery against dripview's real package.json
const viewers = discoverViewers([
  { id: `${viewPkg.publisher}.${viewPkg.name}`, packageJSON: viewPkg },
]);
assert.equal(viewers.length, 1);
const routed = resolveViewer("parquet", viewers, {
  viewer: "auto",
  viewerByFormat: {},
});
assert.equal(routed.kind, "deepLink");
assert.equal(routed.command, viewPkg.dataViewerDeepLink.command);
console.log(`OK deep-link routing: parquet -> ${routed.command}`);

// Generate temp Parquet & CSV via dripview's real DuckDB engine, search with dripgrep,
// generate SQL via dripgrep-vscode, and execute generated SQL back in DuckDB.
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "drip-ecosystem-"));
const inst = await DuckDBInstance.create(":memory:");
const conn = await inst.connect();
try {
  const pqPath = path.join(tmpDir, "orders.parquet");
  const csvPath = path.join(tmpDir, "customers.csv");
  const pqSqlLit = pqPath.replace(/'/g, "''");

  await conn.run(`
    COPY (
      SELECT * FROM (VALUES
        (1, 'north', 'needle_alpha'),
        (2, 'south', 'other_row'),
        (3, 'west', 'another_row')
      ) AS t(id, region, note)
    ) TO '${pqSqlLit}' (FORMAT PARQUET);
  `);
  fs.writeFileSync(
    csvPath,
    "id,name,note\n10,alice,other\n20,bob,needle_beta\n"
  );

  for (const [needle, expectedFile, expectedVal, fmt] of [
    ["needle_alpha", pqPath, "needle_alpha", "parquet"],
    ["needle_beta", csvPath, "needle_beta", "csv"],
  ]) {
    const res = spawnSync(dripgrepBin, ["--json", needle, expectedFile], {
      encoding: "utf8",
    });
    assert.equal(res.status, 0, res.stderr);
    const events = res.stdout
      .trim()
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => JSON.parse(line));
    const match = events.find((e) => e.type === "match" && e.kind === "value");
    assert.ok(match, `expected value match for ${needle}`);

    const matchSql = generateMatchSql({
      path: match.path,
      format: fmt,
      table: match.table,
      match,
    });
    assert.ok(matchSql?.sql, `expected SQL for ${fmt} match`);

    const matchReader = await conn.runAndReadAll(matchSql.sql);
    const matchRows = matchReader.getRows();
    assert.equal(
      matchRows.length,
      1,
      `expected 1 row from generated ${fmt} match SQL:\n${matchSql.sql}`
    );
    assert.ok(
      matchRows[0].some((v) => String(v) === expectedVal),
      `expected ${expectedVal} in row ${JSON.stringify(matchRows[0], (_, v) => (typeof v === "bigint" ? v.toString() : v))}`
    );

    const fileSql = generateFileSql({
      path: match.path,
      format: fmt,
      table: match.table,
      matches: [match],
      truncated: false,
      pattern: needle,
      useRegex: false,
      matchCase: false,
      mode: "full_filter",
    });
    assert.ok(fileSql?.sql, `expected full_filter SQL for ${fmt}`);
    const fileReader = await conn.runAndReadAll(fileSql.sql);
    assert.equal(fileReader.getRows().length, 1);
    console.log(`OK 3-repo pipeline: ${fmt} (${needle}) -> SQL executed cleanly`);
  }
} finally {
  conn.closeSync();
  inst.closeSync();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log("ALL ECOSYSTEM CHECKS PASSED");
