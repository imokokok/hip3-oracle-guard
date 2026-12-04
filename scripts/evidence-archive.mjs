#!/usr/bin/env node
// evidence-archive.mjs — 把台账事件的峰值证据固化到 main 分支（零依赖 CLI）。
//
// 动机：radar 快照只有 30 天保留期（data 分支每月孤儿重建物理销毁历史），
// 而 incidents.jsonl 是永久的——每条 red/trap 事件的 peakSnapshot 指针会在
// 一个月后腐烂成死链，"每个数字可复算"的承诺随之失效。本模块在快照过期前
// 抢救证据：对每条市场级 red/trap 事件，从其 peakSnapshot 中提取该市场的
// 原始记录（含重算结果 + 记录哈希），写入 main 分支 evidence/ 目录。
//
// 边界（有意为之）：
//   - 只存市场级（asset !== '*'）事件；DEX 墓碑是 96 快照窗口的结论，
//     证据就是窗口本身，压缩单点没有意义（台账 reason 字段已保留判定依据）。
//   - 只存峰值时刻记录，不存整份快照（91KB/份 × 全量 ≈ MB/月，违背"事件级
//     增长"纪律）。峰值偏离 = |oracle−mark|/mark、名义 OI 都能从单市场记录
//     重算，这正是台账每条 peak 断言所需的全部输入。
//   - 快照已过期（保留期窗口外）则跳过并计数，绝不编造数据。
//   - recordSha256 的 canonical 形式 = JS JSON.stringify(record)：compact
//     （无空白）、键序为解析后的插入序、UTF-8 原样（非 ASCII 不转义）。
//     第三方复算：解析 JSON 后按同样规则重序列化再哈希（如 Python
//     json.dumps(obj, separators=(',',':'), ensure_ascii=False)）。
//
// 用法：
//   node scripts/evidence-archive.mjs --ledger <incidents.jsonl> \
//        --history <snapshotsDir> --dir <evidenceDir>
// 幂等：已存在的证据文件跳过（按文件名 = 事件 id 判定）。

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { classify } from './radar-core.mjs';
import { readLedger, latestById } from './incident-ledger.mjs';

// 与 incident-ledger.mjs 共享统计口径（latestById 单一实现，此处 re-export 供测试）
export { latestById };

/** 证据固化覆盖的事件级别（市场级 red + trap）。 */
export const EVIDENCE_GRADES = ['red', 'trap'];

/** 事件 id → 证据文件名（稳定、可由台账独立重导出）。 */
export function evidenceFileName(id) {
  return `${String(id).replace(/[^A-Za-z0-9._-]+/g, '-')}.json`;
}

/** 待固化的市场级 red/trap 事件（peakSnapshot 缺失的剔除——无证据不建档）。 */
export function evidenceTargets(incidents) {
  return latestById(incidents).filter(
    (i) => i.asset !== '*' && EVIDENCE_GRADES.includes(i.peakGrade) && i.peakSnapshot,
  );
}

/**
 * 从快照构建单条事件证据。返回 null 表示快照里找不到该市场（数据缺失，不编造）。
 * record 原样保留（诚实成本：保留原始字符串精度），recomputed 与分级同源。
 */
export function buildEvidenceRecord(inc, snapshot) {
  const dex = (snapshot?.dexs ?? []).find((d) => d.dex === inc.dex && !d.error);
  const asset = dex?.assets?.find((a) => a.asset === inc.asset);
  if (!asset) return null;
  const c = classify(asset);
  const recordJson = JSON.stringify(asset);
  return {
    id: inc.id,
    key: inc.key,
    episode: inc.episode ?? 1,
    peakGrade: inc.peakGrade,
    peakDevBps: inc.peakDevBps,
    peakNotionalUsd: inc.peakNotionalUsd,
    peakTs: inc.peakTs,
    source: { snapshot: inc.peakSnapshot, sampledAt: snapshot?.sampledAt ?? null },
    record: asset,
    recomputed: {
      grade: c.grade,
      devBps: c.devBps !== null ? Math.round(c.devBps * 10) / 10 : null,
      notionalUsd: c.notionalUsd !== null ? Math.round(c.notionalUsd) : null,
      reason: c.reason,
    },
    recordSha256: createHash('sha256').update(recordJson).digest('hex'),
  };
}

function main() {
  const args = process.argv.slice(2);
  const flagNames = ['--ledger', '--history', '--dir'];
  const flags = {};
  for (const name of flagNames) {
    const i = args.indexOf(name);
    if (i >= 0 && args[i + 1] && !flagNames.includes(args[i + 1])) flags[name] = args[i + 1];
  }
  if (!flags['--ledger'] || !flags['--history'] || !flags['--dir']) {
    console.error('usage: node scripts/evidence-archive.mjs --ledger <incidents.jsonl> --history <snapshotsDir> --dir <evidenceDir>');
    process.exit(1);
  }
  const incidents = readLedger(flags['--ledger']);
  const targets = evidenceTargets(incidents);
  fs.mkdirSync(flags['--dir'], { recursive: true });

  let written = 0, skippedExisting = 0, missingSnapshot = 0, marketNotFound = 0;
  for (const inc of targets) {
    const file = path.join(flags['--dir'], evidenceFileName(inc.id));
    if (fs.existsSync(file)) { skippedExisting++; continue; }
    const snapPath = path.join(flags['--history'], inc.peakSnapshot);
    if (!fs.existsSync(snapPath)) { missingSnapshot++; continue; }
    let snapshot = null;
    try { snapshot = JSON.parse(fs.readFileSync(snapPath, 'utf8')); } catch { missingSnapshot++; continue; }
    const rec = buildEvidenceRecord(inc, snapshot);
    if (!rec) { marketNotFound++; continue; }
    fs.writeFileSync(file, JSON.stringify(rec, null, 2) + '\n');
    written++;
  }
  console.log(`# evidence archive: ${targets.length} targets, ${written} written, ${skippedExisting} existing, ${missingSnapshot} snapshot expired/missing, ${marketNotFound} market not in snapshot`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try { main(); } catch (e) { console.error(e); process.exit(1); }
}
