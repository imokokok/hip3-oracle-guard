# The First 48 Hours of HIP-3 Oracle Risk, Measured

> DRAFT v1 — 2026-11-28. Every number below is anchored to a raw snapshot or the append-only incident ledger; see `docs/FIELD-NOTE-VERIFY.md` for the audit trail. Do not publish before the numbers are re-checked on publish day.

We have been watching every HIP-3 oracle feed on Hyperliquid — all of them, every ~30 minutes, with no gaps — since 2026-11-26 16:30 UTC. This note is what the first ~48 hours of continuous measurement look like. The data, the grading logic, and the raw snapshots are all open; you can recompute every claim from the archive.

## The headline

**Oracle-mark deviation is not an anomaly on HIP-3. It is the ambient state.** Under attention-grade thresholds, 64 of 73 tracked markets (88%) sit on a watchlist at any given moment. The useful question is not "do oracles deviate?" — they always do — but **where deviation meets open interest**. That is where the risk lives, and it is much rarer.

## What we saw

**Two markets crossed the red line** (OI-weighted deviation ≥ 20 bps on > $100M open interest), both within hours of the ledger going live:

| Market | Peak deviation | Peak OI notional | Raw evidence |
|---|---|---|---|
| xyz:SOXL | 35.1 bps | ~$113.6M | `oraclePx 36.059` vs `markPx 36.186`, OI 3,138,387 units |
| xyz:ANT | 27.1 bps | ~$257.1M | `oraclePx 91.147` vs `markPx 91.395`, OI 2,813,460 units |

Both were live and unresolved at the time of writing.

**One market is a trap, not a deviation story.** xyz:OURA prints 24h volume under $5,000 while open interest remains (~$527K notional). Nothing is trading, but positions are held — meaning the oracle price can move with no liquid path out. We grade this separately from deviation because the failure mode is different: illiquidity, not inaccuracy.

**Six DEX deployments are already dead.** flx, vntl, hyna, km, abcd, cash — each tombstoned after 96 consecutive snapshots (~48h) of near-zero activity across their entire market set. For a deployment standard that is weeks old, a ~20% mortality rate among observed DEXs is worth paying attention to. (We judge death conservatively: missing data never counts as death.)

**Deviations resolve quickly — or don't resolve at all.** In the two hours after the incident ledger activated, 9 episodes closed, lasting 7 to 120 minutes (median 85). The two red markets have stayed open since activation. The shape so far: transient noise resolves inside two hours; what persists past that is a different class of event.

**The largest deviations are not the largest risks.** The biggest raw oracle-mark gaps we observed (~169 bps on io:GPRO) sit in the yellow band because almost nobody holds positions there. Deviation without exposure is noise. This is why every grade in the radar is open-interest weighted.

## How the measurement works (fully reproducible)

- **Sampling**: an external cron fires a GitHub `workflow_dispatch` every ~30 minutes; each run snapshots every HIP-3 market's `oraclePx`, `markPx`, `openInterest`, and 24h volume from Hyperliquid's `assetCtxs`, and archives the JSON to a public data branch (30-day retention; 115 snapshots so far).
- **Grading** (`scripts/radar-core.mjs`, thresholds exported as constants): `missing > red > yellow > trap > white`, evaluated exclusively. Red = deviation ≥ 20 bps **and** OI notional > $100M. Yellow = OI > 0 and (deviation ≥ 15 bps, or notional > $250M with deviation ≥ 10 bps). Trap = 24h volume < $5,000 with OI > 0. Tombstone = 96 consecutive low-activity snapshots across a whole DEX.
- **The incident ledger** (`scripts/incident-ledger.mjs`): an event state machine over the snapshots — episodes open on grade, close after 3 consecutive absences (~90 min of debounce), keep peak evidence with a pointer to the exact snapshot file, and survive reopen as episode #n. The ledger is append-only on main and never cleaned.

Every number in this note can be recomputed from those three artifacts.

## What this is not

- It is not 30 days of data. It is ~48 hours. The radar keeps running and this note will date quickly — that is intentional; a follow-up at 30 days will test whether the 48-hour shape holds.
- The grades are an **observational attention-ranking**, not a liquidation-risk estimate. The thresholds are tuned for "where should a human or an agent look first", and are deliberately unrelated to the thresholds a trading guard would use for blocking.
- 30-minute sampling sees episodes, not ticks. A deviation that appeared and vanished inside 29 minutes is invisible to us.
- n=9 resolved episodes is a small sample. We report durations, not laws.

## Live data

- Radar status page (auto-refreshed every 30 min): https://imokokok.github.io/hip3-oracle-guard/
- Machine-readable alarms: `alarms.jsonl` + RSS `feed.xml` on the same page
- Snapshot archive & ledger: the `data` branch and `incidents.jsonl` on main of [github.com/imokokok/hip3-oracle-guard](https://github.com/imokokok/hip3-oracle-guard)
