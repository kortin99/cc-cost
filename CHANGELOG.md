# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-05-14

### Added
- Initial release
- Read token usage from `~/.claude/projects/**/*.jsonl`
- Cost estimation based on Anthropic Claude Sonnet 4 pricing
- Breakdown by token type, project (top 10), and date (last 14 days)
- CLI flags: `--days`, `--simple`, `--price-input`, `--price-output`, `--price-cache-write`, `--price-cache-read`
- Colored terminal output with ASCII bar chart

[Unreleased]: https://github.com/kortin99/claude-cost-lite/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/kortin99/claude-cost-lite/releases/tag/v0.1.0
