import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/resume";
import { SectionDivider } from "@/components/Footer";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const proj = PROJECTS.find((p) => p.slug === slug);
  if (!proj) notFound();

  return (
    <>
      <section className="section-block">
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "18px" }}>
          <Link href="/projects" className="mini-link">
            <ArrowLeft size={13} /> All Projects
          </Link>
          {proj.labTab && (
            <Link href={`/lab?tab=${proj.labTab}`} className="mini-link accent">
              Try Interactive Lab <ArrowRight size={13} />
            </Link>
          )}
        </div>

        <span className="eyebrow">{proj.category} · Case Study</span>
        <h1 className="hero-h1" style={{ marginBottom: "10px" }}>
          {proj.title}
        </h1>
        <p style={{ margin: "0 0 18px", fontSize: "16.5px", color: "var(--content-secondary)" }}>{proj.tagline}</p>

        <div className="metric-pill-row" style={{ marginBottom: "20px" }}>
          {proj.metrics.map((m) => (
            <span key={m.label} className="metric-pill">
              {m.label}: {m.value}
            </span>
          ))}
        </div>

        <div className="edu-card">
          <strong style={{ display: "block", marginBottom: "6px" }}>System Summary</strong>
          <p style={{ margin: 0, color: "var(--content-secondary)", fontSize: "14.5px" }}>{proj.summary}</p>
        </div>
      </section>

      <SectionDivider />

      <section className="section-block">
        <span className="eyebrow">Pipeline Flow</span>
        <h2 className="section-title" style={{ marginBottom: "18px" }}>
          Architecture Breakdown
        </h2>
        <div className="exp-list">
          {proj.architecture.map((step) => (
            <div key={step.step} className="compact-card">
              <strong style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "13px" }}>{step.step}</strong>
              <p className="project-desc">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      <section className="section-block">
        <div className="bench-grid">
          <div className="bench-card">
            <span className="eyebrow">Trade-Offs</span>
            <h3 style={{ margin: "4px 0 12px", fontSize: "17px" }}>Engineering Decisions</h3>
            <ul className="exp-bullets" style={{ margin: 0 }}>
              {proj.engineeringDecisions.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="bench-card">
            <span className="eyebrow">Resilience</span>
            <h3 style={{ margin: "4px 0 12px", fontSize: "17px" }}>Failure Modes &amp; Mitigations</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {proj.failureModes.map((fm, i) => (
                <div
                  key={i}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px dashed var(--line-strong)",
                    background: "var(--surface)",
                    fontSize: "13px",
                  }}
                >
                  <div style={{ color: "var(--status-red)", fontWeight: 600 }}>Risk: {fm.risk}</div>
                  <div style={{ color: "var(--content-secondary)", marginTop: "4px" }}>
                    <strong>Mitigation:</strong> {fm.mitigation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
