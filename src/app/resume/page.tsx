"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Copy, Printer } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCES, PROFILE, PROJECTS, SKILLS_CATEGORIES } from "@/data/resume";
import { useApp } from "@/components/AppContext";

export default function ResumePage() {
  const { playClick, showToast } = useApp();

  return (
    <section className="section-block">
      <div
        className="no-print"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "18px" }}
      >
        <Link href="/" className="mini-link">
          <ArrowLeft size={13} /> Back Home
        </Link>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn-chunky"
            onClick={() => {
              playClick();
              void navigator.clipboard?.writeText(PROFILE.email);
              showToast(`Copied ${PROFILE.email}`);
            }}
          >
            <Copy size={13} /> Copy Email
          </button>
          <button
            type="button"
            className="btn-chunky-primary"
            onClick={() => {
              playClick(600);
              window.print();
            }}
          >
            <Printer size={13} /> Print / Save PDF
          </button>
        </div>
      </div>

      <div className="resume-sheet" data-inspect="<ResumeSheet />">
        <h2>{PROFILE.name}</h2>
        <div style={{ fontWeight: 600, color: "var(--content-secondary)", marginBottom: "6px" }}>{PROFILE.title}</div>
        <div className="cmd-item-sub" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "14px" }}>
          <span>{PROFILE.email}</span>
          <span>{PROFILE.phone}</span>
          <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>

        <div className="resume-sec-title">Education</div>
        <div className="resume-item">
          <div className="resume-item-head">
            <span>{PROFILE.education.institution}</span>
            <span>{PROFILE.education.location}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", color: "var(--content-secondary)" }}>
            <span>
              {PROFILE.education.degree} | CGPA: {PROFILE.education.cgpa}
            </span>
            <span>{PROFILE.education.period}</span>
          </div>
          <div style={{ color: "var(--content-secondary)", marginTop: "3px" }}>
            <strong>Relevant Coursework:</strong> {PROFILE.education.coursework.join(", ")}
          </div>
        </div>

        <div className="resume-sec-title">Experience</div>
        {EXPERIENCES.map((exp) => (
          <div key={exp.id} className="resume-item">
            <div className="resume-item-head">
              <span>
                {exp.company} — {exp.role}
                {exp.supervisor ? ` (Supervisor: ${exp.supervisor})` : ""}
              </span>
              <span>
                {exp.mode} · {exp.date}
              </span>
            </div>
            <ul>
              {exp.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="resume-sec-title">Projects</div>
        {PROJECTS.filter((p) => p.category === "Featured").map((proj) => (
          <div key={proj.slug} className="resume-item">
            <div className="resume-item-head">
              <span>{proj.title}</span>
              <span className="cmd-item-sub">{proj.stack.join(" · ")}</span>
            </div>
            <ul>
              <li>{proj.summary}</li>
              {proj.engineeringDecisions.slice(0, 1).map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="resume-sec-title">Technical Skills</div>
        <ul>
          {SKILLS_CATEGORIES.map((cat) => (
            <li key={cat.category}>
              <strong>{cat.category}:</strong> {cat.skills.join(", ")}
            </li>
          ))}
        </ul>

        <div className="resume-sec-title">Achievements</div>
        <ul>
          {ACHIEVEMENTS.map((a) => (
            <li key={a.id}>
              <strong>{a.org}:</strong> {a.detail}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
