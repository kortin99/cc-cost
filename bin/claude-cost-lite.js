#!/usr/bin/env node

import { program } from 'commander';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { collect } from '../src/collect.js';
import { DEFAULT_PRICES } from '../src/cost.js';
import { printSummary } from '../src/display.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));

program
  .name('claude-cost-lite')
  .description('Analyze Claude Code token usage and cost from local ~/.claude/ data')
  .version(pkg.version)
  .option('-d, --days <n>', 'Only include the last N days (0 = all history)', '0')
  .option('-s, --simple', 'Show totals only, skip per-project and per-day breakdown')
  .option('--price-input <usd>', 'Override input price in $/M tokens')
  .option('--price-output <usd>', 'Override output price in $/M tokens')
  .option('--price-cache-write <usd>', 'Override cache write price in $/M tokens')
  .option('--price-cache-read <usd>', 'Override cache read price in $/M tokens');

program.parse();

const opts = program.opts();

const prices = { ...DEFAULT_PRICES };

function parsePrice(raw, name) {
  const n = parseFloat(raw);
  if (isNaN(n) || n < 0) {
    console.error(`claude-cost-lite: invalid price for ${name}: ${JSON.stringify(raw)}`);
    process.exit(1);
  }
  return n;
}

if (opts.priceInput)      prices.input       = parsePrice(opts.priceInput,      '--price-input');
if (opts.priceOutput)     prices.output      = parsePrice(opts.priceOutput,     '--price-output');
if (opts.priceCacheWrite) prices.cacheCreate = parsePrice(opts.priceCacheWrite, '--price-cache-write');
if (opts.priceCacheRead)  prices.cacheRead   = parsePrice(opts.priceCacheRead,  '--price-cache-read');

const daysLimit = parseInt(opts.days, 10);

process.stdout.write('Collecting usage data...\r');
const data = collect(daysLimit);

printSummary(data, prices, { daysLimit, simple: opts.simple });
