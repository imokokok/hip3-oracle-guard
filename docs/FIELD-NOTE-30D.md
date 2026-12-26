# Thirty Days of HIP-3 Oracle Risk, Measured

> **DRAFT v1, 2026-12-26. NOT FOR PUBLICATION YET.** Numbers recomputed at **2026-12-26T04:55:00Z** (12:55 CST) against `incidents.jsonl` at commit `4aa67a2` (ledger update 2026-12-26T04:31:11Z) with the single canonical tool:
>
> ```
> node scripts/window-report.mjs --ledger incidents.jsonl --from 2026-11-26T16:30:00Z --to 2026-12-26T04:55:00Z
> ```
>
> Holding condition: publish only after three awesome-list PRs merge (`sbs2001/awesome-hyperliquid#84`, `Celebit-Labs/awesome-hyperliquid#10`, `Celebit-Labs/awesome-hyperliquid-stocks#3`). All three were still open at 2026-12-26T04:55Z, so the distribution window for this draft is **expired**. Re-run the command above on publish day before posting anything.
>
> 中文版在英文版之后，从「三十天，不是四十八小时」开始。

We have watched every HIP-3 oracle feed on Hyperliquid since 2026-11-26 16:30 UTC: all markets, every ~30 minutes, grading each one on open-interest weighted oracle-mark deviation, and recording every state change in an append-only incident ledger. This note is the 30-day result. Every number below is printed by `scripts/window-report.mjs` or read from the same ledger with `latestById`.

## The headline

**Deviation is the ambient state. Exposure is the rare part. Repetition is the signal.**

Thirty days after the first snapshot, 96.6% of market-level records sit in the yellow watch band, yet only 219 episodes crossed into red, and 15 markets account for all of them. One market, xyz:SKHX, accounts for 74 of the 219. The 48-hour note asked whether its shape would hold at 30 days. Part of it did, part of it did not, and the part that broke is the more useful finding.

## Thirty days in one table

| Measure | Window value |
|---|---|
| Window | 2026-11-26T16:30:00Z to 2026-12-26T04:55:00Z |
| Markets observed | 213 |
| Red episodes (deviation >= 20 bps on > $100M OI) | 219 |
| Red resolved | 218 |
| Red open at verification | 1 |
| Resolved duration, min / median / max | 60 min / 180 min / 4,350 min |
| Red episodes from the top market (xyz:SKHX) | 74 (33.8%) |
| Trap episodes | 87 |
| Tombstoned DEX deployments | 6 |

Current grade distribution at the same cutoff, from `latestById`: of 9,016 market-level records, 8,710 are yellow (96.6%), 219 are red (2.4%), and 87 are trap (1.0%); 6 more records are tombstones. At that moment 102 episodes were open across all grades: 86 yellow, 9 trap, 1 red.

## What the 48-hour shape got right, and what it got wrong

The original 48-hour draft made claims that were true for two days of data. Re-tested at 30 days, several of them fail and are rewritten here. They are listed so the record shows exactly which sentences changed.

| 48-hour claim (2026-11-28) | Status at 30 days | Rewrite used in this note |
|---|---|---|
| 64 of 73 markets (88%) on the watchlist | Fails | 96.6% of 9,016 market-level latest records are yellow, across 213 markets observed |
| Two red markets, both unresolved | Fails | 219 red episodes across 15 markets; 218 resolved, 1 open |
| 9 episodes resolved, lasting 7 to 120 min, median 85 | Fails | 218 resolved episodes: min 60 min, median 180 min, max 4,350 min |
| Transient noise resolves inside two hours | Fails as a rule | 73 of 218 (33%) resolved within 2h, 167 (77%) within 6h, 216 (99%) within 24h |
| One market is a trap (xyz:OURA) | Fails as a snapshot | 87 trap episodes in the window; 9 trap episodes were open at verification. xyz:OURA is back in yellow |
| Six DEX deployments already dead | Holds | Still 6 tombstoned: flx, vntl, hyna, km, abcd, cash |
| Largest raw gaps sit in yellow (~169 bps on io:GPRO) | Holds, number stale | The single largest deviation in the ledger is mkts:BVIV at 2,429.3 bps on ~$818K, still yellow. io:GPRO later peaked at 590.6 bps, also yellow |
| Sampling had no gaps | Fails | 1,506 snapshots in window, with three 60-minute gaps, listed below |
| 115 snapshots so far | Fails | 1,506 snapshots archived in the window |
| 73 tracked markets | Fails | 213 markets observed in the window |
| n=9 resolved episodes is small | Resolved by time | n=218 resolved episodes |

