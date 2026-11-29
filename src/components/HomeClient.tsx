"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Copy, FileText, Mail, Phone, Sparkles } from "lucide-react";
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILLS_CATEGORIES,
  type RoleLens,
} from "@/data/resume";
import { useApp } from "./AppContext";
import { SectionDivider } from "./Footer";
import { TechChip } from "./TechIcons";
import { MLWorkbench } from "./MLWorkbench";
import { ActivityTelemetry } from "./ActivityTelemetry";

const LENS_OPTIONS: { id: RoleLens; label: string; blurb: string }[] = [
  { id: "all", label: "All Work", blurb: "Full ML, GenAI & Research profile" },
  { id: "ml-systems", label: "ML Systems", blurb: "Emphasizing Hash, FlyRank AI & forecasting CLIs" },
  { id: "genai", label: "GenAI & Agents", blurb: "Emphasizing LangGraph, Bugify, Atlas & GraphRAG" },
  { id: "research", label: "Research & Vision", blurb: "Emphasizing IIT-Gn, IIIT-V, UTokyo & Stanford" },
];

export function HomeClient() {
  const { lens, setLens, xray, showToast, playClick, openCmdPalette } = useApp();
  const [openExp, setOpenExp] = useState<Record<string, boolean>>({ "iit-indore": true, hash: true });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [skillFilter, setSkillFilter] = useState<string>("All");
  const [archOpen, setArchOpen] = useState<Record<string, boolean>>({});

  const copyEmail = () => {
    playClick(600);
    void navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    showToast(`Copied ${PROFILE.email}`);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const sortedExperiences = useMemo(() => {
    if (lens === "all") return EXPERIENCES;
    return [...EXPERIENCES].sort((a, b) => {
      const aMatch = a.lenses.includes(lens) ? 0 : 1;
      const bMatch = b.lenses.includes(lens) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [lens]);

  const featuredProjects = PROJECTS.filter((p) => p.category === "Featured");
  const secondaryProjects = PROJECTS.filter((p) => p.category !== "Featured");

  const sortedAchievements = useMemo(() => {
    if (lens === "all") return ACHIEVEMENTS;
    return [...ACHIEVEMENTS].sort((a, b) => {
      const aMatch = a.lenses.includes(lens) ? 0 : 1;
      const bMatch = b.lenses.includes(lens) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [lens]);

  const activeLensMeta = LENS_OPTIONS.find((l) => l.id === lens) || LENS_OPTIONS[0];

  return (
    <>
      {/* HERO */}
      <section id="hero" className="hero-section">
        <div className="hero-banner-wrap" data-inspect="<HeroBanner />">
          <img
            src="/assets/hero-banner.png"
            alt="Minimalist architectural blueprint and glass prism artwork"
            className="hero-banner-img"
          />
          <div className="hero-banner-overlay" />
          <div className="hero-banner-tag">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <span>B.Tech CSE &apos;27 ({PROFILE.education.cgpa} CGPA)</span>
          </div>
          {!xray && (
            <div className="hero-banner-hint" id="hero-xray-hint">
              try inspect mode [ ] ↑
            </div>
          )}
        </div>

        <h1 className="hero-h1" data-inspect="<HeroHeadline />">
          <span>
            Hi, I&apos;m{" "}
            <span className="goutam-underline-wrap">
              {PROFILE.shortName}
              <svg className="scribble-svg" viewBox="0 0 220 14" preserveAspectRatio="none" aria-hidden="true">
                <path className="scribble-path" d="M2 10 Q 55 2, 112 8 T 218 6" />
              </svg>
            </span>
          </span>
          <span className="hero-hand-badge">ML &amp; GenAI Engineer</span>
          <span className="line-2">I build production ML &amp; multi-agent systems.</span>
        </h1>

        <p className="hero-bio" data-inspect="<HeroBio />">
          Data Scientist &amp; B.Tech CSE &apos;27 student (9.0 CGPA) shipping leakage-safe forecasting pipelines,
          LangGraph multi-agent backends, and multimodal research tools using{" "}
          <TechChip label="Python" icon="python" />, <TechChip label="PyTorch" icon="pytorch" />,{" "}
          <TechChip label="LangGraph" icon="langgraph" />, <TechChip label="FastAPI" icon="fastapi" />, and{" "}
          <TechChip label="Qdrant" icon="qdrant" />.
        </p>

        <div className="hero-actions">
          <Link href="/resume" className="btn-chunky-primary" onClick={() => playClick(580)} data-inspect="<ResumeCTA />">
            <FileText size={14} /> View Resume
          </Link>
          <button type="button" className="btn-chunky" onClick={copyEmail} data-inspect="<CopyEmailCTA />">
            {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
            {copiedEmail ? "Copied!" : "Copy Email"}
          </button>
          <a href="#lab" className="btn-chunky" onClick={() => playClick(520)} data-inspect="<LabJumpCTA />">
            Run Interactive Lab ↓
          </a>
          <button
            type="button"
            className="btn-chunky"
            onClick={() => openCmdPalette("ask")}
            data-inspect="<AskAICTA />"
          >
            <Sparkles size={14} /> Ask Goutam AI
          </button>

          <div className="social-row" aria-label="Contact and coding profiles">
            <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="GitHub (Goutam16-Withcode)" aria-label="GitHub">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="LinkedIn" aria-label="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href={PROFILE.socials.kaggle} target="_blank" rel="noopener noreferrer" className="social-icon-btn mono" style={{ fontSize: "12px", fontWeight: 800 }} title="Kaggle (goutamsharma12)" aria-label="Kaggle">
              K
            </a>
            <a href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer" className="social-icon-btn mono" style={{ fontSize: "11px", fontWeight: 800 }} title="LeetCode (goutam___)" aria-label="LeetCode">
              LC
            </a>
            <a href={PROFILE.socials.codeforces} target="_blank" rel="noopener noreferrer" className="social-icon-btn mono" style={{ fontSize: "11px", fontWeight: 800 }} title="Codeforces (Goutam_Sharma78)" aria-label="Codeforces">
              CF
            </a>
            <a href={`mailto:${PROFILE.email}`} className="social-icon-btn" title={PROFILE.email} aria-label="Email">
              <Mail size={15} />
            </a>
            <a href="tel:+919244983885" className="social-icon-btn" title={PROFILE.phone} aria-label="Phone">
              <Phone size={15} />
            </a>
          </div>
        </div>

        {/* Role-Lens Switcher */}
        <div className="lens-bar" data-inspect="<RoleLensSwitcher />">
          <div>
            <span className="eyebrow" style={{ marginBottom: 0 }}>Recruiter Lens · {activeLensMeta.blurb}</span>
          </div>
          <div className="lens-pills" role="group" aria-label="Filter portfolio emphasis by role">
            {LENS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`lens-pill ${lens === opt.id ? "active" : ""}`}
                onClick={() => setLens(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="focus-card" data-inspect="<CurrentFocus />">
          <div className="focus-left">
            <span className="pulse-dot" aria-hidden="true" />
            <span className="focus-label">Current Focus</span>
            <span className="focus-text">
              AI/ML Researcher @ IIT Indore (Multimodal Sarcasm Detection) · B.Tech CSE &apos;27 · GCI World 2026 (UTokyo) &amp; Cohere Labs MLSS &apos;26
            </span>
          </div>
          <span className="cmd-item-sub">OPEN TO ML / GENAI ROLES</span>
        </div>
      </section>

      <SectionDivider />

      {/* EXPERIENCE */}
      <section id="work" className="section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">Career Path</span>
            <h2 className="section-title">Experience</h2>
          </div>
          <button
            type="button"
            className="btn-chunky"
            onClick={() => {
              playClick();
              const allOpen = EXPERIENCES.every((e) => openExp[e.id]);
              const next: Record<string, boolean> = {};
              EXPERIENCES.forEach((e) => {
                next[e.id] = !allOpen;
              });
              setOpenExp(next);
            }}
          >
            {EXPERIENCES.every((e) => openExp[e.id]) ? "Collapse All" : "Expand All"}
          </button>
        </div>

        <div className="exp-list">
          {sortedExperiences.map((exp) => {
            const isOpen = Boolean(openExp[exp.id]);
            const dimmed = lens !== "all" && !exp.lenses.includes(lens);
            return (
              <article
                key={exp.id}
                className={`exp-card ${isOpen ? "open" : ""} ${dimmed ? "lens-dimmed" : ""}`}
                data-inspect={`<ExperienceCard:${exp.id} />`}
              >
                <button
                  type="button"
                  className="exp-trigger"
                  aria-expanded={isOpen}
                  onClick={() => {
                    playClick();
                    setOpenExp((prev) => ({ ...prev, [exp.id]: !prev[exp.id] }));
                  }}
                >
                  <div className="exp-header-main">
                    <div className="exp-monogram">{exp.monogram}</div>
                    <div>
                      <div className="exp-company-row">
                        <span className="exp-company">{exp.company}</span>
                        {exp.badge && <span className="exp-badge">{exp.badge}</span>}
                      </div>
                      <div className="exp-role">
                        {exp.role} · {exp.mode}
                        {exp.supervisor ? ` · Supervisor: ${exp.supervisor}` : ""}
                      </div>
                    </div>
                  </div>

                  <div className="exp-meta">
                    <span className="exp-date">{exp.date}</span>
                    <ChevronDown className="exp-chevron" />
                  </div>
                </button>

                <div className="exp-body">
                  <ul className="exp-bullets">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="metric-pill-row">
                    {exp.highlights.map((h) => (
                      <span key={h} className="metric-pill">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <SectionDivider />

      {/* FEATURED PROJECTS */}
      <section id="projects" className="section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">Featured</span>
            <h2 className="section-title">Projects &amp; Systems</h2>
          </div>
          <Link href="/projects" className="mini-link" onClick={() => playClick()}>
            All Case Studies <ArrowRight size={13} />
          </Link>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((proj) => {
            const dimmed = lens !== "all" && !proj.lenses.includes(lens);
            const isArchOpen = Boolean(archOpen[proj.slug]);
            return (
              <article
                key={proj.slug}
                className={`project-card ${dimmed ? "lens-dimmed" : ""}`}
                data-inspect={`<ProjectCard:${proj.title} />`}
              >
                <div className="project-diagram-frame">
                  <div className="window-dots">
                    <span className="window-dot" />
                    <span className="window-dot" />
                    <span className="window-dot" />
                    <span className="window-title">{proj.slug}.pipeline</span>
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
                    <h3 className="project-title">
                      <span>{proj.title}</span>
                      <Link href={`/projects/${proj.slug}`} className="mini-link" style={{ fontSize: "11px" }}>
                        Case Study →
                      </Link>
                    </h3>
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

                  {isArchOpen && (
                    <div className="arch-drawer">
                      {proj.architecture.map((step) => (
                        <div key={step.step} style={{ marginBottom: "6px" }}>
                          <strong>{step.step}:</strong> {step.detail}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="project-actions">
                    {proj.slug === "atlas" || proj.slug === "anvesh" ? (
                      <button
                        type="button"
                        className="mini-link accent"
                        onClick={() => {
                          playClick();
                          setArchOpen((prev) => ({ ...prev, [proj.slug]: !prev[proj.slug] }));
                        }}
                      >
                        {isArchOpen ? "Hide Architecture" : "Inspect Architecture"}
                      </button>
                    ) : proj.slug === "chitrabodh" ? (
                      <Link href="/lab?tab=vision" className="mini-link accent" onClick={() => playClick()}>
                        Open Vision Lab →
                      </Link>
                    ) : (
                      <a href="#lab" className="mini-link accent" onClick={() => playClick()}>
                        Try Live Simulator →
                      </a>
                    )}
                    <Link href={`/projects/${proj.slug}`} className="mini-link">
                      Deep Dive
                    </Link>
                    <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="mini-link">
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="secondary-projects-grid">
          {secondaryProjects.map((sys) => (
            <div key={sys.slug} className="compact-card" data-inspect={`<SystemCard:${sys.slug} />`}>
              <div className="compact-card-top">
                <h3 className="compact-card-title">{sys.title}</h3>
                <Link href={`/projects/${sys.slug}`} className="mini-link" style={{ fontSize: "11px" }}>
                  Case Study →
                </Link>
              </div>
              <p className="project-desc">{sys.summary}</p>
              <div className="metric-pill-row" style={{ marginTop: "4px" }}>
                {sys.metrics.slice(0, 2).map((m) => (
                  <span key={m.label} className="metric-pill">
                    {m.value}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* INTERACTIVE ML & AGENT WORKBENCH */}
      <section id="lab" className="section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">Shenanigans &amp; Benchmarks</span>
            <h2 className="section-title">Interactive ML &amp; Agent Lab</h2>
          </div>
          <Link href="/lab" className="mini-link" onClick={() => playClick()}>
            Full-Screen Lab <ArrowRight size={13} />
          </Link>
        </div>

        <MLWorkbench />
      </section>

      <SectionDivider />

      {/* ACTIVITY & CP */}
      <section id="activity" className="section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">Consistency &amp; Proof</span>
            <h2 className="section-title">Activity &amp; Problem Solving</h2>
          </div>
          <span className="hand-note">100-day Kaggle streak ↓</span>
        </div>

        <ActivityTelemetry />
      </section>

      <SectionDivider />

      {/* ABOUT & SKILLS */}
      <section id="about" className="section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">About</span>
            <h2 className="section-title">Me &amp; Technical Arsenal</h2>
          </div>
        </div>

        <div className="about-grid" data-inspect="<AboutSection />">
          <div className="avatar-frame">
            <img src="/assets/avatar.png" alt="Goutam Sharma portrait illustration" />
          </div>
          <div>
            <h3 style={{ margin: "0 0 8px", fontSize: "22px", fontWeight: 800, letterSpacing: "-0.02em" }}>
              {PROFILE.name}
            </h3>
            <p style={{ margin: 0, color: "var(--content-secondary)", fontSize: "15px" }}>
              I&apos;m a Data Science &amp; ML/Generative AI engineer focused on reliable forecasting pipelines,
              multi-agent LangGraph architectures, and multimodal vision tooling. Whether validating temporal splits
              with 49 automated tests or sandboxing LLM-generated patches in network-isolated Docker containers, I care
              about measurable metrics and systems that survive real edge cases.
            </p>
            <div className="edu-card">
              <div className="edu-top">
                <strong>{PROFILE.education.institution}</strong>
                <span className="metric-pill">CGPA: {PROFILE.education.cgpa}</span>
              </div>
              <div style={{ fontSize: "13px", color: "var(--content-secondary)", marginTop: "4px" }}>
                {PROFILE.education.degree} · {PROFILE.education.location} · {PROFILE.education.period}
              </div>
              <div className="cmd-item-sub" style={{ marginTop: "6px" }}>
                Coursework: {PROFILE.education.coursework.join(", ")}
              </div>
            </div>
          </div>
        </div>

        <div className="skills-filter-bar" role="group" aria-label="Filter skills by category">
          {["All", ...SKILLS_CATEGORIES.map((c) => c.category)].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${skillFilter === cat ? "active" : ""}`}
              onClick={() => {
                playClick();
                setSkillFilter(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-matrix" data-inspect="<SkillsMatrix />">
          {SKILLS_CATEGORIES.filter((c) => skillFilter === "All" || c.category === skillFilter).map((group) => (
            <div key={group.category} className="skill-group-card">
              <h4 className="skill-group-title">{group.category}</h4>
              <div className="skill-chip-wrap">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* ACHIEVEMENTS */}
      <section id="highlights" className="section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">Recognition</span>
            <h2 className="section-title">Achievements &amp; Selections</h2>
          </div>
          <Link href="/blogs" className="mini-link" onClick={() => playClick()}>
            Engineering Notes <ArrowRight size={13} />
          </Link>
        </div>

        <div className="achievements-grid" data-inspect="<AchievementsGrid />">
          {sortedAchievements.map((ach) => {
            const dimmed = lens !== "all" && !ach.lenses.includes(lens);
            return (
              <div key={ach.id} className={`achievement-card ${dimmed ? "lens-dimmed" : ""}`}>
                <div className="achievement-icon">★</div>
                <div>
                  <span className="cmd-item-sub">{ach.org} · {ach.tag}</span>
                  <h3 className="achievement-title">{ach.title}</h3>
                  <p className="achievement-desc">{ach.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
