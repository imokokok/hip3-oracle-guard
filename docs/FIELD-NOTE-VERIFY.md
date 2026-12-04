# Field Note 数据核验清单（2026-11-28）

每个断言 → 可引用来源。初稿所有数字均出自本清单，写作时不得引入清单外数字。

## 观测窗口
- 断言：雷达自 2026-11-26 16:30 UTC 起连续采样，30 分钟节拍，截至 2026-11-28 08:30 UTC。
- 来源：`git log origin/data --reverse` 首条 snapshot 2026-11-26T16:30:53Z；data 分支现存 115 份快照（30 天保留）。
- 台账激活：incidents.jsonl 最早 openedAt = 2026-11-28T06:30:48Z（**窗口只有 ~2 天，标题用 first 48 hours，不用 month**）。

## 观测宇宙
- 断言：73 个 HIP-3 喂价市场，跨 3 个活 DEX（xyz 44 / para 18 / io 5）+ 6 个已死亡 DEX（flx/vntl/hyna/km/abcd/cash，各 1 条墓志铭）。
- 来源：incidents.jsonl 73 个唯一 key，`dex` 字段计数；墓志铭判定=TOMBSTONE_WINDOW 96 快照（≈48h）全低活跃。

## 当前分级分布（2026-11-28 08:30 UTC）
- 断言：2 red / 64 yellow / 1 trap / 6 tombstone。
- 来源：incidents.jsonl 最新 episode 计数（python 复算脚本见会话记录）。

## Red 逐案锚定
- xyz:SOXL：peak dev 35.1 bps × OI 名义 $113.6M。
  原始快照 `snapshots/snapshot-2026-11-28T07-30-56-890Z.json`（data 分支）：`oraclePx 36.059 / markPx 36.186 / openInterest 3138386.96` → 35.096 bps，3.14M×36.186≈$113.6M ✓
- xyz:ANT：peak dev 27.1 bps × OI 名义 $257.1M。
  原始快照（peakSnapshot 字段引用）：`oraclePx 91.147 / markPx 91.395 / openInterest 2813459.86` → 27.135 bps ✓

## Trap 案例
- xyz:OURA：24h 成交 < $5,000（无新鲜成交）但 OI 仍持仓（名义 ~$527K）。
- 来源：incidents.jsonl OURA 行 + radar-core.mjs `TRAP_VOL_USD = 5000`。

## 事件动态（台账激活后 2 小时）
- 断言：73 个 episode 激活后 2h 内 9 个 resolved，时长 6.9–120.0 分钟，中位 84.9 分钟。
- 来源：openedAt/resolvedAt 差值复算；防抖=连续 3 次缺席（incident-ledger.mjs）。

## "偏离≠风险" 洞察（OI 加权）
- 断言：io:GPRO 偏离高达 169.4 bps 但仍为 yellow（名义未过 red 线）；64/73（88%）市场在观察名单上。
- 来源：incidents.jsonl peakDevBps 排序；分级逻辑=`RED_DEV_BPS 20 × RED_OI_USD $100M`、`YELLOW_DEV_BPS 15 或 (notional>$250M × dev≥10bps)`（radar-core.mjs:13-17）。

## 方法可复现
- 分级开源：scripts/radar-core.mjs（阈值常量导出，互斥判定序 missing>red>yellow>trap>white）。
- 台账开源：scripts/incident-ledger.mjs（事件状态机，防抖 3 连缺席≈90min，peak 证据引用快照文件名）。
- 快照存档：origin/data 分支 JSON，30 天保留，永不删除台账 incidents.jsonl 落 main。

## 边界（写作时必须保留）
1. 窗口仅 ~48h、单环境（Hyperliquid HIP-3）、快照 30 分钟节拍（不是逐笔）。
2. 指标=OI 加权偏离的**观察性注意力排序**，非清算风险估算；阈值与守卫库 guard 阈值无关（radar-core.mjs 头注释）。
3. 88% yellow 是阈值定义的结果，写作时表述为"分布画像"而非"普遍危险"。
4. 台账 seeding：73 episode 均在 06:30 激活时建账，2h 内 resolved 的 9 个是唯一真实"事件生命周期"样本，n=9 不写普遍规律。