## Red is concentrated, not diffuse

Red episodes are not spread thinly across the market set. They cluster.

- 15 distinct markets produced the 219 red episodes.
- The top 10 produced 203 of them (92.7%).
- xyz:SKHX produced 74 (33.8% of all red episodes). Next: xyz:ANT 26, xyz:NVDA 23, xyz:MU 18, xyz:SPCX 18, xyz:SOXL 14, xyz:GOOGL 11, xyz:BRENTOIL 8, xyz:SKHY 6, xyz:XYZ100 5.
- All 219 red episodes in the window belong to the `xyz` namespace. The other observed namespaces, `para`, `io` and `mkts`, never crossed the red threshold in 30 days.

The serial ranking from `window-report.mjs`:

| Market | Red episodes | Worst deviation | Worst notional |
|---|---|---|---|
| xyz:SKHX | 74 | 198.1 bps | ~$263.3M |
| xyz:ANT | 26 | 172.6 bps | ~$813.9M |
| xyz:NVDA | 23 | 169.4 bps | ~$410.7M |
| xyz:MU | 18 | 134.5 bps | ~$167.6M |
| xyz:SPCX | 18 | 70.4 bps | ~$146.1M |
| xyz:SOXL | 14 | 153.9 bps | ~$116.0M |
| xyz:GOOGL | 11 | 54.7 bps | ~$203.4M |
| xyz:BRENTOIL | 8 | 65.9 bps | ~$137.9M |
| xyz:SKHY | 6 | 85.4 bps | ~$157.2M |
| xyz:XYZ100 | 5 | 37.6 bps | ~$376.5M |

A feed that returns to red dozens of times is a different object from a feed that trips once. The first is a structural property of how that market is priced; the second can be a bad afternoon.

## The largest deviation and the largest exposure are not the same event

Two records bound the window:

- **Largest deviation:** xyz:EWY#19 at 461.4 bps on ~$108.2M OI. Peak snapshot `snapshot-2026-12-14T14-00-48-849Z.json`. It resolved after 1,590 minutes (26.5 hours).
- **Largest exposure:** xyz:ANT#51 at 20.6 bps on ~$813.9M OI. Peak snapshot `snapshot-2026-12-19T06-00-50-893Z.json`. It resolved in 90 minutes.

One moved 22 times further from its mark and carried an eighth of the open interest. The other barely cleared the 20 bps line on the largest notional the ledger has seen. OI weighting puts them in the same color band, which is the point: the grade is an attention ranking, not a severity score. It tells a human or an agent where to look first.

The same logic explains the counter-case. The widest raw gaps in the whole ledger are yellow because almost nobody holds positions there: mkts:BVIV peaked at 2,429.3 bps on ~$818K, xyz:KALSHI at 2,030.4 bps on ~$95K, xyz:KRAKEN at 1,499.2 bps on ~$40K. Deviation without exposure is noise.

## How long red lasts

Of the 218 resolved red episodes:

| Duration bucket | Episodes | Share |
|---|---|---|
| <= 1 hour | 2 | 0.9% |
| > 1h to <= 2h | 71 | 32.6% |
| > 2h to <= 3h | 37 | 17.0% |
| > 3h to <= 6h | 57 | 26.1% |
| > 6h to <= 12h | 33 | 15.1% |
| > 12h to <= 24h | 16 | 7.3% |
| > 24h | 2 | 0.9% |

