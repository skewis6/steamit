import { getPublishedAfterIso } from "./dateFilter";

describe("getPublishedAfterIso", () => {
  it("returns undefined for all", () => {
    expect(getPublishedAfterIso("all", 0)).toBeUndefined();
  });

  it("returns ISO date for 7d", () => {
    const now = Date.UTC(2026, 1, 9, 0, 0, 0);
    const iso = getPublishedAfterIso("7d", now);
    expect(iso).toBe(new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString());
  });
});
