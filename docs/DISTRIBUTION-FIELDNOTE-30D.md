# Distribution Field Note 30D (paste-and-post edition)

> **STATUS: NOT READY TO PUBLISH. DISTRIBUTION WINDOW EXPIRED.**
>
> Numbers recomputed at **2026-12-26T04:55:00Z** (12:55 CST) against `incidents.jsonl` at commit `4aa67a2` with:
>
> ```
> node scripts/window-report.mjs --ledger incidents.jsonl --from 2026-11-26T16:30:00Z --to 2026-12-26T04:55:00Z
> ```
>
> Publication gate: the long-form note and these posts wait for three awesome-list PRs to merge. As of 2026-12-26T04:55Z all three were still **open**, so the 30-day distribution window has expired. Do not post from this file until the PRs merge **and** the numbers are re-run on publish day.
>
> | PR | State at verification |
> |---|---|
> | sbs2001/awesome-hyperliquid#84 | open |
> | Celebit-Labs/awesome-hyperliquid#10 | open |
> | Celebit-Labs/awesome-hyperliquid-stocks#3 | open |
>
> Long-form draft: `docs/FIELD-NOTE-30D.md`
> Radar page: https://imokokok.github.io/hip3-oracle-guard/
> Pre-trade check: https://imokokok.github.io/hip3-oracle-guard/check.html

## Verified facts (window 2026-11-26T16:30:00Z to 2026-12-26T04:55:00Z)