Median 180 minutes (3 hours), p90 630 minutes (10.5 hours), p95 840 minutes (14 hours). 73 of 218 (33%) closed within 2 hours; 167 (77%) within 6 hours; 216 (99%) within 24 hours. Two did not: xyz:BRENTOIL#7 lasted 4,350 minutes (72.5 hours), from 2026-12-06 23:30 UTC to 2026-12-10 00:00 UTC, peaking at 65.9 bps on ~$137.9M OI; xyz:EWY#19 lasted 1,590 minutes.

So the 48-hour note's sentence was too clean. Transients do clear fast, but "inside two hours" describes only a third of the sample. What survives past six hours is about a quarter of all episodes, and that quarter is where the long tail lives.

Frequency also eased somewhat. Split the window into two equal halves at 2026-12-11 10:42 UTC: 136 red episodes opened in the first half and 83 in the second. Median resolved duration moved from 210 minutes to 165 minutes. This is a two-point comparison, not a trend claim, but it does not support a "things are getting worse" narrative.

## Traps and tombstones

- **Trap episodes:** 87 in the window across 47 distinct markets. A trap is 24h volume under $5,000 while open interest is still non-zero: positions exist, but there is no liquid path out. Nine trap episodes were open at verification. The largest trap episode by notional was para:10Y#39 at ~$1.40M on 3.4 bps, "no fresh prints, open interest remains". Traps are graded separately because the failure mode is illiquidity, not inaccuracy.
- **Tombstoned deployments:** 6 (flx, vntl, hyna, km, abcd, cash), unchanged since the 48-hour note. A tombstone requires 96 consecutive low-activity snapshots across a whole DEX, about 48 hours. Missing data never counts as death.

## How the measurement works

- **Sampling:** an external cron fires a GitHub `workflow_dispatch` every ~30 minutes. Each run snapshots every HIP-3 market's `oraclePx`, `markPx`, `openInterest` and 24h volume from Hyperliquid's `assetCtxs` and archives the JSON to a public data branch with 30-day retention. In this window the archive holds 1,506 snapshots. Three 60-minute gaps occurred, on 2026-12-09 11:00 to 12:00 UTC, 2026-12-10 02:00 to 03:00 UTC, and 2026-12-18 19:30 to 20:30 UTC. They are disclosed, not smoothed over.
- **Grading** (`scripts/radar-core.mjs`, thresholds exported as constants): `missing > red > yellow > trap > white`, evaluated exclusively. Red = deviation >= 20 bps **and** OI notional > $100M. Yellow = OI > 0 and (deviation >= 15 bps, or notional > $250M with deviation >= 10 bps). Trap = 24h volume < $5,000 with OI > 0. Tombstone = 96 consecutive low-activity snapshots across a whole DEX.
- **The incident ledger** (`scripts/incident-ledger.mjs`): a state machine over the snapshots. Episodes open on grade, close after 3 consecutive absences (about 90 minutes of debounce), keep peak evidence with a pointer to the exact snapshot file, and survive reopen as episode #n. It is append-only on `main` and never cleaned.
- **The window report** (`scripts/window-report.mjs`): the single statistics definition. Given a ledger and a window, it returns markets observed, red episodes, resolved/open counts, duration min/median/max, serial ranking, max deviation, max notional, trap count and tombstoned DEX count. The status page and this note read the same numbers from the same code.

## What this is not

