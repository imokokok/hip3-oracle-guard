# Distribution Flash — 2026-12-04 (paste-and-post, refreshed edition)

> ⚠️ Numbers re-verified against the ledger at **2026-12-04 15:30 UTC** (434 snapshots, 187 markets tracked, 8-day window). Supersedes `DISTRIBUTION-FLASH-2026-11-28.md` (kept as archive; its "tonight NVDA" framing is stale, do not post from it).
>
> Live at verify time: **xyz:SKHX episode #21** (opened 12-04 12:30 UTC, peak 51.2 bps on ~$182M OI, still red at last snapshot). If it has resolved when you post, glance at the status page and swap Post 1 for the fallback line at the bottom.
>
> Radar page: https://imokokok.github.io/hip3-oracle-guard/

## Verified facts (2026-12-04 15:30 UTC)

- Window: 2026-11-26 16:30 UTC, continuous 30-min sampling, zero gaps. 434 snapshots archived.
- 56 red episodes to date (deviation ≥20 bps on >$100M OI). 55 resolved, 1 open.
- Resolved durations: median 210 min (~3.5h), longest 1,170 min (~19.5h, xyz:ANT #6 at 47.7 bps).
- Serial offender: **xyz:SKHX, 17 red episodes**, peak 129.4 bps on ~$208M OI. Then NVDA 6, SOXL 6, SKHY 6, MU 5.
- Largest pure deviation (red band): xyz:SOXL #6 at 153.9 bps on ~$116M OI.
- Largest OI red: xyz:SP500 #3 at 31.5 bps on ~$445M OI.
- Canonical "deviation without exposure": xyz:MINIMAX at ~185 bps on ~$3M OI (yellow band).
- 6 DEX deployments tombstoned: flx, vntl, hyna, km, abcd, cash. (mkts is NOT counted; it went quiet in late Nov but is active again.)

## Post 1 — X (anchor: live red + cumulative) — post first

**EN (269 chars):**

```
8 days of HIP-3 oracle monitoring: 56 red episodes (≥20 bps on >$100M OI). 55 self-resolved, median 3.5h. One live now: xyz:SKHX, peak 51 bps on ~$182M OI, its 17th red event. Append-only ledger, every number recomputable: https://imokokok.github.io/hip3-oracle-guard/
```

**中文 (262 weighted chars):**

```
HIP-3 喂价监测 8 天：red 事件已累计 56 次（偏差 ≥20bps 且未平仓 >$1 亿），55 次自行消解，中位时长 3.5 小时。此刻仍有一次在发生：xyz:SKHX，峰值 51bps、未平仓约 $1.8 亿，已是该市场第 17 次。台账只追加，每个数字可复算：https://imokokok.github.io/hip3-oracle-guard/
```

Then reply/quote it under any @HyperliquidX / @HyperFND post touching HIP-3 or oracle topics. Do not DM strangers.

## Post 2 — X (pattern angle, post 4-6h after Post 1)

**EN (277 chars):**

```
56 red episodes in 8 days; transients resolve in hours, the longest ran 19.5h. The repeats are the story: xyz:SKHX alone hit red 17 times, peaking at 129 bps on ~$208M OI. Serial deviation on one feed is a different class of event. https://github.com/imokokok/hip3-oracle-guard
```

**中文 (246 weighted chars):**

```
8 天 56 次 red 事件，零人工干预：瞬时偏差数小时内自行消解，最长一次跑了 19.5 小时。真正值得看的是重复触发：xyz:SKHX 一个市场触发 17 次，峰值 129bps、未平仓约 $2 亿。同一喂价反复出事是另一类事件。台账：https://github.com/imokokok/hip3-oracle-guard
```

## Post 3 — Hyperliquid Discord #api-traders (discussion posture, not an ad)

```
I've been running an independent oracle-risk radar over all HIP-3
markets for 8 days (30-min sampling, OI-weighted grading, append-only
incident ledger, raw snapshots on a public data branch).

So far: 56 red episodes (≥20 bps on >$100M OI), 55 self-resolved
(median 3.5h), one live at time of writing. xyz:SKHX accounts for 17
of them, peaking at 129 bps on ~$208M OI. Largest pure deviation seen:
154 bps on xyz:SOXL at ~$116M OI. Six DEX deployments tombstoned as
inactive.

Everything is open and recomputable:
github.com/imokokok/hip3-oracle-guard
Status page: imokokok.github.io/hip3-oracle-guard

Would appreciate feedback from anyone touching assetCtxs / oracle
feeds in prod, especially on whether OI-weighted thresholds match
what you guard against.
```

## Post 4 — X (concentration angle, evergreen) — safe any day

**EN (270 chars):**

```
HIP-3 crossed ~50% of all Hyperliquid perp volume. 98% runs on one deployer's self-operated oracle relayers. The July SK Hynix wick showed what that layer does under stress. We measure it every 30 min, ledger is append-only: https://imokokok.github.io/hip3-oracle-guard/
```

**中文 (236 weighted chars):**

```
HIP-3 成交已占 Hyperliquid 半壁江山，其中 98% 的喂价来自单一部署者的自建中继网络（11 月下旬数据）。7 月海力士插针已经演示过这一层承压时的样子。我们每 30 分钟实测一次，事件台账只追加、可复算：https://imokokok.github.io/hip3-oracle-guard/
```

Reply/quote under any HIP-3 / trade[XYZ] news post. Volume-share figures sourced from BlockBeats/DefiLlama late Nov; re-glance before quoting a percentage in a reply thread.

## Post 5 — X (tool announcement: pre-trade check) — check page verified live (HTTP 200) on 2026-12-04

**EN (261 chars):**

```
New: a 30-second pre-trade oracle check for any HIP-3 market. Type xyz:SKHX, get the live oracle-mark deviation grade plus its full incident history, computed in your browser from Hyperliquid's public API. https://imokokok.github.io/hip3-oracle-guard/check.html
```

**中文 (226 weighted chars):**

```
新工具：HIP-3 下单前 30 秒喂价体检。输入 xyz:SKHX，立刻看到实时 oracle 与 mark 偏差分级 + 该市场全部事件历史，浏览器直连 Hyperliquid 公开 API，分级逻辑与雷达同源，零密钥。https://imokokok.github.io/hip3-oracle-guard/check.html
```

## Deployer outreach — trade[XYZ] (Hyperunit team, namespaces xyz/abcd/coin/alpha)

Channel: X reply/DM to **@tradexyz** (verified via DefiLlama/perps.ai listings). Do NOT contact lookalike accounts; official site is trade.xyz.

```
Reporting, not pitching: we run an independent oracle-mark deviation
radar over all HIP-3 markets. Your xyz namespace, 8 days of continuous
measurement:

- 56 red episodes across the namespace so far (>=20 bps on >$100M OI),
  55 self-resolved in a median 3.5h
- xyz:SKHX is the repeat case: 17 red episodes, peak 129.4 bps on
  ~$208M OI, one episode still open at time of writing
- Largest single deviation: xyz:SOXL at 153.9 bps on ~$116M OI
- Largest exposure: xyz:SP500 at 31.5 bps on ~$445M OI
- Ambient yellow-band cases: MINIMAX ~185 bps on ~$3M OI (deviation
  without a liquid path out)

Each episode keeps peak evidence with a pointer to the exact snapshot.
All data open: github.com/imokokok/hip3-oracle-guard
```

## Deployer outreach — para / io namespaces (X handles not yet verified)

Same template as above with their own numbers. Send nothing until you've
confirmed the official account from their site/docs (same rule as trade.xyz):
- **para**: TREAD around 87 bps on near-zero OI (yellow band; honest framing: "deviation without exposure", not a red alert)
- **io**: XIAOMI around 117 bps on near-zero OI, same framing
- Both are deviation-without-exposure cases, so lead with the radar's grading philosophy, not alarm

## Fallback for Post 1 (if SKHX #21 has resolved before posting)

```
8 days of HIP-3 oracle monitoring: 56 red episodes (≥20 bps on >$100M OI), all self-resolved so far, median 3.5h. The latest, xyz:SKHX #21, is the market's 17th red event. Append-only ledger, every number recomputable: https://imokokok.github.io/hip3-oracle-guard/
```

## Discipline reminders

1. Post 1 then Post 2 with a gap; Post 3 on Discord in the same window. Post 4 is the evergreen angle, safe any day. Post 5 is cleared (check page live, verified 2026-12-04).
2. Glance at the status page before every post; episode counts only go up, "one live now" is the only time-sensitive claim.
3. Engage replies. The community rewards builders who show up personally.
4. No paid promotion anywhere in this ecosystem.
5. The field note long-form stays unpublished until the awesome-list PRs land; the 30-day edition targets ~2026-12-26. These flashes are independent of that.
