# Distribution Flash — 2026-11-28 (paste-and-post)

> ⚠️ Numbers re-verified against the ledger at **2026-11-28 16:10 UTC**: NVDA #2 and SOXL #3 have **resolved** (both ~95 min) — Post 1 uses the resolved framing below. All 5 red episodes to date are resolved; current open leaders are yellow-band, low-OI (io:GPRO 169bps at ~zero OI — "deviation without exposure"). Glance at the radar page before posting: https://imokokok.github.io/hip3-oracle-guard/

## Post 1 — X (anchor: NVDA, largest red on record, resolved framing) — ✅ re-verified vs ledger 16:10 UTC, cleared to post

**≤280 chars version (EN):**

```
Largest red event we've measured on HIP-3: xyz:NVDA hit 21.7 bps oracle-mark deviation on $357M OI — resolved in ~95 min. Same window: xyz:SOXL's 3rd red episode in 36h, also resolved. Append-only ledger, recomputable from raw snapshots: https://imokokok.github.io/hip3-oracle-guard/
```

**≤280 chars version (中文, 中文字符每个计 2):**

```
HIP-3 喂价风险实测：xyz:NVDA 触发 oracle-mark 偏差 21.7bps、未平仓 $3.57 亿——开跑以来最大 red 事件，约 95 分钟自行消解；同期 xyz:SOXL 36 小时内第 3 次 red，也已平息。台账只追加，每个数字可从原始快照复算：https://imokokok.github.io/hip3-oracle-guard/
```

Then reply/quote it under any @HyperliquidX / @HyperFND post touching HIP-3 or oracle topics. Do not DM strangers.

## Post 2 — X (pattern angle, post 4-6h after Post 1)

**≤280 chars version (EN, 228 weighted chars):**

```
48h of continuous HIP-3 oracle measurement: deviation is ambient (~64/73 markets on watchlist), but 5 red episodes so far — 3 from the same market (SOXL). Transients resolve in ~2h. Repeats look like a different class of event. https://github.com/imokokok/hip3-oracle-guard
```

**≤280 chars version (中文, 203 weighted chars):**

```
HIP-3 喂价监测 48 小时小结：偏差是常态（73 个市场约 64 个随时在观察名单上），red 事件目前 5 次，其中 3 次来自同一市场 SOXL。瞬时偏差约 2 小时内消解，反复触发的是另一类事件。分级按未平仓加权，台账只追加：https://github.com/imokokok/hip3-oracle-guard
```

## Post 3 — Hyperliquid Discord #api-traders (discussion posture, not an ad)

```
I've been running an independent oracle-risk radar over all HIP-3
markets (30-min sampling, OI-weighted grading, append-only incident
ledger, raw snapshots archived to a public data branch). Tonight it
caught xyz:NVDA at 21.7 bps on $357M OI and xyz:SOXL's third red
episode in 36h — plus 7 DEX deployments tombstoned as inactive within
~48h of first observation.

Everything is open and recomputable: github.com/imokokok/hip3-oracle-guard
Status page: imokokok.github.io/hip3-oracle-guard

Would appreciate feedback from anyone touching assetCtxs / oracle feeds
in prod — especially on whether OI-weighted thresholds match what you
guard against.
```

## Deployer outreach — trade[XYZ] (Hyperunit team, namespaces xyz/abcd/coin/alpha)

Channel: X reply/DM to **@tradexyz** (verified via DefiLlama/perps.ai listings). Do NOT contact lookalike accounts; official site is trade.xyz.

```
Reporting, not pitching: we run an independent oracle-mark deviation
radar over all HIP-3 markets. Your namespaces tonight:

- xyz:NVDA — red, 21.7 bps on $357M OI (largest we've measured), resolved in ~95 min; second NVDA episode of the day
- xyz:SOXL — 3rd red episode in 36h (peaks 35.1 / 42.2 / 21.7 bps on
  ~$114M OI); all three resolved (each in ~1.5–2.5h)
- xyz:ANT — red 27.1 bps on $257M OI, resolved in ~5h
- Ambient yellow-band exposure: SKHX ($235M), MU ($153M), SKHY ($151M),
  NBIS ($66M), DRAM ($57M) all on watchlist

Each episode keeps peak evidence with a pointer to the exact snapshot.
All data open: github.com/imokokok/hip3-oracle-guard
```

## Deployer outreach — para / io namespaces (X handles not yet verified)

Same template as above with their own numbers. Send nothing until you've
confirmed the official account from their site/docs (same rule as trade.xyz):
- **para**: strongest evidence — TREAD 116.2 bps, ZHIPU-adjacent BTCD 33.9, TTWO 45.1, ANSEM 63.2 (all low OI, yellow band — honest framing: "deviation without exposure", not a red alert)
- **io**: GPRO 169.4 bps at near-zero OI (the canonical "largest deviation ≠ largest risk" example), XIAOMI/IonQ watchlist entries
- **mkts**: tombstoned as of 11-28 (7th dead deployment) — report, don't pitch

## Post 4 — X (concentration angle: HIP-3 = half of Hyperliquid, one relayer) — added 11-28 late, numbers from BlockBeats/DefiLlama 11-25/11-28

**≤280 chars version (EN):**

```
HIP-3 just crossed ~50% of all Hyperliquid perp volume. 98% of it runs on one deployer's self-operated oracle relayers. The July SK Hynix wick showed what that layer does under stress. We measure it every 30 min, ledger is append-only: https://imokokok.github.io/hip3-oracle-guard/
```

**≤280 chars version (中文):**

```
HIP-3 成交已占 Hyperliquid 半壁江山，其中 98% 的喂价来自单一部署者的自建中继网络。7 月海力士插针已经演示过这一层承压时的样子。我们每 30 分钟实测一次，事件台账只追加、可复算：https://imokokok.github.io/hip3-oracle-guard/
```

Reply/quote under any HIP-3 / trade[XYZ] news post. This is the evergreen angle — it does not expire with a specific episode.

## Post 5 — X (new tool: pre-trade check) — post only after the check page is live on Pages

**≤280 chars version (EN):**

```
New: a 30-second pre-trade oracle check for any HIP-3 market. Type xyz:SOXL, get the live oracle↔mark deviation grade plus its full incident history — computed in your browser from Hyperliquid's public API, same grading as the radar. https://imokokok.github.io/hip3-oracle-guard/check.html
```

**≤280 chars version (中文):**

```
新工具：HIP-3 下单前 30 秒喂价体检。输入 xyz:SOXL，立刻看到实时 oracle↔mark 偏差分级 + 该市场全部事件历史——浏览器直连 Hyperliquid 公开 API，分级逻辑与雷达同源，零密钥。https://imokokok.github.io/hip3-oracle-guard/check.html
```

## Discipline reminders

1. Post 1 then Post 2 with a gap; Post 3 on Discord in the same window. Post 4 is the evergreen angle, safe any day. Post 5 waits for the check page to be live (deployed via data branch — verify the URL renders first).
2. Engage replies — the community rewards builders who show up personally.
3. No paid promotion anywhere in this ecosystem.
4. The field note long-form stays unpublished until the awesome-list PRs land; these flashes are independent of that.
