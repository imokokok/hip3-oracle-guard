# Distribution Flash 2026-12-11 paste-and-post edition

> Numbers re-verified against the ledger at **2026-12-11 00:35 CST / 2026-12-10 16:35 UTC** (14-day window, 739 snapshots, 190 markets). Supersedes `DISTRIBUTION-FLASH-2026-12-04.md` (kept as archive; its 8-day numbers are stale, do not post from it).
>
> Time-sensitive claim: two red episodes open at verification time, xyz:SKHX #42 (127.4 bps on ~$170M OI, opened 14:00 UTC) and xyz:BRENTOIL #8 (35.5 bps on ~$133M OI, opened 01:31 UTC). If either has resolved when you post, use the fallback lines at the bottom.
>
> Radar page: https://imokokok.github.io/hip3-oracle-guard/

## Verified facts (14-day window, 2026-11-26 16:30 UTC to 2026-12-10 16:30 UTC)

- 739 snapshots sampled continuously at 30-min intervals, zero gaps. 190 markets observed.
- 131 red episodes (deviation >=20 bps on >$100M OI). 129 resolved, 2 open.
- Resolved durations: median 210 min (3.5h), longest 4,350 min (72.5h, xyz:BRENTOIL #7 at 65.9 bps), previously reported max 1,170 min is superseded.
- Serial offender: **xyz:SKHX, 35 red episodes**, peak 198.1 bps on ~$169M OI (episode #39, 12-09). Then xyz:NVDA 13, xyz:MU 13, xyz:SPCX 13, xyz:GOOGL 10.
- Largest exposure red: xyz:SP500 #5 at 22 bps on ~$484M OI.
- Trap episodes: 25 (OI too low for a red verdict, recorded separately).
- Extreme deviation without exposure: mkts:BVIV at 2,429 bps on ~$0.8M OI, para:TREAD at 1,107 bps on ~$0.13M OI (yellow band, no liquid path out).
- 6 DEX deployments tombstoned: flx, vntl, hyna, km, abcd, cash. (mkts is NOT counted; it went quiet in late Nov but is active again.)

## Post 1, X, anchor on serial offender, post first

**EN (262 chars):**

```
14 days of HIP-3 oracle monitoring: 131 red episodes (>=20 bps on >$100M OI), 129 self-resolved, median 3.5h. xyz:SKHX alone hit red 35 times, peak 198 bps on ~$169M OI. Append-only ledger, every number recomputable: https://imokokok.github.io/hip3-oracle-guard/
```

**中文 (239 weighted chars):**

```
HIP-3 喂价监测 14 天：red 事件 131 次（偏差 ≥20bps 且未平仓 >$1 亿），129 次自行消解，中位 3.5 小时。其中 xyz:SKHX 一个市场触发 35 次，峰值 198bps、未平仓约 $1.7 亿。台账只追加，每个数字可复算：https://imokokok.github.io/hip3-oracle-guard/
```

Then reply or quote it under any @HyperliquidX / @HyperFND post touching HIP-3 or oracle topics. Do not DM strangers.

## Post 2, X, pattern angle, post 4-6h after Post 1

**EN (264 chars):**

```
The repeats are the story: xyz:SKHX hit red 35 times in 14 days, peak 198 bps on ~$169M OI. NVDA, MU and SPCX at 13 each. Transients clear in hours, but a feed that keeps returning to red is a different class of event. https://github.com/imokokok/hip3-oracle-guard
```

**中文 (218 weighted chars):**

```
重复触发才是重点：14 天内 xyz:SKHX 触发 35 次 red，峰值 198bps、未平仓约 $1.7 亿，NVDA、MU、SPCX 各 13 次。瞬时偏差几小时就消解，但一个喂价反复回到 red，是另一类事件。台账：https://github.com/imokokok/hip3-oracle-guard
```

## Post 3, Hyperliquid Discord api-traders, discussion posture, not an ad

```
I've been running an independent oracle-risk radar over all HIP-3
markets for 14 days (30-min sampling, OI-weighted grading, append-only
incident ledger, raw snapshots on a public data branch).

So far: 131 red episodes (>=20 bps on >$100M OI), 129 self-resolved
(median 3.5h), 2 open at time of writing. xyz:SKHX accounts for 35 of
them, peaking at 198 bps on ~$169M OI. Largest exposure red: 22 bps on
xyz:SP500 at ~$484M OI. Six DEX deployments tombstoned as inactive.
Every episode keeps peak evidence pointing to the exact snapshot.

Everything is open and recomputable:
github.com/imokokok/hip3-oracle-guard
Status page: imokokok.github.io/hip3-oracle-guard

Would appreciate feedback from anyone touching assetCtxs / oracle
feeds in prod, especially on whether OI-weighted thresholds match
what you guard against.
```

## Post 4, X, concentration angle, evergreen, safe any day

**EN (270 chars):**

```
HIP-3 crossed ~50% of all Hyperliquid perp volume. 98% runs on one deployer's self-operated oracle relayers. The July SK Hynix wick showed what that layer does under stress. We measure it every 30 min, ledger is append-only: https://imokokok.github.io/hip3-oracle-guard/
```

**中文 (236 weighted chars):**

```
HIP-3 成交已占 Hyperliquid 半壁江山，其中 98% 的喂价来自单一部署者的自建中继网络（11 月下旬数据）。7 月海力士插针已经演示过这一层承压时的样子。我们每 30 分钟实测一次，事件台账只追加、可复算：https://imokokok.github.io/hip3-oracle-guard/
```

Reply or quote under any HIP-3 / trade[XYZ] news post. Volume-share figures sourced from BlockBeats/DefiLlama late Nov; re-glance before quoting a percentage in a reply thread.

## Post 5, X, tool announcement, pre-trade check

**EN (261 chars):**

```
New: a 30-second pre-trade oracle check for any HIP-3 market. Type xyz:SKHX, get the live oracle-mark deviation grade plus its full incident history, computed in your browser from Hyperliquid's public API. https://imokokok.github.io/hip3-oracle-guard/check.html
```

**中文 (226 weighted chars):**

```
新工具：HIP-3 下单前 30 秒喂价体检。输入 xyz:SKHX，立刻看到实时 oracle 与 mark 偏差分级 + 该市场全部事件历史，浏览器直连 Hyperliquid 公开 API，分级逻辑与雷达同源，零密钥。https://imokokok.github.io/hip3-oracle-guard/check.html
```

## Deployer outreach, trade[XYZ], namespaces xyz/abcd/coin/alpha

Channel: X reply or DM to **@tradexyz** (verified via DefiLlama/perps.ai listings). Do NOT contact lookalike accounts; official site is trade.xyz.

```
Reporting, not pitching: we run an independent oracle-mark deviation
radar over all HIP-3 markets. Your xyz namespace, 14 days of continuous
measurement:

- 131 red episodes across all namespaces (>=20 bps on >$100M OI), 129
  self-resolved in a median 3.5h
- xyz:SKHX is the repeat case: 35 red episodes, peak 198.1 bps on
  ~$169M OI, one episode still open at time of writing
- NVDA, MU and SPCX at 13 red episodes each
- Largest single deviation: xyz:SKHX #39 at 198.1 bps on ~$169M OI
- Largest exposure: xyz:SP500 #5 at 22 bps on ~$484M OI
- Ambient yellow-band cases: BVIV ~2,429 bps on ~$0.8M OI (deviation
  without a liquid path out)

Each episode keeps peak evidence with a pointer to the exact snapshot.
All data open: github.com/imokokok/hip3-oracle-guard
```

## Deployer outreach, para / io namespaces, X handles not yet verified

Same template as above with their own numbers. Send nothing until you've confirmed the official account from their site/docs (same rule as trade.xyz):
- **para**: TREAD around 1,107 bps on ~$0.13M OI (yellow band; honest framing: deviation without exposure, not a red alert)
- **io**: NVDL around 977 bps on ~$0.26M OI, same framing
- Both are deviation-without-exposure cases, so lead with the radar's grading philosophy, not alarm

## Fallback for Post 1, if both open reds have resolved before posting

```
14 days of HIP-3 oracle monitoring: 131 red episodes (>=20 bps on >$100M OI), 129 self-resolved, median 3.5h. xyz:SKHX alone hit red 35 times, peak 198 bps on ~$169M OI. Append-only ledger, every number recomputable: https://imokokok.github.io/hip3-oracle-guard/
```

## Discipline reminders

1. Post 1 then Post 2 with a gap; Post 3 on Discord in the same window. Post 4 is the evergreen angle, safe any day. Post 5 is cleared (check page verified live on 2026-12-04, re-glance before posting).
2. Glance at the status page before every post; episode counts only go up, "open now" is the only time-sensitive claim.
3. Engage replies. The community rewards builders who show up personally.
4. No paid promotion anywhere in this ecosystem.
5. The field note long-form stays unpublished until the awesome-list PRs land; the 30-day edition targets 2026-12-26. These flashes are independent of that.
