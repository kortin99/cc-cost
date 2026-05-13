import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { emptyTokens, addUsage } from './cost.js';

function globJsonl(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...globJsonl(full));
    } else if (entry.isFile() && entry.name.endsWith('.jsonl')) {
      results.push(full);
    }
  }
  return results;
}

/**
 * Reads all .jsonl files under ~/.claude/projects/ and aggregates token usage.
 * @param {number} daysLimit  - 0 means all history
 * @returns {{ total, byDate, byProject }}
 */
export function collect(daysLimit) {
  const projectsDir = path.join(os.homedir(), '.claude', 'projects');
  const files = globJsonl(projectsDir);

  const cutoff = daysLimit > 0
    ? new Date(Date.now() - daysLimit * 86_400_000)
    : null;

  const total = emptyTokens();
  /** @type {Map<string, ReturnType<typeof emptyTokens>>} */
  const byDate = new Map();
  /** @type {Map<string, ReturnType<typeof emptyTokens> & { sessions: Set<string> }>} */
  const byProject = new Map();

  // Claude Code encodes project paths as directory names by replacing "/" and "." with "-".
  // Precompute once so we can strip the home prefix on any OS/username.
  const encodedHome = os.homedir().slice(1).replace(/[/\\.]/g, '-');

  for (const file of files) {
    const projDir = path.basename(path.dirname(file));
    const withoutLeadingDash = projDir.replace(/^-/, '');
    const projName = withoutLeadingDash.startsWith(encodedHome)
      ? '~/' + withoutLeadingDash.slice(encodedHome.length).replace(/^-/, '')
      : projDir;

    let raw;
    try {
      raw = fs.readFileSync(file, 'utf8');
    } catch {
      continue;
    }

    for (const line of raw.split('\n')) {
      if (!line.trim()) continue;

      let d;
      try { d = JSON.parse(line); } catch { continue; }

      const ts = d.timestamp ?? '';
      if (ts) {
        const msgDate = new Date(ts);
        if (isNaN(msgDate.getTime())) continue;
        if (cutoff && msgDate < cutoff) continue;
      }

      const usage = d.usage ?? d.message?.usage;
      if (!usage) continue;

      const dateStr = ts ? ts.slice(0, 10) : 'unknown';

      addUsage(total, usage);

      if (!byDate.has(dateStr)) byDate.set(dateStr, emptyTokens());
      addUsage(byDate.get(dateStr), usage);

      if (!byProject.has(projName)) {
        byProject.set(projName, { ...emptyTokens(), sessions: new Set() });
      }
      const proj = byProject.get(projName);
      addUsage(proj, usage);

      const sid = d.sessionId ?? d.session_id;
      if (sid) proj.sessions.add(sid);
    }
  }

  return { total, byDate, byProject };
}
