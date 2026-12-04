import { describe, it, expect } from 'vitest';
import {
  REPEAT_RED_DAYS, REPEAT_RED_THRESHOLD, windowReport, repeatOffenders, latestById,
} from '../scripts/window-report.mjs';

const T = (h: number) => `2026-12-04T${String(h).padStart(2, '0')}:00:00.000Z`;

function red(id: string, key: string, openedAt: string, resolvedAt: string | null, dev = 30, notional = 200_000_000) {
  return {
    id, key, name: key, dex: key.split(':')[0], asset: key,
    episode: Number(id.split('#')[1] ?? 1),
    status: resolvedAt ? 'resolved' : 'open',
    openedAt, lastSeenAt: resolvedAt ?? openedAt,
    resolvedAt: resolvedAt ?? undefined,
    peakGrade: 'red', peakDevBps: dev, peakNotionalUsd: notional, peakTs: openedAt,
  };
}

describe('window-report', () => {
  it('counts red episodes, durations, and serial ranking inside the window', () => {
    const incidents = [
      red('xyz:A#1', 'xyz:A', T(1), T(3)),                 // 120 min, in window
      red('xyz:A#2', 'xyz:A', T(4), T(5), 40),             // 60 min
      red('xyz:B#1', 'xyz:B', T(2), T(6), 90, 300_000_000),// 240 min, worst dev + notional
      red('xyz:OLD#1', 'xyz:OLD', '2026-11-01T00:00:00.000Z', '2026-11-01T02:00:00.000Z'), // out of window
      { id: 'xyz:Y#1', key: 'xyz:Y', dex: 'xyz', asset: 'xyz:Y', episode: 1, status: 'resolved', openedAt: T(1), resolvedAt: T(2), peakGrade: 'yellow', peakDevBps: 16, peakNotionalUsd: 10_000_000 },
    ];
    const r = windowReport(incidents, '2026-12-01T00:00:00.000Z', '2026-12-05T00:00:00.000Z');
    expect(r.redEpisodes).toBe(3);
    expect(r.redResolved).toBe(3);
    expect(r.redOpen).toBe(0);
    expect(r.resolvedDurationMin).toEqual({ min: 60, median: 120, max: 240 });
    expect(r.serialRanking[0]).toEqual({ key: 'xyz:A', redCount: 2, worstDevBps: 40, worstNotionalUsd: 200_000_000 });
    expect(r.maxDeviationRed).toMatchObject({ key: 'xyz:B', peakDevBps: 90 });
    expect(r.maxNotionalRed).toMatchObject({ key: 'xyz:B', peakNotionalUsd: 300_000_000 });
    expect(r.trapEpisodes).toBe(0);
    expect(r.marketsObserved).toBe(3); // xyz:A / xyz:B / xyz:Y（OLD 在窗口外，不计）
  });

  it('tracks open red episodes and tombstoned dexs', () => {
    const incidents = [
      red('xyz:C#5', 'xyz:C', T(10), null),
      { id: 'flx:*#1', key: 'flx:*', dex: 'flx', asset: '*', episode: 1, status: 'resolved', openedAt: T(1), resolvedAt: T(2), peakGrade: 'tombstone', peakDevBps: null, peakNotionalUsd: null },
    ];
    const r = windowReport(incidents, '2026-12-01T00:00:00.000Z', '2026-12-05T00:00:00.000Z');
    expect(r.redOpen).toBe(1);
    expect(r.redResolved).toBe(0);
    expect(r.tombstonedDexs).toBe(1);
  });

  it('flags repeat offenders above the threshold inside the 7-day window', () => {
    expect(REPEAT_RED_DAYS).toBe(7);
    expect(REPEAT_RED_THRESHOLD).toBe(5);
    const incidents = [
      ...[1, 2, 3, 4, 5].map((n) => red(`xyz:S#${n}`, 'xyz:S', T(n), T(n + 0.5))),
      ...[1, 2, 3].map((n) => red(`xyz:F#${n}`, 'xyz:F', T(n), T(n + 0.5))),
      red('xyz:S#6', 'xyz:S', '2026-11-20T01:00:00.000Z', '2026-11-20T02:00:00.000Z'), // outside 7d of NOW
    ];
    const offenders = repeatOffenders(incidents, T(12));
    expect(offenders.map((o) => o.key)).toEqual(['xyz:S']);
    expect(offenders[0].redCount).toBe(5);
  });

  it('latestById keeps the last record per id', () => {
    expect(latestById([red('x#1', 'x', T(1), T(2)), red('x#1', 'x', T(3), null)])).toHaveLength(1);
  });
});
