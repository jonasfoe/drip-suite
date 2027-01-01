<div align="center">
  <img src="images/icon.png" alt="Drip Suite logo" width="80" />
  <h1>Drip Suite — Data Search, Viewer &amp; Live DBs (<code>dripgrep.drip-suite</code>)</h1>
  <p>
    All-in-one extension pack for exploring Parquet, Arrow/Feather, DuckDB, SQLite, Excel, CSV/TSV, JSONL/JSON, <code>.gz</code> streams, and live MySQL/PostgreSQL databases in VS Code.
  </p>
  <p>
    <strong>Lightweight by design:</strong> zero startup overhead, needs no Python or external runtimes, sends no telemetry, and leaves your built-in search and text editors untouched.
  </p>
  <p>
    <a href="#whats-included"><img src="https://img.shields.io/badge/Parquet-50ABF1?style=flat-square" alt="Apache Parquet" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/Arrow_%2F_Feather-1E293B?style=flat-square" alt="Apache Arrow / Feather" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/DuckDB-FFF000?style=flat-square" alt="DuckDB" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/SQLite-003B57?style=flat-square" alt="SQLite" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/Excel_(.xlsx)-217346?style=flat-square" alt="Excel (.xlsx)" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/CSV_%2F_TSV-475569?style=flat-square" alt="CSV / TSV" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/JSONL_%2F_JSON-334155?style=flat-square" alt="JSONL / JSON" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/.gz_Streams-64748B?style=flat-square" alt="Gzip Streams" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square" alt="MySQL" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square" alt="PostgreSQL" /></a>
    <a href="#whats-included"><img src="https://img.shields.io/badge/MCP_Server_(Read--Only)-10B981?style=flat-square" alt="Built-in Read-Only MCP Server" /></a>
  </p>
  <p>
    <a href="https://github.com/jonasfoe/drip-suite/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/jonasfoe/drip-suite/ci.yml?branch=main&style=flat-square&label=CI" alt="CI" /></a>
    <a href="https://marketplace.visualstudio.com/items?itemName=dripgrep.drip-suite"><img src="https://img.shields.io/github/v/release/jonasfoe/drip-suite?style=flat-square&label=VS%20Code%20Marketplace&color=007ACC" alt="VS Code Marketplace" /></a>
    <a href="https://open-vsx.org/extension/dripgrep/drip-suite"><img src="https://img.shields.io/open-vsx/v/dripgrep/drip-suite?style=flat-square&label=Open%20VSX" alt="Open VSX" /></a>
    <a href="#ai-native-development"><img src="https://img.shields.io/badge/development-AI--native-06B6D4?style=flat-square" alt="AI-Native Development" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square" alt="MIT License" /></a>
  </p>
</div>

<p align="center">
  <img src="images/screenshot-suite.png" alt="Drip Suite — DripGrep, DripView + /dripview AI, and DripDB working together in VS Code" width="860" />
  <br />
  <sub><em>The full Drip ecosystem in VS Code: <a href="https://marketplace.visualstudio.com/items?itemName=dripgrep.dripgrep">DripGrep</a> searching formats and databases (left), <a href="https://marketplace.visualstudio.com/items?itemName=dripgrep.dripview">DripView</a> + <code>/dripview</code> AI inspecting tables and SQL (center/right), and <a href="https://marketplace.visualstudio.com/items?itemName=dripgrep.dripdb">DripDB</a> connecting live MySQL &amp; PostgreSQL.</em></sub>
</p>

<details>
<summary><strong>▶ Watch the 2-minute ecosystem walkthrough (DripGrep + DripView + DripDB)</strong></summary>

<p align="center">
  <a href="https://github.com/user-attachments/assets/18856807-bc88-4644-b72c-54ca81bec99d">
    <img src="images/walkthrough-poster.png" alt="2-minute ecosystem walkthrough video (DripGrep + DripView + DripDB)" width="780" />
  </a>
  <br />
  <sub><em>2-minute walkthrough (1080p MP4) — Cross-format search in DripGrep, relational trace into DripView, <code>/dripview</code> AI Postgres join &amp; chart, and live DripDB browsing. Click the preview to watch.</em></sub>
</p>

</details>

## What's Included

Installing **Drip Suite** installs all four extensions together in one click:

| Extension | Role | Links |
| --- | --- | --- |
| **DripGrep** (`dripgrep.dripgrep`) | `Ctrl+Shift+F`-style Data Search sidebar (`Ctrl+Shift+Alt+F`) for schemas, regex, and typed `Col : Value` lookups, plus a built-in read-only MCP server (`catalog`, `head`, `search`, `where`) powered by the bundled native `dripgrep` binary | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=dripgrep.dripgrep) · [Open VSX](https://open-vsx.org/extension/dripgrep/dripgrep) · [GitHub](https://github.com/jonasfoe/dripgrep-vscode) |
| **DripView** (`dripgrep.dripview`) | DuckDB, Parquet, Arrow/Feather, SQLite, Excel & CSV/TSV viewer with schema sidebar, CodeMirror SQL editor, charts, and `/dripview` Agent Skill | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=dripgrep.dripview) · [Open VSX](https://open-vsx.org/extension/dripgrep/dripview) · [GitHub](https://github.com/jonasfoe/dripview) |
| **DripDB** (`dripgrep.dripdb`) | Optional MySQL & PostgreSQL connection provider (`SecretStorage`) adding live database search in DripGrep and cross-source SQL joins in DripView | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=dripgrep.dripdb) · [Open VSX](https://open-vsx.org/extension/dripgrep/dripdb) · [GitHub](https://github.com/jonasfoe/dripgrep-vscode-db) |
| **DripDB MCP** (`dripgrep.dripdb-mcp`) | Opt-in MySQL, MariaDB & PostgreSQL MCP server reusing DripDB connections with per-tool approval/review gates (zero connections exposed by default) | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=dripgrep.dripdb-mcp) · [Open VSX](https://open-vsx.org/extension/dripgrep/dripdb-mcp) · [GitHub](https://github.com/jonasfoe/dripdb-mcp) |

> **Looking for the standalone CLI?** Install the Rust CLI / Python wrapper directly with `uvx dripgrep` or `cargo install dripgrep` ([jonasfoe/dripgrep](https://github.com/jonasfoe/dripgrep)).

## Standalone & Modular

Each member extension works independently and communicates through open VS Code extension contracts (`dataViewerDeepLink` v1, `dataSearchSource` v1, and `dataConnectionProvider` v1). Even after installing **Drip Suite**, you can disable or uninstall any individual extension (for example, keeping only DripGrep + DripView without DripDB) at any time.

## AI-Native Development

This project is built using an **AI-native workflow**: AI coding agents write a large share of the implementation, while architecture, design decisions, review, and automated verification are human-directed.

## License

MIT — see [LICENSE](LICENSE).
