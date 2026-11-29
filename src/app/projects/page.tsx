import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/resume";
import { TechChip } from "@/components/TechIcons";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Goutam Sharma",
  description: "Deep-dive engineering case studies: Atlas GraphRAG+MCP, Bugify 8-agent debugger, Hash Bike-Demand CLI, and IIT-Gn arXiv Vision CLI.",
};

export default function ProjectsPage() {
  return (
    <section className="section-block">
      <div style={{ marginBottom: "18px" }}>
        <Link href="/" className="mini-link">
          <ArrowLeft size={13} /> Back Home
        </Link>
      </div>

      <div className="section-head">
        <div>
          <span className="eyebrow">Engineering Portfolio</span>
          <h1 className="section-title" style={{ fontSize: "32px" }}>
            Projects &amp; Case Studies
          </h1>
        </div>
        <Link href="/lab" className="btn-chunky-primary">
          Open Live Lab <ArrowRight size={14} />
        </Link>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((proj) => (
          <article key={proj.slug} className="project-card" data-inspect={`<CaseStudyCard:${proj.slug} />`}>
            <div className="project-diagram-frame">
              <div className="window-dots">
                <span className="window-dot" />
                <span className="window-dot" />
                <span className="window-dot" />
                <span className="window-title">{proj.category}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {proj.metrics.map((m) => (
                  <span key={m.label} className="metric-pill">
                    {m.label}: {m.value}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-content">
              <div>
                <h2 className="project-title">{proj.title}</h2>
                <div className="project-sub">{proj.tagline}</div>
              </div>
              <p className="project-desc">{proj.summary}</p>
              <div className="project-chips">
                {proj.stack.slice(0, 4).map((tech) => (
                  <TechChip
                    key={tech}
                    label={tech}
                    icon={
                      tech.toLowerCase().includes("langgraph")
                        ? "langgraph"
                        : tech.toLowerCase().includes("fast")
                          ? "fastapi"
                          : tech.toLowerCase().includes("qdrant")
                            ? "qdrant"
                            : tech.toLowerCase().includes("docker")
                              ? "docker"
                              : tech.toLowerCase().includes("mcp")
                                ? "mcp"
                                : "graph"
                    }
                  />
                ))}
              </div>
              <div className="project-actions">
                <Link href={`/projects/${proj.slug}`} className="mini-link accent">
                  Read Case Study →
                </Link>
                {proj.labTab && (
                  <Link href={`/lab?tab=${proj.labTab}`} className="mini-link">
                    Launch in Lab
                  </Link>
                )}
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="mini-link">
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
