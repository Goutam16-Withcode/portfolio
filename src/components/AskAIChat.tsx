"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Copy, Maximize2, Minimize2, RotateCcw, Sparkles, Terminal, X } from "lucide-react";
import { useApp } from "./AppContext";

interface Citation {
  id: string;
  title: string;
  href: string;
  category: string;
}

interface TraceMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: string;
  latencyMs?: number;
  similarity?: number;
  cacheHit?: boolean;
  citations?: Citation[];
}

const SUGGESTIONS_BY_LENS: Record<string, string[]> = {
  all: [
    "60-sec recruiter pitch on Goutam",
    "Compare Hash vs FlyRank AI impact",
    "Walk through Bugify's 8-agent sandbox",
    "UTokyo, Cohere Labs & Stanford honors",
  ],
  "ml-systems": [
    "How did Hash cut MAE by 44.74%?",
    "Explain FlyRank's client holdout split",
    "What testing & CI/CD rigor does he use?",
  ],
  genai: [
    "Explain Bugify's 8 agents & 3 retries",
    "How does Atlas GraphRAG + MCP work?",
    "What LLM fine-tuning stack does he know?",
  ],
  research: [
    "IIT Gandhinagar PyMuPDF + BLIP pipeline",
    "IIIT Vadodara 6-script digit survey",
    "Stanford, UTokyo & Cohere selections",
  ],
};