- 213 markets observed in the window across the ledger namespaces. 1,506 snapshots archived in the window, three 60-minute gaps (12-09 11:00 to 12:00 UTC, 12-10 02:00 to 03:00 UTC, 12-18 19:30 to 20:30 UTC). Do not claim zero gaps.
- 219 red episodes (deviation >= 20 bps on > $100M OI). 218 resolved, 1 open at verification. Resolved durations: min 60 min, median 180 min (3h), max 4,350 min (72.5h, xyz:BRENTOIL#7 at 65.9 bps).
- 15 distinct markets produced the 219 red episodes. Top 10 account for 203 (92.7%). All red episodes belong to the xyz namespace.
- Serial offender: **xyz:SKHX, 74 red episodes**, 33.8% of all red, worst deviation 198.1 bps, worst notional across its episodes ~$263.3M. Then xyz:ANT 26, xyz:NVDA 23, xyz:MU 18, xyz:SPCX 18, xyz:SOXL 14, xyz:GOOGL 11.
- Largest deviation: xyz:EWY#19 at 461.4 bps on ~$108.2M OI, resolved in 1,590 min.
- Largest exposure: xyz:ANT#51 at 20.6 bps on ~$813.9M OI, resolved in 90 min.
- Trap episodes: 87, across 47 markets; 9 trap episodes open at verification. Six DEX deployments tombstoned (flx, vntl, hyna, km, abcd, cash).
- Latest grade distribution at verification: of 9,016 market-level records, 8,710 yellow (96.6%), 219 red (2.4%), 87 trap (1.0%), plus 6 tombstone records.
- Open red at verification: xyz:NVDA#41, peak 21.5 bps on ~$334.9M OI, opened 2026-12-26T03:00:53Z, last seen red 2026-12-26T04:00:53Z, one absent sample so far.

## Post 1, X, anchor on serial offender, post first

**EN (226 weighted chars):**

```
30 days of HIP-3 oracle monitoring: 219 red episodes (>=20 bps on >$100M OI), 218 self-resolved, median 3h, longest 72.5h. xyz:SKHX alone hit red 74 times. Append-only ledger, every number recomputable: https://imokokok.github.io/hip3-oracle-guard/
```

**中文（200 加权字符，非 ASCII 每个计 2）:**

```
HIP-3 喂价监测 30 天：red 事件 219 次（偏差 ≥20bps 且未平仓 >$1 亿），218 次自行消解，中位 3 小时，最长 72.5 小时。xyz:SKHX 触发 74 次，占三分之一。台账只追加，每个数字可复算：https://imokokok.github.io/hip3-oracle-guard/
```

Then reply or quote it under any @HyperliquidX / @HyperFND post touching HIP-3 or oracle topics. Do not DM strangers.

## Post 2, X, concentration angle, post 4 to 6h after Post 1

**EN (247 weighted chars):**

```
The repeats are the story: 15 markets hit red in 30 days, the top 10 account for 203 of 219 episodes. xyz:SKHX 74, xyz:ANT 26, xyz:NVDA 23. Most clear within 6h; a feed that keeps returning to red is another class of event. https://github.com/imokokok/hip3-oracle-guard
```

**中文（203 加权字符）:**

```
重复才是重点：30 天内 15 个市场触发过 red，前 10 个占 219 次里的 203 次。xyz:SKHX 74 次，xyz:ANT 26 次，xyz:NVDA 23 次。多数在 6 小时内消解，反复回到 red 的喂价是另一类事件。台账：https://github.com/imokokok/hip3-oracle-guard
```

## Post 3, X, method angle, evergreen

**EN (243 weighted chars):**

```
HIP-3 oracle risk, measured not asserted: 1,506 snapshots over 30 days across 213 markets, OI-weighted grading, append-only ledger with peak evidence pointing to exact snapshots. Three 60-minute sampling gaps disclosed. https://imokokok.github.io/hip3-oracle-guard/
```

**中文（176 加权字符）:**

```
HIP-3 喂价风险，测量而非断言：30 天 1,506 次快照、覆盖 213 个市场，按未平仓加权分级，事件台账只追加，峰值证据指向具体快照。三次 60 分钟采样缺口如实披露。https://imokokok.github.io/hip3-oracle-guard/
```

## Post 4, X, tool angle, evergreen

**EN (227 weighted chars):**

```
New: a 30-second pre-trade oracle check for any HIP-3 market. Type xyz:SKHX, get the live oracle-mark deviation grade plus its full incident history, computed in your browser from Hyperliquid public API. https://imokokok.github.io/hip3-oracle-guard/check.html
```

**中文（189 加权字符）:**

```
新工具：HIP-3 下单前 30 秒喂价体检。输入 xyz:SKHX，立刻看到实时 oracle 与 mark 偏差分级以及全部事件历史，浏览器直连 Hyperliquid 公开 API，分级逻辑与雷达同源，零密钥。https://imokokok.github.io/hip3-oracle-guard/check.html
```

## Post 5, Hyperliquid Discord api-traders, discussion posture, not an ad

```
I've been running an independent oracle-risk radar over all HIP-3
markets for 30 days: 30-min sampling, OI-weighted grading, append-only
incident ledger, raw snapshots on a public data branch.

Numbers from the ledger, recomputed 2026-12-26 04:55 UTC:

- 219 red episodes (>=20 bps on >$100M OI), 218 resolved, median 180
  min, longest 4,350 min. 1 open at time of writing, xyz:NVDA#41 at
  21.5 bps on ~$335M OI.
- Red is concentrated: 15 markets total. xyz:SKHX alone has 74
  episodes, peaking at 198.1 bps. Then xyz:ANT 26, xyz:NVDA 23.
- Largest deviation was xyz:EWY#19 at 461.4 bps on ~$108M OI.
  Largest exposure was xyz:ANT#51 at 20.6 bps on ~$814M OI, resolved
  in 90 minutes. Largest gap and largest risk are not the same event.
- 87 trap episodes, 6 DEX deployments tombstoned as inactive.

Three 60-minute sampling gaps in the window, disclosed rather than
smoothed over. Every episode keeps peak evidence pointing to the exact
snapshot.

Everything is open and recomputable:
github.com/imokokok/hip3-oracle-guard
Status page: imokokok.github.io/hip3-oracle-guard

Would appreciate feedback from anyone touching assetCtxs / oracle
feeds in prod, especially on whether OI-weighted thresholds match
what you guard against.
```

## 中文版 Discord 帖（同频道，可替换上帖）

```
我做了一个独立的 HIP-3 喂价风险雷达，已经连续跑了 30 天：30 分钟
采样、按未平仓加权分级、事件台账只追加、原始快照放在公开 data 分支。

以下数字按 2026-12-26 04:55 UTC 的台账复算：

- red 事件 219 次（偏差 ≥20bps 且未平仓 >$1 亿），218 次已消解，
  时长中位 180 分钟，最长 4,350 分钟。写作时 1 个 open：
  xyz:NVDA#41，21.5bps，未平仓约 $3.35 亿。
- red 高度集中：一共 15 个市场。xyz:SKHX 一个就 74 次，峰值
  198.1bps；其后 xyz:ANT 26 次，xyz:NVDA 23 次。
- 最大偏差是 xyz:EWY#19 的 461.4bps（未平仓约 $1.08 亿）；最大敞口
  是 xyz:ANT#51 的 20.6bps（未平仓约 $8.14 亿，90 分钟消解）。最大
  偏差和最大风险不是同一件事。
- trap 事件 87 次，6 个 DEX 部署被判定为墓碑。

窗口内有三次 60 分钟采样缺口，如实披露。每个事件的峰值证据都指向
具体快照文件。

全部开源可复算：
github.com/imokokok/hip3-oracle-guard
状态页：imokokok.github.io/hip3-oracle-guard

欢迎在做的朋友指正，特别是按未平仓加权的阈值是否对应你们真正在
防的那类风险。
```

## Deployer outreach, trade[XYZ], namespace xyz

Channel: X reply or DM to **@tradexyz** (verified via DefiLlama/perps.ai listings). Do NOT contact lookalike accounts; official site is trade.xyz. Reporting, not pitching.

**EN:**

```
Reporting, not pitching: we run an independent oracle-mark deviation
radar over all HIP-3 markets. Your xyz namespace, 30 days ending
2026-12-26 04:55 UTC:

- 219 red episodes across all namespaces (>=20 bps on >$100M OI),
  218 resolved in a median of 180 min, 1 open at time of writing
- All 219 red episodes are in the xyz namespace: 15 markets total
- xyz:SKHX is the repeat case: 74 red episodes, 33.8% of the total,
  worst deviation 198.1 bps, worst notional across its episodes ~$263.3M
- Then xyz:ANT 26, xyz:NVDA 23, xyz:MU 18, xyz:SPCX 18, xyz:SOXL 14
- Largest deviation: xyz:EWY#19 at 461.4 bps on ~$108M OI
- Largest exposure: xyz:ANT#51 at 20.6 bps on ~$814M OI, resolved in
  90 minutes
- Currently open: xyz:NVDA#41, peak 21.5 bps on ~$335M OI, last seen
  red at 04:00 UTC and absent from the 04:30 sample
- Three 60-minute sampling gaps in the window, disclosed

Everything is open and recomputable:
github.com/imokokok/hip3-oracle-guard
```

**中文:**

```
只做报告，不做推销：我们运营一个独立的 HIP-3 oracle-mark 偏差雷达，
覆盖全部 HIP-3 市场。你们的 xyz 命名空间，截至 2026-12-26 04:55 UTC
的 30 天：

- 全部命名空间 red 事件 219 次（偏差 ≥20bps 且未平仓 >$1 亿），
  218 次已消解，时长中位 180 分钟；写作时 1 个 open
- 219 次 red 全部落在 xyz 命名空间，共 15 个市场
- xyz:SKHX 是反复触发的案例：74 次 red，占全部 33.8%，最大偏差 198.1bps，
  各次事件中最大未平仓约 $2.63 亿
- 其后 xyz:ANT 26 次，xyz:NVDA 23 次，xyz:MU 18 次，xyz:SPCX 18 次，
  xyz:SOXL 14 次
- 最大偏差：xyz:EWY#19，461.4bps，未平仓约 $1.08 亿
- 最大敞口：xyz:ANT#51，20.6bps，未平仓约 $8.14 亿，90 分钟消解
- 当前 open：xyz:NVDA#41，峰值 21.5bps、未平仓约 $3.35 亿，
  04:00 UTC 最后一次采样仍为 red，04:30 采样缺席
- 窗口内三次 60 分钟采样缺口，如实披露

全部开源可复算：
github.com/imokokok/hip3-oracle-guard
```

## Fallback if xyz:NVDA#41 resolves before you post

Replace the open-episode line in Post 1, Post 5 and the deployer outreach with:

```
All 219 red episodes in the 30-day window self-resolved, median 180 min.
```

```
30 天窗口内 219 次 red 事件全部自行消解，中位 180 分钟。
```

If the numbers have moved by publish day, do NOT patch this file. Re-run `window-report.mjs` and `latestById`, then rewrite from the fresh output. Do not reuse `DISTRIBUTION-FLASH-2026-12-13.md` or earlier flashes: their rolling-window counts, open cases and serial ranking are stale.
