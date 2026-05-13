# claude-cost-lite

[![npm version](https://img.shields.io/npm/v/claude-cost-lite)](https://npmjs.com/package/claude-cost-lite)
[![npm downloads](https://img.shields.io/npm/dm/claude-cost-lite)](https://npmjs.com/package/claude-cost-lite)
[![CI](https://github.com/kortin99/claude-cost-lite/actions/workflows/ci.yml/badge.svg)](https://github.com/kortin99/claude-cost-lite/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/node/v/claude-cost-lite)](package.json)

> Analyze your [Claude Code](https://claude.ai/code) token usage and estimated cost — straight from local `~/.claude/` data, no API key needed.

```
════════════════════════════════════════════════════════════
  cc-cost — Claude Code Usage Report
  Period: 2026-04-01 ~ 2026-05-13
════════════════════════════════════════════════════════════
  input tokens:            2,988,348
  output tokens:           3,890,356
  cache write tokens:    121,910,739
  cache read tokens:     364,158,019
  ────────────────────────────────────────────────────────

  input          █░░░░░░░░░░░░░░░░░░░░░░░░░░░░░   $8.97
  output         ████░░░░░░░░░░░░░░░░░░░░░░░░░░  $58.36
  cache write    ██████████████████████████████  $457.17
  cache read     ███████░░░░░░░░░░░░░░░░░░░░░░░  $109.25

  Total (est.)                                   $633.74
  Priced at Sonnet 4 rates. Third-party providers may differ.
```

## Features

- **Zero config** — reads directly from `~/.claude/projects/**/*.jsonl`
- **No API key** — works entirely offline from local Claude Code files
- **Cost breakdown** — per token type, per project, per day
- **Custom pricing** — override any price for third-party Claude providers
- **Lightweight** — single dependency ([commander](https://github.com/tj/commander.js))

## Requirements

- Node.js >= 18
- [Claude Code](https://claude.ai/code) installed and used at least once

## Usage

No installation needed. Just run:

```bash
npx claude-cost-lite [options]

Options:
  -V, --version              Output the version number
  -d, --days <n>             Only include the last N days (0 = all history) (default: "0")
  -s, --simple               Show totals only, skip per-project and per-day breakdown
  --price-input <usd>        Override input price in $/M tokens
  --price-output <usd>       Override output price in $/M tokens
  --price-cache-write <usd>  Override cache write price in $/M tokens
  --price-cache-read <usd>   Override cache read price in $/M tokens
  -h, --help                 Display help
```

### Examples

```bash
# Full report (all history)
npx claude-cost-lite

# Last 7 days only
npx claude-cost-lite --days 7

# Show total cost only
npx claude-cost-lite --simple

# Use custom pricing (e.g. AWS Bedrock)
npx claude-cost-lite --price-input 3.00 --price-output 15.00 --price-cache-write 3.75 --price-cache-read 0.30
```

## Default Pricing

Prices follow [Anthropic's official Claude Sonnet 4 pricing](https://www.anthropic.com/pricing):

| Token type  | Price ($/M tokens) |
|-------------|-------------------|
| Input       | $3.00             |
| Output      | $15.00            |
| Cache write | $3.75             |
| Cache read  | $0.30             |

> These are estimates. Actual charges depend on your provider and plan.

## How It Works

Claude Code stores conversation history as `.jsonl` files under `~/.claude/projects/`. Each line is a JSON record that may contain a `usage` field with token counts. `claude-cost-lite` reads these files, aggregates the counts, and multiplies by the configured prices.

No data is sent anywhere — everything runs locally.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

MIT © [kortin99](https://github.com/kortin99)
