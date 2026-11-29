import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") || "Goutam Sharma";
  const subtitle = searchParams.get("subtitle") || "Data Scientist · Machine Learning & Generative AI";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          color: "#171717",
          padding: "56px 72px",
          borderLeft: "2px dashed #d4d4d4",
          borderRight: "2px dashed #d4d4d4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              backgroundColor: "#bae6fd",
              color: "#075985",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 800,
            }}
          >
            GS
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#737373",
              border: "1px dashed #d4d4d4",
              padding: "8px 16px",
              borderRadius: "999px",
            }}
          >
            B.Tech CSE &apos;27 · 9.0 CGPA · Indore
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}>
            {title}
          </div>
          <div style={{ fontSize: "30px", color: "#525252", fontWeight: 600 }}>{subtitle}</div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: "20px", color: "#075985" }}>
          <span style={{ backgroundColor: "#e0f2fe", padding: "8px 16px", borderRadius: "10px" }}>LangGraph · GraphRAG</span>
          <span style={{ backgroundColor: "#e0f2fe", padding: "8px 16px", borderRadius: "10px" }}>-44.74% Forecasting MAE</span>
          <span style={{ backgroundColor: "#e0f2fe", padding: "8px 16px", borderRadius: "10px" }}>UTokyo GCI &apos;26 · Cohere MLSS</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