function formatInline(text: string): React.ReactNode[] {
  // Cleanly render **bold** and `inline code` without external markdown dependencies
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} style={{ color: "var(--content)", fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={idx} className="ai-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedAnswer({ text }: { text: string }) {
  const lines = text.split("\n").filter((l) => l.trim().length > 0);
  return (
    <div className="ai-answer-prose">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (/^[-*•]\s+/.test(trimmed)) {
          return (
            <div key={i} className="ai-prose-bullet">
              <span className="ai-bullet-dot" aria-hidden="true">
                ›
              </span>
              <span>{formatInline(trimmed.replace(/^[-*•]\s+/, ""))}</span>
            </div>
          );
        }
        return (
          <p key={i} className="ai-prose-p">
            {formatInline(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

export function AskAIChat() {
  const router = useRouter();
  const { lens, playClick, showToast } = useApp();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [stageIdx, setStageIdx] = useState<number>(-1);
  const [messages, setMessages] = useState<TraceMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Query **Goutam's** engineering graph — ask about **IIT Indore (Multimodal Sarcasm Detection)**, **Hash (-44.74% MAE)**, **FlyRank (0.740 P@50)**, **Bugify's 8-agent Docker sandbox**, or **Atlas GraphRAG**.",
      provider: "GROUNDED · READY",
    },
  ]);

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, sending, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const sendMessage = async (textOverride?: string) => {
    const question = (textOverride ?? input).trim();
    if (!question || sending) return;

    playClick(580);
    const history = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: question }]);
    if (!textOverride) setInput("");
    setSending(true);
    setStageIdx(0);

    const t1 = setTimeout(() => setStageIdx(1), 120);
    const t2 = setTimeout(() => setStageIdx(2), 260);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }),
      });
      const data = (await res.json()) as {
        answer?: string;
        provider?: string;
        latencyMs?: number;
        similarity?: number;
        cacheHit?: boolean;
        citations?: Citation[];
        error?: string;
      };

      if (!res.ok || !data.answer) {
        showToast(data.error || "Could not get a response.");
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.answer!,
          provider: data.provider,
          latencyMs: data.latencyMs,
          similarity: data.similarity,
          cacheHit: data.cacheHit,
          citations: data.citations,
        },
      ]);
    } catch {
      showToast("AI request failed.");
    } finally {
      clearTimeout(t1);
      clearTimeout(t2);
      setSending(false);
      setStageIdx(-1);
    }
  };

  const copyTranscript = () => {
    playClick(540);
    const text = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => `${m.role === "user" ? "QUERY" : "GOUTAM AI"}: ${m.content}`)
      .join("\n\n");
    if (!text) {
      showToast("Nothing to copy yet");
      return;
    }
    void navigator.clipboard?.writeText(text);
    showToast("Copied AI transcript");
  };

  const suggestions = SUGGESTIONS_BY_LENS[lens] || SUGGESTIONS_BY_LENS.all;
  let queryCounter = 0;

  return (
    <div className="no-print">
      {!open && (
        <div className="ai-fab-stack">
          <span className="ai-fab-hand">ask anything ↓</span>
          <button
            type="button"
            className="btn-chunky-primary ai-fab-btn"
            onClick={() => {
              playClick(600);
              setOpen(true);
            }}
            aria-label="Open Goutam AI Query Workbench"
            data-inspect="<GoutamQueryDock />"
          >
            <span className="pulse-dot" aria-hidden="true" />
            <span className="mono" style={{ fontSize: "12px", fontWeight: 800 }}>
              GS.ask()
            </span>
            <Sparkles size={13} />
          </button>
        </div>
      )}

      {open && (
        <div
          className={`ai-workbench ${expanded ? "expanded" : ""}`}
          role="dialog"
          aria-label="Goutam AI Architectural Query Workbench"
          data-inspect="<GoutamQueryWorkbench />"
        >
          {/* Corner Blueprint Registration Marks */}
          <span className="ai-corner tl" aria-hidden="true" />
          <span className="ai-corner tr" aria-hidden="true" />
          <span className="ai-corner bl" aria-hidden="true" />
          <span className="ai-corner br" aria-hidden="true" />

          {/* Header */}
          <div className="ai-wb-head">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="ai-wb-badge">GS</span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                  <span className="mono" style={{ fontSize: "12.5px", fontWeight: 700, letterSpacing: "-0.02em" }}>
                    Goutam.ask()
                  </span>
                  <span className="ai-live-tag">
                    <span className="pulse-dot" style={{ width: "6px", height: "6px" }} />
                    RAG + CACHE
                  </span>
                </div>
                <div className="cmd-item-sub" style={{ fontSize: "10.5px" }}>
                  Grounded Resume &amp; Architecture Assistant
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "5px" }}>
              <button
                type="button"
                className="social-icon-btn"
                style={{ width: "28px", height: "28px" }}
                title="Copy transcript"
                onClick={copyTranscript}
              >
                <Copy size={12} />
              </button>
              <button
                type="button"
                className="social-icon-btn"
                style={{ width: "28px", height: "28px" }}
                title={expanded ? "Compact view" : "Expand workbench"}
                onClick={() => {
                  playClick();
                  setExpanded((v) => !v);
                }}
              >
                {expanded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
              </button>
              <button
                type="button"
                className="social-icon-btn"
                style={{ width: "28px", height: "28px" }}
                title="Reset session"
                onClick={() => {
                  playClick();
                  setMessages((prev) => [prev[0]]);
                }}
              >
                <RotateCcw size={12} />
              </button>
              <button
                type="button"
                className="social-icon-btn"
                style={{ width: "28px", height: "28px" }}
                title="Close"
                onClick={() => {
                  playClick();
                  setOpen(false);
                }}
              >
                <X size={13} />
              </button>
            </div>
          </div>

          {/* Live 3-Stage RAG Pipeline Trace Strip */}
          <div className="ai-trace-strip">
            {["01 Cache Check", "02 Context Retrieve", "03 Groq Synthesize"].map((label, idx) => {
              const state = sending ? (stageIdx > idx ? "done" : stageIdx === idx ? "active" : "") : "";
              return (
                <div key={label} className={`ai-trace-step ${state}`}>
                  <span className="ai-trace-dot" />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>

          {/* Notebook-style Query / Spec Stream */}
          <div className="ai-wb-stream" ref={listRef}>
            {messages.map((m) => {
              if (m.role === "user") {
                queryCounter += 1;
                const num = String(queryCounter).padStart(2, "0");
                return (
                  <div key={m.id} className="ai-query-block">
                    <span className="ai-query-idx">QUERY #{num}</span>
                    <div className="ai-query-text">{m.content}</div>
                  </div>
                );
              }

              return (
                <div key={m.id} className="ai-response-block">
                  <div className="ai-response-head">
                    <span className={`ai-provider-pill ${m.cacheHit ? "cached" : ""}`}>
                      <Terminal size={10} />
                      {m.provider || "GROUNDED"}
                    </span>
                    <span className="cmd-item-sub" style={{ fontSize: "10.5px", fontVariantNumeric: "tabular-nums" }}>
                      {typeof m.latencyMs === "number" ? `${m.latencyMs}ms` : ""}
                      {typeof m.similarity === "number" ? ` · sim ${m.similarity.toFixed(2)}` : ""}
                    </span>
                  </div>

                  <FormattedAnswer text={m.content} />

                  {m.citations && m.citations.length > 0 && (
                    <div className="ai-citations-row">
                      {m.citations.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          className="ai-cite-chip"
                          onClick={() => {
                            playClick();
                            router.push(c.href);
                          }}
                        >
                          <span className="ai-cite-cat">{c.category}</span>
                          <span>{c.title}</span>
                          <ArrowUpRight size={11} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {sending && (
              <div className="ai-response-block">
                <div className="ai-response-head">
                  <span className="ai-provider-pill">EXECUTING PIPELINE...</span>
                </div>
                <div className="cmd-item-sub" style={{ fontSize: "12px" }}>
                  Scanning semantic cache → retrieving resume graph → generating grounded response...
                </div>
              </div>
            )}
          </div>

          {/* Lens-Synced Prompt Chips */}
          <div className="ai-wb-prompts">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                className="ai-prompt-chip"
                onClick={() => void sendMessage(s)}
                disabled={sending}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Tactile Terminal Input */}
          <form
            className="ai-wb-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
          >
            <span className="mono" style={{ color: "var(--inspect)", fontWeight: 800, fontSize: "14px" }}>
              &gt;
            </span>
            <input
              ref={inputRef}
              type="text"
              className="ai-wb-input"
              placeholder="Ask about metrics, architecture, internships..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="btn-chunky-primary"
              style={{ padding: "6px 12px", fontSize: "12px" }}
              disabled={sending}
            >
              Run ↵
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
