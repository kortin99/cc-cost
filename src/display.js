import { calcCost } from './cost.js';

const COL = {
  reset:  '\x1b[0m',
  bold:   '\x1b[1m',
  dim:    '\x1b[2m',
  cyan:   '\x1b[36m',
  green:  '\x1b[32m',
  yellow: '\x1b[33m',
  blue:   '\x1b[34m',
};

function fmt(n) {
  return String(n.toLocaleString('en-US')).padStart(14);
}

function bar(value, maxValue, width = 30) {
  const filled = maxValue > 0 ? Math.round(width * value / maxValue) : 0;
  return '█'.repeat(filled) + '░'.repeat(width - filled);
}

export function printSummary({ total, byDate, byProject }, prices, opts = {}) {
  const { daysLimit = 0, simple = false } = opts;
  const totalCost = calcCost(total, prices);

  const knownDates = [...byDate.keys()].filter(d => d !== 'unknown').sort();
  let periodStr;
  if (knownDates.length > 0) {
    periodStr = `${knownDates[0]} ~ ${knownDates.at(-1)}`;
    if (daysLimit > 0) periodStr += `  (last ${daysLimit} days)`;
  } else {
    periodStr = 'all history';
  }

  const LINE = '═'.repeat(60);
  const DASH = '─'.repeat(60);

  console.log();
  console.log(`${COL.bold}${COL.cyan}${'═'.repeat(60)}${COL.reset}`);
  console.log(`${COL.bold}  claude-cost-lite — Claude Code Usage Report${COL.reset}`);
  console.log(`  Period: ${COL.dim}${periodStr}${COL.reset}`);
  console.log(`${COL.cyan}${LINE}${COL.reset}`);
  console.log(`  input tokens:       ${COL.yellow}${fmt(total.input)}${COL.reset}`);
  console.log(`  output tokens:      ${COL.yellow}${fmt(total.output)}${COL.reset}`);
  console.log(`  cache write tokens: ${COL.yellow}${fmt(total.cacheCreate)}${COL.reset}`);
  console.log(`  cache read tokens:  ${COL.yellow}${fmt(total.cacheRead)}${COL.reset}`);
  console.log(`  ${'─'.repeat(56)}`);

  const parts = {
    'input':       total.input       * prices.input       / 1e6,
    'output':      total.output      * prices.output      / 1e6,
    'cache write': total.cacheCreate * prices.cacheCreate / 1e6,
    'cache read':  total.cacheRead   * prices.cacheRead   / 1e6,
  };
  const maxCost = Math.max(...Object.values(parts), 0.000001);

  console.log();
  for (const [label, value] of Object.entries(parts)) {
    const b = bar(value, maxCost);
    console.log(`  ${label.padEnd(14)} ${COL.blue}${b}${COL.reset}  ${COL.green}$${value.toFixed(4)}${COL.reset}`);
  }
  console.log();
  console.log(`  ${'Total (est.)'.padEnd(44)} ${COL.bold}${COL.green}$${totalCost.toFixed(4)}${COL.reset}`);
  console.log(`  ${COL.dim}Priced at Sonnet 4 rates. Third-party providers may differ.${COL.reset}`);

  if (simple) {
    console.log();
    return;
  }

  // ── Top projects ────────────────────────────────────────────────
  console.log();
  console.log(`${COL.cyan}${DASH}${COL.reset}`);
  console.log(`${COL.bold}  Top 10 Projects${COL.reset}`);
  console.log(`${COL.cyan}${DASH}${COL.reset}`);

  const sortedProjects = [...byProject.entries()]
    .sort(([, a], [, b]) => calcCost(b, prices) - calcCost(a, prices))
    .slice(0, 10);

  for (const [name, v] of sortedProjects) {
    const c = calcCost(v, prices);
    const sessions = v.sessions?.size ?? 0;
    const shortName = name.length > 38 ? name.slice(0, 35) + '...' : name;
    console.log(`  ${shortName.padEnd(38)} ${COL.green}$${c.toFixed(4).padStart(9)}${COL.reset}  ${COL.dim}${sessions} session(s)${COL.reset}`);
  }

  // ── Recent 14 days ──────────────────────────────────────────────
  console.log();
  console.log(`${COL.cyan}${DASH}${COL.reset}`);
  console.log(`${COL.bold}  Last 14 Days${COL.reset}`);
  console.log(`${COL.cyan}${DASH}${COL.reset}`);

  const recentDates = [...byDate.keys()]
    .filter(d => d !== 'unknown')
    .sort()
    .reverse()
    .slice(0, 14);

  for (const date of recentDates) {
    const v = byDate.get(date);
    const c = calcCost(v, prices);
    const outK = Math.round(v.output / 1000);
    console.log(`  ${date}   out=${String(outK).padStart(5)}k tokens   ${COL.green}$${c.toFixed(4).padStart(9)}${COL.reset}`);
  }

  console.log();
}