- It is not tick-level data. 30-minute sampling sees episodes, not ticks. A deviation that appeared and vanished inside 29 minutes is invisible.
- It is not a liquidation-risk estimate. The grades are an observational attention ranking. The thresholds answer "where should a human or an agent look first" and are unrelated to the thresholds a trading guard would use for blocking.
- It is not a full 30-day event count from the first snapshot. Radar sampling began 2026-11-26 16:30 UTC, but the incident ledger was activated 2026-11-28 06:30 UTC. Red counts therefore begin at ledger activation and cover every episode opened inside the 30-day window since then.
- Red is xyz-only in this window. That is an observed fact about these 30 days, not a claim that other namespaces cannot trigger.
- It is not investment advice, and it is not a rating of any deployer.

## Live data

- Radar status page: https://imokokok.github.io/hip3-oracle-guard/
- Pre-trade single-market check: https://imokokok.github.io/hip3-oracle-guard/check.html
- Machine-readable alarms: `alarms.jsonl` plus RSS `feed.xml` on the status page
- Snapshot archive: the `data` branch; ledger: `incidents.jsonl` on `main` of [github.com/imokokok/hip3-oracle-guard](https://github.com/imokokok/hip3-oracle-guard)

---

# 三十天 HIP-3 喂价风险实测

> **草稿 v1，2026-12-26，暂不发布。** 所有数字于 **2026-12-26T04:55:00Z**（北京时间 12:55）按 commit `4aa67a2`（台账更新于 2026-12-26T04:31:11Z）的 `incidents.jsonl` 复算，命令为：
>
> ```
> node scripts/window-report.mjs --ledger incidents.jsonl --from 2026-11-26T16:30:00Z --to 2026-12-26T04:55:00Z
> ```
>
> 发布条件：三个 awesome-list PR 合并之后才可发布（`sbs2001/awesome-hyperliquid#84`、`Celebit-Labs/awesome-hyperliquid#10`、`Celebit-Labs/awesome-hyperliquid-stocks#3`）。截至 2026-12-26T04:55Z 三个仍为 open，本文的分发窗口已过期。发布当天须重跑上面的命令。

## 三十天，不是四十八小时

自 2026-11-26 16:30 UTC 起，我们持续观察 Hyperliquid 上每一个 HIP-3 喂价市场：全部市场，约每 30 分钟一次，按未平仓名义加权计算 oracle 与 mark 的偏差并分级，每一次状态变化都写入只追加的事件台账。这是 30 天的结果。下面每个数字都直接来自 `scripts/window-report.mjs` 的输出，或用 `latestById` 从同一份台账读出。

**结论先行：偏差是常态，敞口才是稀缺项，重复才是信号。**

第一份快照过去 30 天后，96.6% 的市场级最新记录落在黄色观察带，但真正越过红线的只有 219 次事件，且集中在 15 个市场。单是 xyz:SKHX 一个市场就贡献了 74 次。48 小时那篇曾问：这个形态到 30 天还成立吗？一部分成立，一部分不成立，而不成立的那部分更有用。

## 一张表看完全窗

| 指标 | 窗口值 |
|---|---|
| 窗口 | 2026-11-26T16:30:00Z 至 2026-12-26T04:55:00Z |
| 观测市场数 | 213 |
| red 事件数（偏差 ≥20bps 且未平仓名义 >$1 亿） | 219 |
| red 已消解 | 218 |
| 核对时仍 open 的 red | 1 |
| 已消解时长：最短 / 中位 / 最长 | 60 分钟 / 180 分钟 / 4,350 分钟 |
| 触发最多的市场（xyz:SKHX） | 74 次（33.8%） |
| trap 事件数 | 87 |
| 墓碑 DEX 数 | 6 |

同一截止时刻的分级分布（`latestById`）：9,016 条市场级记录中，黄色 8,710 条（96.6%），红色 219 条（2.4%），trap 87 条（1.0%）；另有 6 条墓碑记录。全部分级合计 102 个事件仍处于 open：黄色 86、trap 9、red 1。

## 48 小时形态：哪些成立，哪些必须改写

48 小时初稿里的断言，在 30 天数据下逐条重测。失效的在这里改写并列出，方便对照原句。

| 48 小时断言（2026-11-28） | 30 天状态 | 本文改写 |
|---|---|---|
| 73 个市场中 64 个（88%）在观察名单 | 失效 | 213 个观测市场，9,016 条市场级最新记录中 96.6% 为黄色 |
| 两个 red 市场，均未解决 | 失效 | 219 次 red、15 个市场；218 已消解，1 个 open |
| 9 个事件消解，时长 7 到 120 分钟，中位 85 | 失效 | 218 个已消解：最短 60 分钟，中位 180 分钟，最长 4,350 分钟 |
| 瞬时偏差两小时内消解 | 作为规律失效 | 73/218（33%）在 2 小时内，167 个（77%）在 6 小时内，216 个（99%）在 24 小时内 |
| 一个 trap 市场（xyz:OURA） | 作为快照失效 | 窗口内 87 次 trap 事件，核对时 9 个 open；xyz:OURA 已回到黄色 |
| 六个 DEX 部署已死亡 | 成立 | 仍为 6 个：flx、vntl、hyna、km、abcd、cash |
| 最大原始偏差在黄色带（io:GPRO 约 169bps） | 方向成立，数字过时 | 台账最大偏差为 mkts:BVIV 的 2,429.3bps、名义约 $818K，仍为黄色；io:GPRO 后来峰值为 590.6bps，也是黄色 |
| 采样没有缺口 | 失效 | 窗口内 1,506 次快照，三次 60 分钟缺口，见下文 |
| 目前 115 次快照 | 失效 | 窗口内归档 1,506 次快照 |
| 跟踪 73 个市场 | 失效 | 窗口内观测 213 个市场 |
| n=9 样本太小 | 已被时间解决 | 已消解样本 n=218 |

## red 是集中的，不是弥散的

- 219 次 red 事件来自 15 个不同市场。
- 前 10 个市场占 203 次（92.7%）。
- xyz:SKHX 占 74 次，为全部 red 的 33.8%。其后是 xyz:ANT 26、xyz:NVDA 23、xyz:MU 18、xyz:SPCX 18、xyz:SOXL 14、xyz:GOOGL 11、xyz:BRENTOIL 8、xyz:SKHY 6、xyz:XYZ100 5。
- 窗口内 219 次 red 全部属于 `xyz` 命名空间。其余被观测的 `para`、`io`、`mkts` 在 30 天内没有越过红线。
- `window-report.mjs` 的 serial offender 排名见英文版表格：SKHX 74 次、最差 198.1bps、约 $263.3M；ANT 26 次、172.6bps、约 $813.9M；NVDA 23 次、169.4bps、约 $410.7M；MU 18 次、134.5bps、约 $167.6M；SPCX 18 次、70.4bps、约 $146.1M；SOXL 14 次、153.9bps、约 $116.0M；GOOGL 11 次、54.7bps、约 $203.4M；BRENTOIL 8 次、65.9bps、约 $137.9M；SKHY 6 次、85.4bps、约 $157.2M；XYZ100 5 次、37.6bps、约 $376.5M。

反复回到 red 的喂价，和偶发一次的是两类对象。前者是那个市场定价方式的结构性特征，后者可能只是一个糟糕的下午。

## 最大偏差和最大敞口不是同一件事

两个纪录框住了这个窗口：

- **最大偏差：** xyz:EWY#19，461.4bps，未平仓约 $108.2M，峰值快照 `snapshot-2026-12-14T14-00-48-849Z.json`，1,590 分钟后消解（26.5 小时）。
- **最大敞口：** xyz:ANT#51，20.6bps，未平仓约 $813.9M，峰值快照 `snapshot-2026-12-19T06-00-50-893Z.json`，90 分钟消解。

一个偏离幅度是另一个的 22 倍，敞口只有后者的八分之一；另一个只是勉强越过 20bps 线，却背着台账见过的最大名义敞口。未平仓加权把两者放进同一色带，这正是重点：分级是注意力排序，不是严重度打分，它告诉人或 agent 先看哪里。

同样的逻辑解释了反例。整本台账里最宽的原始偏差都是黄色，因为几乎没人在那里持仓：mkts:BVIV 峰值 2,429.3bps、名义约 $818K；xyz:KALSHI 2,030.4bps、约 $95K；xyz:KRAKEN 1,499.2bps、约 $40K。没有敞口的偏差就是噪声。

## red 会持续多久

218 个已消解 red 事件的时长分布：

| 时长区间 | 事件数 | 占比 |
|---|---|---|
| ≤1 小时 | 2 | 0.9% |
| >1 到 ≤2 小时 | 71 | 32.6% |
| >2 到 ≤3 小时 | 37 | 17.0% |
| >3 到 ≤6 小时 | 57 | 26.1% |
| >6 到 ≤12 小时 | 33 | 15.1% |
| >12 到 ≤24 小时 | 16 | 7.3% |
| >24 小时 | 2 | 0.9% |

中位 180 分钟（3 小时），p90 为 630 分钟（10.5 小时），p95 为 840 分钟（14 小时）。73/218（33%）在 2 小时内结束，167 个（77%）在 6 小时内，216 个（99%）在 24 小时内。两个例外：xyz:BRENTOIL#7 持续 4,350 分钟（72.5 小时），从 2026-12-06 23:30 UTC 到 2026-12-10 00:00 UTC，峰值 65.9bps、未平仓约 $137.9M；xyz:EWY#19 持续 1,590 分钟。

所以 48 小时那篇的句子太干净了。瞬时偏差确实消解得快，但「两小时内」只描述了三分之一样本。超过 6 小时的约占四分之一，长尾就住在这四分之一里。

频率也略有回落。把窗口在 2026-12-11 10:42 UTC 切成等长前后半段：前半段开了 136 次 red，后半段 83 次；已消解时长的中位从 210 分钟降到 165 分钟。这只是两点比较，不是趋势判断，但至少不支持「越来越糟」的叙事。

## trap 与墓碑

- **trap 事件：** 窗口内 87 次，覆盖 47 个市场。定义是 24 小时成交量低于 $5,000 但未平仓仍大于零：仓位还在，却没有流动性出口。核对时 9 个 open。按名义敞口最大的 trap 是 para:10Y#39，约 $1.40M、3.4bps，理由是「无新鲜成交，未平仓仍在」。trap 单独分级，因为它的失效模式是不流动性，不是定价不准。
- **墓碑部署：** 6 个（flx、vntl、hyna、km、abcd、cash），与 48 小时时一致。墓碑要求整个 DEX 连续 96 个快照低活跃，约 48 小时；数据缺失永远不算死亡。

## 测量方法

- **采样：** 外部 cron 约每 30 分钟触发一次 GitHub `workflow_dispatch`，每次从 Hyperliquid `assetCtxs` 抓取所有 HIP-3 市场的 `oraclePx`、`markPx`、`openInterest` 和 24 小时成交量，JSON 归档到公开 data 分支，保留 30 天。本窗口归档 1,506 次快照，出现三次 60 分钟缺口：2026-12-09 11:00 到 12:00 UTC、2026-12-10 02:00 到 03:00 UTC、2026-12-18 19:30 到 20:30 UTC，如实披露，不做平滑。
- **分级**（`scripts/radar-core.mjs`，阈值导出为常量）：`missing > red > yellow > trap > white`，互斥判定。Red = 偏差 ≥20bps **且** 未平仓名义 >$1 亿。Yellow = 未平仓 >0 且（偏差 ≥15bps，或名义 >$2.5 亿且偏差 ≥10bps）。Trap = 24 小时成交量 <$5,000 且未平仓 >0。Tombstone = 整个 DEX 连续 96 个快照低活跃。
- **事件台账**（`scripts/incident-ledger.mjs`）：跑在快照之上的状态机。事件按分级开启，连续 3 次缺席（约 90 分钟防抖）后关闭，峰值证据保留并指向具体快照文件，重开记为第 n 个 episode。台账只追加、不清理。
- **窗口报告**（`scripts/window-report.mjs`）：唯一的统计口径。输入台账和窗口，输出观测市场数、red 事件数、已消解与 open 数、时长最短/中位/最长、serial 排名、最大偏差、最大名义、trap 数和墓碑 DEX 数。状态页和本文读的是同一份代码的同一组数字。

## 这不是什么

- 不是逐笔数据。30 分钟采样看到的是事件，不是 tick；29 分钟内出现又消失的偏差对我们是不可见的。
- 不是清算风险估算。分级是观察性注意力排序，回答的是「人或 agent 应该先看哪里」，与交易守卫用于拦截的阈值无关。
- 不是从第一份快照起的完整 30 天事件计数。雷达采样始于 2026-11-26 16:30 UTC，但事件台账在 2026-11-28 06:30 UTC 才激活。因此 red 计数从台账激活时开始，覆盖之后落在这个 30 天窗口内的全部事件。
- 本窗口 red 全部来自 xyz。这是对这 30 天的观测事实，不是说其他命名空间不会触发。
- 不是投资建议，也不是对任何 deployer 的评级。

## 实时数据

- 雷达状态页：https://imokokok.github.io/hip3-oracle-guard/
- 下单前单市场检查：https://imokokok.github.io/hip3-oracle-guard/check.html
- 机器可读告警：状态页上的 `alarms.jsonl` 与 RSS `feed.xml`
- 快照归档在 `data` 分支，台账在 [github.com/imokokok/hip3-oracle-guard](https://github.com/imokokok/hip3-oracle-guard) 的 `main` 分支 `incidents.jsonl`

---

## Appendix: audit trail and reproduction (复核附录)

All window figures come from one command, run at 2026-12-26T04:55:00Z on commit `4aa67a2`:

```
node scripts/window-report.mjs --ledger incidents.jsonl --from 2026-11-26T16:30:00Z --to 2026-12-26T04:55:00Z
```

Output summary: marketsObserved 213, redEpisodes 219, redResolved 218, redOpen 1, resolvedDurationMin {min 60, median 180, max 4350}, trapEpisodes 87, tombstonedDexs 6, maxDeviationRed xyz:EWY#19 (461.4 bps, $108,152,050), maxNotionalRed xyz:ANT#51 (20.6 bps, $813,889,451).

Supplementary figures, all from the same ledger file with `latestById` (no separate statistics definition):

- Latest grade distribution at 2026-12-26T04:31:11Z ledger update: 9,022 latest records; 9,016 market-level (yellow 8,710 / red 219 / trap 87) plus 6 tombstone records.
- Open at verification: 102 total (yellow 86, trap 9, red 1). The open red is xyz:NVDA#41, opened 2026-12-26T03:00:53Z, peak 21.5 bps on ~$334.9M OI, last seen red at 2026-12-26T04:00:53Z, one absence so far (resolution requires 3 consecutive absences). Peak snapshot `snapshot-2026-12-26T04-00-53-064Z.json`.
- Duration buckets, halves comparison and distinct-market counts are computed from the same `latestById` records over the same window.
- Snapshot count and gaps: `git ls-tree -r --name-only data snapshots` filtered to the window (1,506 snapshots; gaps of 60 minutes on 12-09, 12-10 and 12-18 UTC).

Publication gate at verification time (2026-12-26T04:55Z):

| PR | State |
|---|---|
| sbs2001/awesome-hyperliquid#84 | open |
| Celebit-Labs/awesome-hyperliquid#10 | open |
| Celebit-Labs/awesome-hyperliquid-stocks#3 | open |
