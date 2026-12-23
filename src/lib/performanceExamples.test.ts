import { describe, expect, it } from "vitest";
import {
  AMAZING_GRACE_EXAMPLE_ID,
  KOMALIYA_EXAMPLE_ID,
  getDefaultPerformanceId,
  orderPerformancesWithExamples,
} from "./performanceExamples";

describe("shared performance examples", () => {
  it("places Amazing Grace and its novice recording first, followed by Komaliya", () => {
    const performances = orderPerformancesWithExamples([
      { id: "personal-upload" },
      { id: KOMALIYA_EXAMPLE_ID },
      { id: AMAZING_GRACE_EXAMPLE_ID },
    ]);

    expect(performances.map((performance) => performance.id)).toEqual([
      AMAZING_GRACE_EXAMPLE_ID,
      KOMALIYA_EXAMPLE_ID,
      "personal-upload",
    ]);
  });

  it("selects Amazing Grace by default when it is available", () => {
    const performances = [
      { id: "personal-upload" },
      { id: AMAZING_GRACE_EXAMPLE_ID },
    ];

    expect(getDefaultPerformanceId(performances)).toBe(AMAZING_GRACE_EXAMPLE_ID);
  });
});
