# Contributing to claude-cost-lite

Thank you for your interest in contributing!

## Getting Started

1. Fork the repository and clone it locally
2. Install dependencies: `npm install`
3. Make your changes in a new branch: `git checkout -b feat/your-feature`
4. Test your changes: `node bin/claude-cost-lite.js`
5. Commit using [Conventional Commits](https://www.conventionalcommits.org/): `feat: add X` / `fix: correct Y`
6. Open a pull request against `main`

## Project Structure

```
bin/claude-cost-lite.js      CLI entry point (commander config, option parsing)
src/collect.js      Reads ~/.claude/ jsonl files and aggregates token counts
src/cost.js         Price config and cost calculation helpers
src/display.js      Terminal output formatting
```

## Coding Style

- Pure ESM (no CommonJS)
- No build step — source is published directly
- Avoid external dependencies unless absolutely necessary
- Keep each module focused on a single responsibility

## Reporting Bugs

Please use the [bug report template](.github/ISSUE_TEMPLATE/bug_report.yml) and include:
- Your OS and Node.js version
- The exact command you ran
- The full output (redact any personal data)

## Suggesting Features

Open a [feature request](.github/ISSUE_TEMPLATE/feature_request.yml) with a clear description of the problem and proposed solution.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
