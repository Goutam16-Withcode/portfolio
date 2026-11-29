"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  createdAt: string;
}

export default function GuestBookPage() {
  const { playClick, showToast } = useApp();
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Engineer / Recruiter");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/guestbook")
      .then((r) => r.json())
      .then((d: { entries?: GuestbookEntry[] }) => {
        if (d.entries) setEntries(d.entries);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 3) {
      showToast("Enter your name and a short message.");
      return;
    }
    playClick(580);
    setSubmitting(true);
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, message }),
      });
      const data = (await res.json()) as { entries?: GuestbookEntry[]; error?: string };
      if (!res.ok) {
        showToast(data.error || "Failed to post entry.");
        return;
      }
      if (data.entries) setEntries(data.entries);
      setName("");
      setMessage("");
      showToast("Signed GuestBook!");
    } catch {
      showToast("Could not save GuestBook note.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-block">
      <div style={{ marginBottom: "18px" }}>
        <Link href="/" className="mini-link">
          <ArrowLeft size={13} /> Back Home
        </Link>
      </div>

      <div className="section-head">
        <div>
          <span className="eyebrow">Community &amp; Notes</span>
          <h1 className="section-title" style={{ fontSize: "32px" }}>
            GuestBook
          </h1>
        </div>
        <span className="hand-note">say hello!</span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bench-card"
        style={{ marginBottom: "22px", display: "flex", flexDirection: "column", gap: "10px" }}
        data-inspect="<GuestBookForm />"
      >
        <div className="bench-grid" style={{ marginBottom: 0 }}>
          <div>
            <label className="cmd-item-sub" htmlFor="gb-name">
              NAME
            </label>
            <input
              id="gb-name"
              type="text"
              className="field-input"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="cmd-item-sub" htmlFor="gb-role">
              ROLE / ORG
            </label>
            <input
              id="gb-role"
              type="text"
              className="field-input"
              placeholder="Recruiter, ML Engineer, Researcher..."
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="cmd-item-sub" htmlFor="gb-msg">
            MESSAGE
          </label>
          <textarea
            id="gb-msg"
            rows={3}
            className="field-textarea"
            placeholder="Leave a note, feedback on Bugify/Atlas, or collaboration idea..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button type="submit" className="btn-chunky-primary" disabled={submitting}>
            <Send size={13} /> {submitting ? "Signing..." : "Sign GuestBook"}
          </button>
        </div>
      </form>

      <div className="exp-list" data-inspect="<GuestBookEntries />">
        {entries.map((entry) => (
          <article key={entry.id} className="post-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <strong>{entry.name}</strong>
                <span className="exp-badge">{entry.role}</span>
              </div>
              <span className="cmd-item-sub">{entry.createdAt}</span>
            </div>
            <p style={{ margin: 0, color: "var(--content-secondary)", fontSize: "14px" }}>{entry.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
