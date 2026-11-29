"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, CornerDownLeft, Search, Sparkles, Terminal } from "lucide-react";
import { PROFILE } from "@/data/resume";
import { useApp } from "./AppContext";

interface AskResult {
  answer: string;
  cacheHit: boolean;
  provider?: string;
  latencyMs: number;
  similarity: number;
  citations: { id: string; title: string; href: string; category: string }[];
}

export function CommandPalette() {
  const router = useRouter();
  const { cmdOpen, setCmdOpen, cmdInitialTab, toggleTheme, toggleXRay, toggleSound, setLens, showToast, playClick } =
    useApp();
  const [tab, setTab] = useState<"commands" | "ask">("commands");
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  // Ask AI state
  const [askInput, setAskInput] = useState("");
  const [asking, setAsking] = useState(false);
  const [askResult, setAskResult] = useState<AskResult | null>(null);

  useEffect(() => {
    if (cmdOpen) {
      setTab(cmdInitialTab);
      setSelectedIdx(0);
    }
  }, [cmdOpen, cmdInitialTab]);

  const commands = useMemo(
    () => [
      { id: "home", label: "Go to Home", sub: "/", run: () => router.push("/") },
      { id: "projects", label: "Explore Projects & Case Studies", sub: "/projects", run: () => router.push("/projects") },
      { id: "lab", label: "Open Interactive ML & Agent Lab", sub: "/lab", run: () => router.push("/lab") },
      { id: "blogs", label: "Read Engineering Notes / Blogs", sub: "/blogs", run: () => router.push("/blogs") },
      { id: "guestbook", label: "Sign the GuestBook", sub: "/guestbook", run: () => router.push("/guestbook") },
      { id: "resume", label: "Open Printable Resume Sheet", sub: "/resume", run: () => router.push("/resume") },
      { id: "lens-ml", label: "Lens: ML Systems & Forecasting", sub: "Filter view", run: () => setLens("ml-systems") },
      { id: "lens-genai", label: "Lens: GenAI & Multi-Agent", sub: "Filter view", run: () => setLens("genai") },
      { id: "lens-research", label: "Lens: Vision & Research", sub: "Filter view", run: () => setLens("research") },
      { id: "theme", label: "Toggle Dark / Light Theme", sub: "View transition", run: () => toggleTheme() },
      { id: "xray", label: "Toggle Figma X-Ray Inspect Mode", sub: "[ ]", run: () => toggleXRay() },
      { id: "sound", label: "Toggle Keycap Sound FX", sub: "Web Audio", run: () => toggleSound() },
      {
        id: "email",
        label: `Copy Email (${PROFILE.email})`,
        sub: "Clipboard",
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
          showToast(`Copied ${PROFILE.email}`);
        },
      },
    ],
    [router, setLens, toggleTheme, toggleXRay, toggleSound, showToast]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q));
  }, [commands, query]);

  const runAsk = async (qText?: string) => {
    const question = (qText ?? askInput).trim();
    if (!question) return;
    playClick(560);
    setAsking(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = (await res.json()) as AskResult;
      setAskResult(data);
    } catch {
      showToast("Ask AI request failed");
    } finally {
      setAsking(false);
    }
  };

  if (!cmdOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette and Ask Goutam AI"
      onClick={(e) => {
        if (e.target === e.currentTarget) setCmdOpen(false);
      }}
    >
      <div className="cmd-dialog">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 14px",
            borderBottom: "1px dashed var(--line-strong)",
            background: "var(--surface-subtle)",
          }}
        >
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              type="button"
              className={`tab-btn ${tab === "commands" ? "active" : ""}`}
              onClick={() => setTab("commands")}
            >
              <Terminal size={13} /> Commands
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === "ask" ? "active" : ""}`}
              onClick={() => setTab("ask")}
            >
              <Sparkles size={13} /> Ask Goutam AI (Semantic RAG)
            </button>
          </div>
          <span className="cmd-item-sub">ESC to close</span>
        </div>

        {tab === "commands" ? (
          <>
            <div className="cmd-input-row">
              <Search size={16} style={{ color: "var(--content-muted)", flexShrink: 0 }} />
              <input
                autoFocus
                type="text"
                className="cmd-input"
                placeholder="Jump to page, switch role lens, toggle X-Ray..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelectedIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelectedIdx((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter" && filtered[selectedIdx]) {
                    e.preventDefault();
                    playClick();
                    filtered[selectedIdx].run();
                    setCmdOpen(false);
                  }
                }}
              />
            </div>
            <div className="cmd-list">
              {filtered.length === 0 ? (
                <div style={{ padding: "18px", textAlign: "center" }} className="cmd-item-sub">
                  No matching command — switch to “Ask Goutam AI” to query his projects &amp; experience.
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-item ${idx === selectedIdx ? "selected" : ""}`}
                    onClick={() => {
                      playClick();
                      item.run();
                      setCmdOpen(false);
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                      {item.id === "email" ? <Copy size={13} /> : <CornerDownLeft size={13} />}
                      {item.label}
                    </span>
                    <span className="cmd-item-sub">{item.sub}</span>
                  </button>
                ))
              )}
            </div>
          </>
        ) : (
          <div style={{ padding: "16px" }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void runAsk();
              }}
              style={{ display: "flex", gap: "8px", marginBottom: "12px" }}
            >
              <input
                autoFocus
                type="text"
                className="field-input"
                placeholder="Ask about Hash MAE, Bugify Docker sandbox, Atlas, IIT-Gn..."
                value={askInput}
                onChange={(e) => setAskInput(e.target.value)}
              />
              <button type="submit" className="btn-chunky-primary" disabled={asking}>
                {asking ? "Thinking..." : "Ask"}
              </button>
            </form>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }}>
              {[
                "How did Goutam reduce Hash's MAE?",
                "Explain Bugify's Docker sandbox",
                "What did he build at IIT Gandhinagar?",
                "Summarize his fellowships & ratings",
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="scenario-pill"
                  onClick={() => {
                    setAskInput(preset);
                    void runAsk(preset);
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>

            {askResult && (
              <div
                style={{
                  border: "1px solid var(--line-strong)",
                  borderRadius: "12px",
                  padding: "14px",
                  background: "var(--surface-subtle)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    className="metric-pill"
                    style={{
                      background: askResult.cacheHit ? "var(--status-green-bg)" : "var(--brand)",
                      color: askResult.cacheHit ? "var(--status-green)" : "var(--brand-content)",
                    }}
                  >
                    {askResult.provider || (askResult.cacheHit ? "SEMANTIC CACHE HIT" : "RAG RETRIEVAL")} · {askResult.latencyMs}ms · sim{" "}
                    {askResult.similarity.toFixed(2)}
                  </span>
                  <span className="cmd-item-sub">Ask the same concept again to trigger semantic cache!</span>
                </div>
                <p style={{ margin: "0 0 10px", fontSize: "13.5px", color: "var(--content)" }}>{askResult.answer}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {askResult.citations.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="mini-link"
                      onClick={() => {
                        router.push(c.href);
                        setCmdOpen(false);
                      }}
                    >
                      [{c.category}] {c.title} →
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
