import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import {
  EVIDENCE_GRADES, evidenceFileName, latestById, evidenceTargets, buildEvidenceRecord,
} from '../scripts/evidence-archive.mjs';

// 与 incident-ledger.test.ts 同风格的快照/台账 fixture
function asset(over = {}) {
  return {
    asset: 'xyz:TEST',
    oraclePx: '100',
    markPx: '100.3', // dev ≈ 29.9bps ≥ 20
    openInterest: '2000000', // × 100.3 ≈ $200.6M > $100M
    dayNtlVlm: '5000000',
    ...over,
  };
}
function snap(over = {}) {
  return {
    sampledAt: '2026-12-04T14:30:50.484Z',
    dexs: [{ dex: 'xyz', deployer: '0x1', oracleUpdater: null, assetCount: 1, liveAssetCount: 1, dayVolumeUsd: 5000000, maxDeviationBps: 29.9, assets: [asset()] }],
    ...over,
  };
}
function incident(over = {}) {
  return {
    id: 'xyz:TEST#3', key: 'xyz:TEST', name: 'xyz:TEST', dex: 'xyz', asset: 'xyz:TEST',
    episode: 3, status: 'resolved', peakGrade: 'red', peakDevBps: 29.9,
    peakNotionalUsd: 200600000, peakTs: '2026-12-04T14:30:50.484Z',
    peakSnapshot: 'snapshot-2026-12-04T14-30-50-484Z.json',
    ...over,
  };
}

describe('evidence-archive', () => {
  it('sanitizes event ids into stable filenames', () => {
    expect(evidenceFileName('xyz:SKHX#21')).toBe('xyz-SKHX-21.json');
    expect(evidenceFileName('mkts:BVIV#16')).toBe('mkts-BVIV-16.json');
  });

  it('targets only market-level red/trap incidents with a peak snapshot', () => {
    const targets = evidenceTargets([
      incident(),
      incident({ id: 'xyz:OK#1', asset: 'xyz:OK', peakGrade: 'yellow' }),
      incident({ id: 'xyz:NOTRADE#1', asset: 'xyz:NOTRADE', peakGrade: 'red', peakSnapshot: null }),
      incident({ id: 'xyz:TRAP#1', asset: 'xyz:TRAP', peakGrade: 'trap', peakSnapshot: 's.json' }),
      incident({ id: 'flx:*#1', asset: '*', dex: 'flx', key: 'flx:*', name: 'flx:*', peakGrade: 'tombstone' }),
    ]);
    expect(targets.map((t) => t.id)).toEqual(['xyz:TEST#3', 'xyz:TRAP#1']);
    expect(EVIDENCE_GRADES).toEqual(['red', 'trap']);
  });

  it('latestById keeps the last record per id', () => {
    const rows = [incident({ status: 'open' }), incident({ status: 'resolved', resolvedAt: 'x' })];
    expect(latestById(rows)).toHaveLength(1);
    expect(latestById(rows)[0].status).toBe('resolved');
  });

  it('builds a recomputable evidence record from the peak snapshot', () => {
    const snapshot = snap();
    const rec = buildEvidenceRecord(incident(), snapshot);
    expect(rec).not.toBeNull();
    expect(rec.id).toBe('xyz:TEST#3');
    expect(rec.recomputed.grade).toBe('red');
    expect(rec.recomputed.devBps).toBeCloseTo(29.9, 0);
    expect(rec.recomputed.notionalUsd).toBeGreaterThan(100_000_000);
    expect(rec.source.snapshot).toBe('snapshot-2026-12-04T14-30-50-484Z.json');
    expect(rec.recordSha256).toBe(createHash('sha256').update(JSON.stringify(snapshot.dexs[0].assets[0])).digest('hex'));
  });

  it('returns null instead of fabricating when the market is absent from the snapshot', () => {
    expect(buildEvidenceRecord(incident(), snap({ dexs: [] }))).toBeNull();
    expect(buildEvidenceRecord(incident({ asset: 'xyz:GHOST' }), snap())).toBeNull();
  });
});
