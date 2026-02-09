export type PublishedFilter = "all" | "24h" | "7d" | "30d" | "90d";

export function getPublishedAfterIso(filter: PublishedFilter, nowMs: number) {
  if (filter === "all") {
    return undefined;
  }

  const dayMs = 24 * 60 * 60 * 1000;
  const ranges: Record<Exclude<PublishedFilter, "all">, number> = {
    "24h": dayMs,
    "7d": 7 * dayMs,
    "30d": 30 * dayMs,
    "90d": 90 * dayMs,
  };

  const maxAge = ranges[filter];
  return new Date(nowMs - maxAge).toISOString();
}
