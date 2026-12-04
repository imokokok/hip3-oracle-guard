#!/usr/bin/env node
// window-report.mjs — 台账窗口统计（纯函数核心 + 零依赖 CLI）。
//
// 动机：field note 的每个数字都声称"可从台账复算"，那复算工具本身就该在
// 仓里。本模块是台账的唯一统计口径：给定时间窗口，输出 red 事件数、消解
// 时长分布、serial offender（重复触发市场）排名、极值等，供 30 天 field
// note 与状态页 repeat-offenders 区块共用（同源，零漂移）。
//
// 口径（全部基于"每 id 最新记录"）：
//   - red 事件：peakGrade === 'red' 且 openedAt 落在窗口内。
//   - 消解时长 = resolvedAt − openedAt（含防抖窗 ≈ +90min，如实报告不修正）。
//   - serial offender：窗口内按市场 key 聚合 red episode 计数。
//
// 用法：
//   node scripts/window-report.mjs --ledger <incidents.jsonl> --from <ISO> --to <ISO>
// 输出 JSON（stdout）。

import { readLedger } from './incident-ledger.mjs';

/** serial offender 参数：窗口 7 天，阈值 5 次 red（单次是噪声，连续是喂价质量）。 */
export const REPEAT_RED_DAYS = 7;
export const REPEAT_RED_THRESHOLD = 5;

/** 每 id 最新记录（台账 JSONL 允许同 id 追加更新行，以最后一条为准）。 */
export function latestById(incidents) {
  const map = new Map();
  for (const inc of incidents ?? []) {
    if (!inc?.id) continue;
    map.set(inc.id, inc);
  }
  return [...map.values()];
}

function median(sorted) {
  if (!sorted.length) return null;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

function durationMin(inc) {
  if (!inc.resolvedAt || !inc.openedAt) return null;
  const ms = new Date(inc.resolvedAt) - new Date(inc.openedAt);
  return Number.isFinite(ms) && ms >= 0 ? Math.round(ms / 60000) : null;
}

/**
 * 窗口统计。from/to 为 ISO 字符串（含端点，按 openedAt 比较）。
 * 只统计市场级事件（asset !== '*'）；DEX 墓碑单列计数。
 */
export function windowReport(incidents, from, to) {
  const recs = latestById(incidents);
  const inWin = recs.filter(
    (i) => i.asset !== '*' && String(i.openedAt ?? '') >= from && String(i.openedAt ?? '') <= to,
  );
  const reds = inWin.filter((i) => i.peakGrade === 'red');
  const durations = reds.map(durationMin).filter((d) => d !== null).sort((a, b) => a - b);
  const resolved = reds.filter((i) => i.status === 'resolved');

  const byKey = new Map();
  for (const i of reds) {
    const s = byKey.get(i.key) ?? { key: i.key, redCount: 0, worstDevBps: 0, worstNotionalUsd: 0 };
    s.redCount++;
    s.worstDevBps = Math.max(s.worstDevBps, i.peakDevBps ?? 0);
    s.worstNotionalUsd = Math.max(s.worstNotionalUsd, i.peakNotionalUsd ?? 0);
    byKey.set(i.key, s);
  }
  const serial = [...byKey.values()].sort((a, b) => b.redCount - a.redCount
    || b.worstDevBps - a.worstDevBps);

  const maxDev = reds.reduce((m, i) => ((i.peakDevBps ?? 0) > (m?.peakDevBps ?? -1) ? i : m), null);
  const maxNotional = reds.reduce((m, i) => ((i.peakNotionalUsd ?? 0) > (m?.peakNotionalUsd ?? -1) ? i : m), null);
  const tombs = recs.filter((i) => i.peakGrade === 'tombstone' || i.lastGrade === 'tombstone');

  return {
    window: { from, to },
    marketsObserved: new Set(inWin.map((i) => i.key)).size,
    redEpisodes: reds.length,
    redResolved: resolved.length,
    redOpen: reds.length - resolved.length,
    resolvedDurationMin: durations.length
      ? { min: durations[0], median: median(durations), max: durations[durations.length - 1] }
      : null,
    serialRanking: serial.slice(0, 10),
    maxDeviationRed: maxDev && { id: maxDev.id, key: maxDev.key, peakDevBps: maxDev.peakDevBps, peakNotionalUsd: maxDev.peakNotionalUsd },
    maxNotionalRed: maxNotional && { id: maxNotional.id, key: maxNotional.key, peakDevBps: maxNotional.peakDevBps, peakNotionalUsd: maxNotional.peakNotionalUsd },
    trapEpisodes: inWin.filter((i) => i.peakGrade === 'trap').length,
    tombstonedDexs: new Set(tombs.map((i) => i.dex)).size,
  };
}

/** 7 天窗口 serial offender（状态页 repeat-offenders 区块与窗口报告共用口径）。 */
export function repeatOffenders(incidents, now, { days = REPEAT_RED_DAYS, threshold = REPEAT_RED_THRESHOLD } = {}) {
  const from = new Date(new Date(now).getTime() - days * 86400000).toISOString();
  const recs = latestById(incidents).filter(
    (i) => i.asset !== '*' && i.peakGrade === 'red' && String(i.openedAt ?? '') >= from && String(i.openedAt ?? '') <= String(now),
  );
  const byKey = new Map();
  for (const i of recs) {
    const s = byKey.get(i.key) ?? { key: i.key, redCount: 0, worstDevBps: 0, worstNotionalUsd: 0, lastOpenedAt: '' };
    s.redCount++;
    s.worstDevBps = Math.max(s.worstDevBps, i.peakDevBps ?? 0);
    s.worstNotionalUsd = Math.max(s.worstNotionalUsd, i.peakNotionalUsd ?? 0);
    if (String(i.openedAt) > s.lastOpenedAt) s.lastOpenedAt = i.openedAt;
    byKey.set(i.key, s);
  }
  return [...byKey.values()]
    .filter((s) => s.redCount >= threshold)
    .sort((a, b) => b.redCount - a.redCount || b.worstDevBps - a.worstDevBps);
}

function main() {
  const args = process.argv.slice(2);
  const flagNames = ['--ledger', '--from', '--to'];
  const flags = {};
  for (const name of flagNames) {
    const i = args.indexOf(name);
    if (i >= 0 && args[i + 1] && !flagNames.includes(args[i + 1])) flags[name] = args[i + 1];
  }
  if (!flags['--ledger'] || !flags['--from'] || !flags['--to']) {
    console.error('usage: node scripts/window-report.mjs --ledger <incidents.jsonl> --from <ISO> --to <ISO>');
    process.exit(1);
  }
  const report = windowReport(readLedger(flags['--ledger']), flags['--from'], flags['--to']);
  process.stdout.write(JSON.stringify(report, null, 2) + '\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try { main(); } catch (e) { console.error(e); process.exit(1); }
}
