# Changelog

All notable changes to **Drip Suite — Data Search, Viewer & Live DBs** (`dripgrep.drip-suite`) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.1] - 2026-12-29

### Fixed
- Bumped minimum VS Code engine requirement from `^1.100.0` to `^1.101.0` to match the bundled `dripgrep.dripgrep` and `dripgrep.dripdb-mcp` extensions.

## [0.2.0] - 2026-12-21

### Added
- **DripDB MCP (`dripgrep.dripdb-mcp`):** Bundled the opt-in MySQL, MariaDB & PostgreSQL MCP server in the extension pack (zero connections exposed until explicitly opted in).

## [0.1.5] - 2026-12-20

### Changed
- **Marketplace listing & MCP discoverability:** Refreshed the hero screenshot with Track sparklines and updated the extension pack description, categories (`AI`), keywords, badge bar, and README to surface DripGrep's built-in read-only MCP server (and linked optional DripDB MCP).

## [0.1.4] - 2026-12-16

### Changed
- **Updated Marketplace copy for `/dripview` Agent Skill:** Replaced legacy `@dripview` chat participant references with `/dripview` across the extension pack description and README.

## [0.1.3] - 2026-12-07

### Changed
- **Marketplace listing refresh:** Refreshed the Drip Suite hero screenshot at 1600×900.

## [0.1.2] - 2026-12-04

### Changed
- **Marketplace listing & packaging refresh:** Updated the Drip Suite hero screenshot and hardened VSIX packaging verification.

## [0.1.1] - 2026-12-01

### Changed
- **Marketplace listing refresh:** Updated the extension pack README with lightweight positioning copy and a clean hero screenshot.

## [0.1.0] - 2026-12-01

### Added
- **Initial `dripgrep.drip-suite` extension pack:** Installs the complete Drip data ecosystem in one click:
  - `dripgrep.dripgrep` (**DripGrep**) — Instant schema, regex, and typed `Col : Value` search across Parquet, Arrow/Feather, DuckDB, SQLite, Excel, CSV/TSV, JSONL/JSON, `.gz` streams, and live databases.
  - `dripgrep.dripview` (**DripView**) — DuckDB-powered data viewer with schema tree, live CodeMirror SQL editor, charts, and `@dripview` AI assistant.
  - `dripgrep.dripdb` (**DripDB**) — Secure MySQL & PostgreSQL connection provider for live search in DripGrep and SQL browsing/joins in DripView.
- **CI & OIDC release workflows:** Automated `vsce package` validation and keyless VS Code Marketplace + Open VSX publishing.
