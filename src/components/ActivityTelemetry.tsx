"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CP_BASELINE, PROFILE } from "@/data/resume";
import { useApp } from "./AppContext";

interface HeatmapCell {
  date: string;
  count: number;
  level: number;
  inStreak: boolean;
}

interface TelemetryResponse {
  leetcode: { rating: number; solved: string; rankLabel: string };
  codeforces: { rating: number; rank: string; source: "live" | "verified-baseline" };
  codechef: { rating: number; stars: string };
  kaggle: { badges: number; streakDays: number };
  heatmap: HeatmapCell[];
}

export function ActivityTelemetry() {
  const { playClick } = useApp();
  const [data, setData] = useState<TelemetryResponse | null>(null);
  const [highlightStreak, setHighlightStreak] = useState(true);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/telemetry")
      .then((r) => r.json())
      .then((json: TelemetryResponse) => setData(json))
      .catch(() => {});
  }, []);

  const columns = useMemo(() => {
    const cells = data?.heatmap || [];
    const cols: HeatmapCell[][] = [];
    for (let w = 0; w < 52; w++) {
      cols.push(cells.slice(w * 7, w * 7 + 7));
    }
    return cols;
  }, [data]);

  const lc = data?.leetcode || CP_BASELINE.leetcode;
  const cf = data?.codeforces || { ...CP_BASELINE.codeforces, source: "verified-baseline" as const };
  const cc = data?.codechef || CP_BASELINE.codechef;
  const kg = data?.kaggle || CP_BASELINE.kaggle;

  return (
    <>
      <div className="heatmap-card" data-inspect="<ActivityHeatmap />">
        <div className="heatmap-top">
          <div>
            <strong style={{ fontSize: "14.5px" }}>52-Week Engineering &amp; Kaggle Activity</strong>
            <span className="cmd-item-sub" style={{ marginLeft: "10px" }}>
              {cf.source === "live" ? "● Live CF Telemetry" : "● Verified Baseline + API Sync"}
            </span>
          </div>
          <button
            type="button"
            className={`scenario-pill ${highlightStreak ? "active" : ""}`}
            onClick={() => {
              playClick();
              setHighlightStreak((v) => !v);
            }}
          >
            {highlightStreak ? "✓ Highlighting 100-Day Streak" : "Highlight 100-Day Streak"}
          </button>
        </div>

        <div className="heatmap-scroll">
          <div className="heatmap-grid" aria-label="52-week contribution heatmap">
            {columns.map((col, wIdx) => (
              <div key={wIdx} className="heatmap-col">
                {col.map((cell) => (
                  <div
                    key={cell.date}
                    className={`heatmap-cell ${highlightStreak && cell.inStreak ? "streak-highlight" : ""}`}
                    data-level={cell.level}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTooltip({
                        x: rect.left + rect.width / 2,
                        y: rect.top,
                        text: `${cell.date}: ${cell.count} contributions${cell.inStreak ? " · Kaggle 100-day streak" : ""}`,
                      });
                    }}
                    onMouseLeave={() => setTooltip(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="heatmap-footer">
          <span>Kaggle: {kg.badges} badges · {kg.streakDays}-day continuous streak</span>
          <div className="legend-swatches">
            <span>Less</span>
            <span className="legend-box" style={{ background: "var(--heatmap-0)" }} />
            <span className="legend-box" style={{ background: "var(--heatmap-1)" }} />
            <span className="legend-box" style={{ background: "var(--heatmap-2)" }} />
            <span className="legend-box" style={{ background: "var(--heatmap-3)" }} />
            <span className="legend-box" style={{ background: "var(--heatmap-4)" }} />
            <span>More</span>
          </div>
        </div>
      </div>

      {tooltip && (
        <div className="heatmap-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          {tooltip.text}
        </div>
      )}

      <div className="cp-grid" data-inspect="<CPRatingCards />">
        <a href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer" className="cp-card">
          <span className="cp-platform">LEETCODE ↗</span>
          <span className="cp-value">{lc.rating}</span>
          <span className="cp-sub">{lc.solved} problems solved</span>
        </a>
        <a href={PROFILE.socials.codeforces} target="_blank" rel="noopener noreferrer" className="cp-card">
          <span className="cp-platform">CODEFORCES ↗</span>
          <span className="cp-value">{cf.rating}</span>
          <span className="cp-sub">{cf.rank}</span>
        </a>
        <div className="cp-card">
          <span className="cp-platform">CODECHEF</span>
          <span className="cp-value">{cc.rating}</span>
          <span className="cp-sub">{cc.stars}</span>
        </div>
        <a href={PROFILE.socials.kaggle} target="_blank" rel="noopener noreferrer" className="cp-card">
          <span className="cp-platform">KAGGLE ↗</span>
          <span className="cp-value">{kg.badges}</span>
          <span className="cp-sub">Badges · {kg.streakDays}-day streak</span>
        </a>
      </div>
    </>
  );
}
