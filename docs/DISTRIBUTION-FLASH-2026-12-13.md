# Distribution Flash 2026-12-13 paste-and-post edition

> Numbers re-verified against the ledger and data branch at **2026-12-13 22:35 CST / 2026-12-13 14:35 UTC** (rolling 14-day window, 2026-11-29 14:30:48 UTC to 2026-12-13 14:30:48 UTC; 701 snapshots, 193 markets). Supersedes `DISTRIBUTION-FLASH-2026-12-11.md` (kept as archive; its 131 red / 2 open / SP500 max-exposure numbers are stale, do not post from it).
>
> Time-sensitive claim: one red episode is open at verification time, xyz:ANT #39 (peak 28.2 bps on ~$494M OI, opened 09:00 UTC, last sample 17.4 bps yellow). If it has resolved when you post, use the fallback line at the bottom of this file.
>
> Radar page: https://imokokok.github.io/hip3-oracle-guard/
> Pre-trade check: https://imokokok.github.io/hip3-oracle-guard/check.html

## Verified facts (rolling 14-day window, 2026-11-29 14:30 UTC to 2026-12-13 14:30 UTC)

- 701 snapshots sampled at 30-min intervals, two 60-minute gaps (12-09 11:00 to 12:00 UTC, 12-10 02:00 to 03:00 UTC). Do not claim zero gaps. 193 markets observed in the ledger.
- 115 red episodes (deviation >=20 bps on >$100M OI). 114 resolved, 1 open at verification time. Resolved durations: median 210 min (3.5h), longest 4,350 min (72.5h, xyz:BRENTOIL #7 at 65.9 bps).
- Serial offender: **xyz:SKHX, 38 red episodes**, peak 198.1 bps on ~$169M OI (episode #39, 12-09). Then xyz:SPCX 12, xyz:NVDA 11, xyz:MU 10, xyz:GOOGL 10.
- Largest exposure red in the window: xyz:ANT #33 at 25.5 bps on ~$498M OI. This supersedes the earlier SP500 #5 claim, which has rolled out of the 14-day window.
- Largest deviation: xyz:SKHX #39 at 198.1 bps on ~$169M OI. Peak evidence in the ledger points to the exact snapshot for every episode.
- Trap episodes: 36. Six DEX deployments tombstoned (flx, vntl, hyna, km, abcd, cash).
- Open red at verification: xyz:ANT #39, peak 28.2 bps on ~$494M OI, last sample yellow at 17.4 bps. Peak snapshot `snapshot-2026-12-13T14-00-48-422Z.json`.

## Post 1, X, anchor on serial offender, post first

**EN:**

```
14 days of HIP-3 oracle monitoring: 115 red episodes (>=20 bps on >$100M OI), 114 self-resolved, median 3.5h. xyz:SKHX hit red 38 times, peak 198 bps on ~$169M OI. Append-only ledger, every number recomputable: https://imokokok.github.io/hip3-oracle-guard/
```

**中文:**

```
HIP-3 喂价监测 14 天：red 事件 115 次（偏差 ≥20bps 且未平仓 >$1 亿），114 次自行消解，中位 3.5 小时。xyz:SKHX 触发 38 次，峰值 198bps、未平仓约 $1.7 亿。台账只追加，每个数字可复算：https://imokokok.github.io/hip3-oracle-guard/
```

Then reply or quote it under any @HyperliquidX / @HyperFND post touching HIP-3 or oracle topics. Do not DM strangers.

## Post 2, X, pattern angle, post 4-6h after Post 1

**EN:**

```
The repeats are the story: xyz:SKHX hit red 38 times in 14 days, peak 198 bps on ~$169M OI. SPCX 12, NVDA 11, MU and GOOGL 10 each. Transients clear in hours, a feed that keeps returning to red is another class of event. https://github.com/imokokok/hip3-oracle-guard
```

**中文:**

```
重复触发才是重点：14 天内 xyz:SKHX 触发 38 次 red，峰值 198bps、未平仓约 $1.7 亿；SPCX 12 次，NVDA 11 次，MU 与 GOOGL 各 10 次。瞬时偏差几小时消解，反复回到 red 是另一类事件。台账：https://github.com/imokokok/hip3-oracle-guard
```

## Post 3, Hyperliquid Discord api-traders, discussion posture, not an ad

```
I've been running an independent oracle-risk radar over all HIP-3
markets for 14 days (30-min sampling, OI-weighted grading, append-only
incident ledger, raw snapshots on a public data branch).

So far: 115 red episodes (>=20 bps on >$100M OI), 114 self-resolved
(median 3.5h), 1 open at time of writing. xyz:SKHX accounts for 38 of
them, peaking at 198 bps on ~$169M OI. Largest exposure red in the window:
xyz:ANT #33 at 25.5 bps on ~$498M OI. Six DEX deployments tombstoned as
inactive. There were two 60-minute sampling gaps, disclosed rather than
smoothed over. Every episode keeps peak evidence pointing to the exact
snapshot.

Everything is open and recomputable:
github.com/imokokok/hip3-oracle-guard
Status page: imokokok.github.io/hip3-oracle-guard

Would appreciate feedback from anyone touching assetCtxs / oracle
feeds in prod, especially on whether OI-weighted thresholds match
what you guard against.
```

## Post 4, X, method angle, evergreen, safe any day

**EN:**

```
HIP-3 oracle risk, measured not asserted: 701 snapshots in 14 days across 193 markets, OI-weighted grading, append-only ledger with peak evidence pointing to exact snapshots. Two sampling gaps disclosed. https://imokokok.github.io/hip3-oracle-guard/
```

**中文:**

```
HIP-3 喂价风险，测量而非断言：14 天 701 次采样、覆盖 193 个市场，按未平仓加权分级，事件台账只追加且峰值证据指向具体快照。两次采样缺口如实披露。https://imokokok.github.io/hip3-oracle-guard/
```

## Post 5, X, tool announcement, pre-trade check

**EN:**

```
New: a 30-second pre-trade oracle check for any HIP-3 market. Type xyz:SKHX, get the live oracle-mark deviation grade plus its full incident history, computed in your browser from Hyperliquid's public API. https://imokokok.github.io/hip3-oracle-guard/check.html
```

**中文:**

```
新工具：HIP-3 下单前 30 秒喂价体检。输入 xyz:SKHX，立刻看到实时 oracle 与 mark 偏差分级以及全部事件历史，浏览器直连 Hyperliquid 公开 API，分级逻辑与雷达同源，零密钥。https://imokokok.github.io/hip3-oracle-guard/check.html
```

## Deployer outreach, trade[XYZ], namespaces xyz/abcd/coin/alpha

Channel: X reply or DM to **@tradexyz** (verified via DefiLlama/perps.ai listings). Do NOT contact lookalike accounts; official site is trade.xyz. Reporting, not pitching.

```
Reporting, not pitching: we run an independent oracle-mark deviation
radar over all HIP-3 markets. Your xyz namespace, rolling 14 days:

- 115 red episodes across all namespaces (>=20 bps on >$100M OI),
  114 self-resolved in a median of 3.5h, 1 open at time of writing
- xyz:SKHX is the repeat case: 38 red episodes, peak 198.1 bps on
  ~$169M OI
- SPCX 12, NVDA 11, MU and GOOGL 10 red episodes each
- Largest exposure: xyz:ANT #33 at 25.5 bps on ~$498M OI
- Currently open: xyz:ANT #39, peak 28.2 bps on ~$494M OI, last
  sample back in the yellow band at 17.4 bps
- Two 60-minute sampling gaps in the window, disclosed in the post

Everything is open and recomputable:
github.com/imokokok/hip3-oracle-guard
```

## Fallback if xyz:ANT #39 resolves before you post

Replace the open-episode line in Post 3 and the deployer outreach with:

```
All 115 red episodes in the 14-day window self-resolved, median 3.5h.
```

Do NOT reuse the 12-11 or 12-04 flash. Their episode counts, open cases and max-exposure attribution no longer match the ledger.
