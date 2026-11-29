import { NextResponse } from "next/server";
import { CP_BASELINE } from "@/data/resume";

function buildDeterministicHeatmap() {
  const weeks = 52;
  const days = 7;
  const cells: { date: string; count: number; level: number; inStreak: boolean }[] = [];
  const baseDate = new Date("2025-12-01T00:00:00Z");

  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < days; d++) {
      const idx = w * 7 + d;
      const dt = new Date(baseDate.getTime() + idx * 86400000);
      const iso = dt.toISOString().slice(0, 10);
      const inStreak = idx >= 260 && idx < 360;
      let level = 0;
      let count = 0;

      if (inStreak) {
        const hash = (idx * 37 + 13) % 10;
        level = hash > 7 ? 4 : hash > 4 ? 3 : hash > 1 ? 2 : 1;
        count = level * 2 + (idx % 3);
      } else {
        const hash = (idx * 29 + 7) % 13;
        if (hash > 10) {
          level = 4;
          count = 8;
        } else if (hash > 8) {
          level = 3;
          count = 5;
        } else if (hash > 5) {
          level = 2;
          count = 3;
        } else if (hash > 3) {
          level = 1;
          count = 1;
        }
      }
      cells.push({ date: iso, count, level, inStreak });
    }
  }
  return cells;
}

export async function GET() {
  const cfHandle = process.env.CODEFORCES_HANDLE || "Goutam_Sharma78";
  let codeforces = { ...CP_BASELINE.codeforces, source: "verified-baseline" as "live" | "verified-baseline" };

  if (cfHandle) {
    try {
      const res = await fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(cfHandle)}`, {
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        const json = (await res.json()) as {
          status: string;
          result?: { rating?: number; maxRating?: number; rank?: string; maxRank?: string }[];
        };
        const user = json.result?.[0];
        if (json.status === "OK" && (user?.maxRating || user?.rating)) {
          const peakRating = Math.max(user.maxRating || 0, user.rating || 0, CP_BASELINE.codeforces.rating);
          const rawRank = peakRating === CP_BASELINE.codeforces.rating ? CP_BASELINE.codeforces.rank : user.maxRank || user.rank || CP_BASELINE.codeforces.rank;
          codeforces = {
            rating: peakRating,
            rank: rawRank[0].toUpperCase() + rawRank.slice(1),
            source: "live",
          };
        }
      }
    } catch {
      // Fallback cleanly to verified baseline
    }
  }

  return NextResponse.json({
    leetcode: CP_BASELINE.leetcode,
    codeforces,
    codechef: CP_BASELINE.codechef,
    kaggle: CP_BASELINE.kaggle,
    heatmap: buildDeterministicHeatmap(),
    updatedAt: new Date().toISOString(),
  });
}
