export const AMAZING_GRACE_EXAMPLE_ID = "0d199de3-2762-4167-9726-5801bc6d5d4d";
export const KOMALIYA_EXAMPLE_ID = "e9aff01f-cfc6-457e-9ca9-3099c23eef01";

export const SHARED_PERFORMANCE_EXAMPLE_IDS = [
  AMAZING_GRACE_EXAMPLE_ID,
  KOMALIYA_EXAMPLE_ID,
];

export function orderPerformancesWithExamples<T extends { id: string }>(performances: T[]): T[] {
  return [...performances].sort((a, b) => {
    const aPriority = SHARED_PERFORMANCE_EXAMPLE_IDS.indexOf(a.id);
    const bPriority = SHARED_PERFORMANCE_EXAMPLE_IDS.indexOf(b.id);
    const aRank = aPriority === -1 ? SHARED_PERFORMANCE_EXAMPLE_IDS.length : aPriority;
    const bRank = bPriority === -1 ? SHARED_PERFORMANCE_EXAMPLE_IDS.length : bPriority;
    return aRank - bRank;
  });
}

export function getDefaultPerformanceId<T extends { id: string }>(performances: T[]): string | null {
  return performances.find((performance) => performance.id === AMAZING_GRACE_EXAMPLE_ID)?.id
    ?? performances[0]?.id
    ?? null;
}
