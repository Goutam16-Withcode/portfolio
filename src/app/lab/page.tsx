import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { MLWorkbench, type LabTab } from "@/components/MLWorkbench";

export const metadata: Metadata = {
  title: "Interactive ML & Agent Lab | Goutam Sharma",
  description: "Test Bugify's 8-agent traceback router, explore Atlas GraphRAG, inspect Hash's 2,928h forecasting residuals, and compare IIT-Gn OCR/VLMs.",
};

export default async function LabPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  const validTabs: LabTab[] = ["bugify", "atlas", "benchmarks", "vision"];
  const initialTab: LabTab = validTabs.includes(tab as LabTab) ? (tab as LabTab) : "bugify";

  return (
    <section className="section-block">
      <div style={{ marginBottom: "18px" }}>
        <Link href="/" className="mini-link">
          <ArrowLeft size={13} /> Back Home
        </Link>
      </div>

      <div className="section-head">
        <div>
          <span className="eyebrow">Interactive Workbench</span>
          <h1 className="section-title" style={{ fontSize: "32px" }}>
            ML &amp; Multi-Agent Lab
          </h1>
        </div>
        <span className="hand-note">try pasting a custom Python traceback!</span>
      </div>

      <MLWorkbench initialTab={initialTab} />
    </section>
  );
}
