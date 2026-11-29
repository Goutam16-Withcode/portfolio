"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/resume";
import { useApp } from "./AppContext";

export function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <div className="section-divider-joints">
        <span className="joint left" />
        <span className="joint right" />
      </div>
    </div>
  );
}

export function Footer() {
  const { playClick } = useApp();

  return (
    <>
      <SectionDivider />
      <footer className="site-footer" data-inspect="<Footer />">
        <p className="footer-quote">
          “Correctness in validation, safety in sandboxing, and clarity in every pipeline stage.”
        </p>
        <div className="footer-row">
          <div>
            <div className="hand-note" style={{ fontSize: "23px" }}>
              Built with curiosity &amp; precision — {PROFILE.shortName}
            </div>
            <div className="footer-links" style={{ marginTop: "8px" }}>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <a href="tel:+919244983885">{PROFILE.phone}</a>
              <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={PROFILE.socials.kaggle} target="_blank" rel="noopener noreferrer">Kaggle</a>
              <a href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a>
              <a href={PROFILE.socials.codeforces} target="_blank" rel="noopener noreferrer">Codeforces</a>
              <Link href="/blogs">Blogs</Link>
              <Link href="/guestbook">GuestBook</Link>
            </div>
          </div>
          <button
            type="button"
            className="btn-chunky"
            onClick={() => {
              playClick(640);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            data-inspect="<BackToTop />"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </footer>
    </>
  );
}
