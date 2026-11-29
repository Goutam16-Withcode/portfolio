"use client";

import React, { useEffect, useRef, useState } from "react";
import { Activity, Cpu, Eye, GitBranch, Play, RotateCcw, StepForward, Terminal } from "lucide-react";
import {
  ATLAS_GRAPH,
  BUGIFY_SCENARIOS,
  FLYRANK_DATA,
  HASH_SERIES,
  IITGN_VISION_SAMPLES,
  type BugifyScenario,
} from "@/data/labs";
import { useApp } from "./AppContext";

export type LabTab = "bugify" | "atlas" | "benchmarks" | "vision";

export function MLWorkbench({ initialTab = "bugify" }: { initialTab?: LabTab }) {
  const { playClick, showToast } = useApp();
  const [tab, setTab] = useState<LabTab>(initialTab);

  // Bugify state
  const [scenario, setScenario] = useState<BugifyScenario>(BUGIFY_SCENARIOS[0]);
  const [customTrace, setCustomTrace] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [analyzingCustom, setAnalyzingCustom] = useState(false);
  const [stepIdx, setStepIdx] = useState(-1); // -1 idle, 0..7 running/done
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<{ cls: string; text: string }[]>([
    { cls: "log-muted", text: "$ bugify-router --ready (8 agents · Qdrant 384d + Groq LLaMA 3.3 · Docker 512MB/60s)" },
  ]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Atlas GraphRAG state
  const [activeNode, setActiveNode] = useState(ATLAS_GRAPH.nodes[0]);
  const [activeTraceId, setActiveTraceId] = useState<string>(ATLAS_GRAPH.sampleTraces[1].id);

  // Benchmarks state
  const [benchMode, setBenchMode] = useState<"hash" | "flyrank">("hash");
  const [hashStage, setHashStage] = useState(2);
  const [flyrankStage, setFlyrankStage] = useState(3);
  const [hoverWin, setHoverWin] = useState<number>(11);

  // Vision OCR state
  const [selectedModel, setSelectedModel] = useState(IITGN_VISION_SAMPLES[0].models[0].name);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const resetBugify = (nextScen: BugifyScenario = scenario) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setStepIdx(-1);
    setLogs([
      { cls: "log-muted", text: `$ bugify-router --target "${nextScen.label}"` },
      { cls: "log-err", text: nextScen.traceback },
      { cls: "log-muted", text: "Ready: click 'Run 8-Agent Pipeline' or 'Step +1'." },
    ]);
  };

  const runBugify = (targetScen: BugifyScenario = scenario) => {
    if (timerRef.current) clearInterval(timerRef.current);
    playClick(580);
    setRunning(true);
    setStepIdx(0);
    setLogs([
      { cls: "log-muted", text: `$ bugify-router --execute "${targetScen.label}"` },
      { cls: "log-err", text: targetScen.traceback },
    ]);

    let idx = 0;
    timerRef.current = setInterval(() => {
      const stage = targetScen.stages[idx];
      if (!stage) {
        if (timerRef.current) clearInterval(timerRef.current);
        setRunning(false);
        return;
      }
      setStepIdx(idx);
      setLogs((prev) => [
        ...prev,
        {
          cls: stage.status === "retry" ? "log-warn" : idx >= 6 ? "log-ok" : "log-info",
          text: `[${stage.agent}] ${stage.log} (${stage.ms}ms)`,
        },
      ]);
      idx++;
      if (idx >= targetScen.stages.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setRunning(false);
        setStepIdx(targetScen.stages.length);
      }
    }, 320);
  };

  const stepBugify = () => {
    if (running) return;
    playClick(520);
    const next = stepIdx < 0 ? 0 : stepIdx + 1;
    if (next >= scenario.stages.length) {
      setStepIdx(scenario.stages.length);
      return;
    }
    const stage = scenario.stages[next];
    setStepIdx(next);
    setLogs((prev) => [
      ...prev,
      {
        cls: stage.status === "retry" ? "log-warn" : next >= 6 ? "log-ok" : "log-info",
        text: `[${stage.agent}] ${stage.log} (${stage.ms}ms)`,
      },
    ]);
    if (next === scenario.stages.length - 1) {
      setTimeout(() => setStepIdx(scenario.stages.length), 180);
    }
  };

  const submitCustomTraceback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTrace.trim()) return;
    setAnalyzingCustom(true);
    try {
      const res = await fetch("/api/bugify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ traceback: customTrace }),
      });
      if (!res.ok) {
        showToast("Please paste a valid Python traceback.");
        return;
      }
      const analyzed = (await res.json()) as BugifyScenario;
      setScenario(analyzed);
      setShowCustomInput(false);
      runBugify(analyzed);
    } catch {
      showToast("Traceback analysis failed.");
    } finally {
      setAnalyzingCustom(false);
    }
  };

  const activeTrace = ATLAS_GRAPH.sampleTraces.find((t) => t.id === activeTraceId) || ATLAS_GRAPH.sampleTraces[0];
  const visionSample = IITGN_VISION_SAMPLES[0];

  return (
    <div className="workbench-frame" data-inspect="<MLWorkbench />">
      <div className="workbench-tabs">
        <div className="tab-group" role="tablist" aria-label="Interactive ML & Agent Workbench">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "bugify"}
            className={`tab-btn ${tab === "bugify" ? "active" : ""}`}
            onClick={() => {
              playClick();
              setTab("bugify");
            }}
          >
            <Terminal size={14} /> Bugify 8-Agent
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "atlas"}
            className={`tab-btn ${tab === "atlas" ? "active" : ""}`}
            onClick={() => {
              playClick();
              setTab("atlas");
            }}
          >
            <GitBranch size={14} /> Atlas GraphRAG
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "benchmarks"}
            className={`tab-btn ${tab === "benchmarks" ? "active" : ""}`}
            onClick={() => {
              playClick();
              setTab("benchmarks");
            }}
          >
            <Activity size={14} /> Hash &amp; FlyRank
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "vision"}
            className={`tab-btn ${tab === "vision" ? "active" : ""}`}
            onClick={() => {
              playClick();
              setTab("vision");
            }}
          >
            <Eye size={14} /> IIT-Gn OCR/VLM
          </button>
        </div>

        <span className="cmd-item-sub">
          {tab === "bugify"
            ? "LangGraph · Docker 512MB"
            : tab === "atlas"
              ? "GraphRAG + MCP + Cache"
              : tab === "benchmarks"
                ? "2,928h + 30k pages"
                : "5 OCR & VLMs"}
        </span>
      </div>

      {/* TAB 1: BUGIFY 8-AGENT SIMULATOR */}
      {tab === "bugify" && (
        <div className="workbench-pane" role="tabpanel">
          <div className="scenario-bar">
            <div className="scenario-pills">
              {BUGIFY_SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`scenario-pill ${scenario.id === s.id ? "active" : ""}`}
                  onClick={() => {
                    playClick();
                    setScenario(s);
                    resetBugify(s);
                  }}
                >
                  {s.label}
                </button>
              ))}
              <button
                type="button"
                className={`scenario-pill ${showCustomInput ? "active" : ""}`}
                onClick={() => setShowCustomInput((v) => !v)}
              >
                + Custom Traceback
              </button>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn-chunky-primary"
                onClick={() => runBugify(scenario)}
                disabled={running}
              >
                <Play size={13} /> {running ? "Running..." : "Run 8-Agent Pipeline"}
              </button>
              <button type="button" className="btn-chunky" onClick={stepBugify} disabled={running}>
                <StepForward size={13} /> Step +1
              </button>
              <button
                type="button"
                className="btn-chunky"
                onClick={() => {
                  playClick();
                  resetBugify(scenario);
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          {showCustomInput && (
            <form
              onSubmit={submitCustomTraceback}
              style={{
                marginBottom: "16px",
                padding: "12px",
                borderRadius: "10px",
                border: "1px dashed var(--line-strong)",
                background: "var(--surface-subtle)",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <label className="cmd-item-sub" htmlFor="custom-tb">
                Paste any Python traceback (analyzed live via POST /api/bugify — detects KeyError, ZeroDivisionError, SQLi, Timeout, Dim mismatch):
              </label>
              <textarea
                id="custom-tb"
                rows={3}
                className="field-textarea mono"
                style={{ fontSize: "12px" }}
                placeholder='File "app/service.py", line 27, in compute_ratio&#10;ZeroDivisionError: division by zero'
                value={customTrace}
                onChange={(e) => setCustomTrace(e.target.value)}
              />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                <button type="submit" className="btn-chunky-primary" disabled={analyzingCustom}>
                  {analyzingCustom ? "Analyzing AST..." : "Analyze & Run Pipeline"}
                </button>
              </div>
            </form>
          )}

          <div className="dag-pipeline" id="dag-pipeline">
            {scenario.stages.map((st, idx) => {
              const stateCls =
                stepIdx >= scenario.stages.length || stepIdx > idx
                  ? st.status === "retry"
                    ? "warn"
                    : "done"
                  : stepIdx === idx
                    ? "running"
                    : "";
              return (
                <div key={st.agent} className={`dag-node ${stateCls}`}>
                  <div className="dag-node-step">
                    <span>{st.agent.slice(0, 2)}</span>
                    <span>{stateCls === "done" ? "OK" : stateCls === "warn" ? "RETRY" : stateCls === "running" ? "RUN" : "IDLE"}</span>
                  </div>
                  <div className="dag-node-name">{st.agent.slice(3)}</div>
                  <div className="dag-node-time">{stateCls ? `${st.ms}ms` : "—"}</div>
                </div>
              );
            })}
          </div>

          <div className="sim-split">
            <div className="terminal-box">
              <div className="terminal-head">
                <span>langgraph · conditional-router (max 3 retries)</span>
                <span>{scenario.retryInfo || "Docker 512MB · --network=none"}</span>
              </div>
              <div className="terminal-logs">
                {logs.map((l, i) => (
                  <div key={i} className={`log-line ${l.cls}`}>
                    {l.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="diff-box">
              <div className="diff-head">
                <span>{scenario.diffTitle}</span>
                <span style={{ color: stepIdx >= scenario.stages.length ? "var(--status-green)" : "var(--content-muted)" }}>
                  {stepIdx >= scenario.stages.length ? "PYTEST PASSED (EPHEMERAL DOCKER)" : "AWAITING SANDBOX VERIFICATION"}
                </span>
              </div>
              <div className="diff-body">
                {scenario.diffLines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`diff-line ${line.type === "del" ? "diff-del" : line.type === "add" ? "diff-add" : ""}`}
                  >
                    {line.type === "del" ? `- ${line.text}` : line.type === "add" ? `+ ${line.text}` : `  ${line.text}`}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ATLAS GRAPHRAG & MCP EXPLORER */}
      {tab === "atlas" && (
        <div className="workbench-pane" role="tabpanel">
          <div className="scenario-bar">
            <div className="scenario-pills">
              {ATLAS_GRAPH.sampleTraces.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  className={`scenario-pill ${activeTraceId === tr.id ? "active" : ""}`}
                  onClick={() => {
                    playClick();
                    setActiveTraceId(tr.id);
                  }}
                >
                  {tr.cacheHit ? "⚡ Cache-Hit Query" : "🕸️ Multi-Hop GraphRAG + MCP"}
                </button>
              ))}
            </div>
            <span className="metric-pill">
              {activeTrace.cacheHit ? `Semantic Cache Hit · ${activeTrace.latencyMs}ms` : `Graph + MCP · ${activeTrace.latencyMs}ms`}
            </span>
          </div>

          <div
            style={{
              border: "1px solid var(--line-strong)",
              borderRadius: "12px",
              padding: "14px",
              background: "var(--surface-subtle)",
              marginBottom: "14px",
            }}
          >
            <svg viewBox="0 0 600 240" style={{ width: "100%", height: "auto", display: "block" }}>
              {ATLAS_GRAPH.edges.map(([fromId, toId]) => {
                const a = ATLAS_GRAPH.nodes.find((n) => n.id === fromId)!;
                const b = ATLAS_GRAPH.nodes.find((n) => n.id === toId)!;
                const activeEdge = activeTrace.hops.includes(fromId) && activeTrace.hops.includes(toId);
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={activeEdge ? "var(--inspect)" : "var(--line-strong)"}
                    strokeWidth={activeEdge ? 2.6 : 1.5}
                    strokeDasharray={activeEdge ? undefined : "4 4"}
                  />
                );
              })}

              {ATLAS_GRAPH.nodes.map((node) => {
                const inHop = activeTrace.hops.includes(node.id);
                const selected = activeNode.id === node.id;
                return (
                  <g
                    key={node.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      playClick();
                      setActiveNode(node);
                    }}
                  >
                    <rect
                      x={node.x - 52}
                      y={node.y - 22}
                      width="104"
                      height="44"
                      rx="10"
                      fill={selected ? "var(--brand)" : inHop ? "var(--surface)" : "var(--surface-raised)"}
                      stroke={selected || inHop ? "var(--inspect)" : "var(--line-strong)"}
                      strokeWidth={selected ? 2.2 : 1.4}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill={selected ? "var(--brand-content)" : "var(--content)"}
                      fontFamily="var(--font-geist-mono), monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div style={{ marginTop: "10px", fontSize: "12.5px", color: "var(--content-secondary)" }}>
              <strong style={{ color: "var(--content)" }}>{activeNode.label}:</strong> {activeNode.desc}
            </div>
          </div>

          <div className="cli-stepper">
            <div className="bench-label">
              <span>QUERY: &ldquo;{activeTrace.query}&rdquo;</span>
              <span className="bench-delta">{activeTrace.cacheHit ? "CACHE HIT" : "SELF-CORRECTED"}</span>
            </div>
            <p style={{ margin: 0, fontSize: "13.5px", color: "var(--content-secondary)" }}>{activeTrace.answer}</p>
          </div>
        </div>
      )}

      {/* TAB 3: HASH 2,928H RESIDUAL CHART & FLYRANK ABLATIONS */}
      {tab === "benchmarks" && (
        <div className="workbench-pane" role="tabpanel">
          <div className="scenario-bar">
            <div className="scenario-pills">
              <button
                type="button"
                className={`scenario-pill ${benchMode === "hash" ? "active" : ""}`}
                onClick={() => {
                  playClick();
                  setBenchMode("hash");
                }}
              >
                Hash · Bike-Demand (2,928h)
              </button>
              <button
                type="button"
                className={`scenario-pill ${benchMode === "flyrank" ? "active" : ""}`}
                onClick={() => {
                  playClick();
                  setBenchMode("flyrank");
                }}
              >
                FlyRank AI · Content Refresh (30k pages)
              </button>
            </div>
            <span className="metric-pill">
              {benchMode === "hash" ? "HistGradientBoostingRegressor · 49 tests" : "Random Forest · Client Holdout"}
            </span>
          </div>

          {benchMode === "hash" ? (
            <>
              <div className="bench-grid">
                <div className="bench-card">
                  <div className="bench-label">
                    <span>VALIDATION MAE (LOWER IS BETTER)</span>
                    <span className="bench-delta">-44.74%</span>
                  </div>
                  <div className="bar-row">
                    <div className="bar-meta">
                      <span>24h Persistence Baseline</span>
                      <span>83.65</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill baseline" style={{ width: "84%" }} />
                    </div>
                  </div>
                  <div className="bar-row">
                    <div className="bar-meta">
                      <span>HistGradientBoostingRegressor</span>
                      <span>46.22</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill model" style={{ width: "46%" }} />
                    </div>
                  </div>
                </div>

                <div className="bench-card">
                  <div className="bench-label">
                    <span>VALIDATION RMSE (LOWER IS BETTER)</span>
                    <span className="bench-delta">-51.34%</span>
                  </div>
                  <div className="bar-row">
                    <div className="bar-meta">
                      <span>24h Persistence Baseline</span>
                      <span>139.64</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill baseline" style={{ width: "92%" }} />
                    </div>
                  </div>
                  <div className="bar-row">
                    <div className="bar-meta">
                      <span>HistGradientBoostingRegressor</span>
                      <span>67.95</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill model" style={{ width: "45%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2,928-Hour Rolling Window Explorer */}
              <div
                style={{
                  border: "1px solid var(--line-strong)",
                  borderRadius: "12px",
                  padding: "14px",
                  background: "var(--surface-subtle)",
                  marginBottom: "14px",
                }}
              >
                <div className="bench-label">
                  <span>2,928-HOUR ROLLING WINDOW MAE (BASELINE VS HIST-GBR)</span>
                  <span>
                    Window {HASH_SERIES.windows[hoverWin].label}: Baseline {HASH_SERIES.windows[hoverWin].baselineMae} → Model{" "}
                    <strong style={{ color: "var(--status-green)" }}>{HASH_SERIES.windows[hoverWin].modelMae}</strong>
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
                    gap: "6px",
                    alignItems: "end",
                    height: "110px",
                    paddingTop: "10px",
                  }}
                >
                  {HASH_SERIES.windows.map((w, idx) => (
                    <button
                      key={w.label}
                      type="button"
                      onMouseEnter={() => setHoverWin(idx)}
                      onClick={() => setHoverWin(idx)}
                      style={{
                        border: "none",
                        background: hoverWin === idx ? "var(--surface-raised)" : "transparent",
                        borderRadius: "6px",
                        padding: "4px 2px",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        gap: "3px",
                      }}
                      title={`${w.label}: Baseline MAE ${w.baselineMae} vs Model ${w.modelMae}`}
                    >
                      <div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "72px", width: "100%", justifyContent: "center" }}>
                        <span
                          style={{
                            width: "7px",
                            height: `${Math.round((w.baselineMae / 95) * 70)}px`,
                            background: "var(--content-subtle)",
                            borderRadius: "3px 3px 0 0",
                          }}
                        />
                        <span
                          style={{
                            width: "7px",
                            height: `${Math.round((w.modelMae / 95) * 70)}px`,
                            background: "var(--inspect)",
                            borderRadius: "3px 3px 0 0",
                          }}
                        />
                      </div>
                      <span className="mono" style={{ fontSize: "9.5px", color: "var(--content-muted)" }}>
                        {w.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="cli-stepper">
                <div className="cli-stage-pills">
                  {HASH_SERIES.cliStages.map((st, idx) => (
                    <button
                      key={st.name}
                      type="button"
                      className={`scenario-pill ${hashStage === idx ? "active" : ""}`}
                      onClick={() => {
                        playClick();
                        setHashStage(idx);
                      }}
                    >
                      {st.name}
                    </button>
                  ))}
                </div>
                <pre className="cli-output-pre">{HASH_SERIES.cliStages[hashStage].out}</pre>
              </div>
            </>
          ) : (
            <>
              <div className="bench-grid">
                {FLYRANK_DATA.metrics.map((m) => (
                  <div key={m.label} className="bench-card">
                    <div className="bench-label">
                      <span>{m.label}</span>
                      <span className="bench-delta">{m.note}</span>
                    </div>
                    <div className="bar-row">
                      <div className="bar-meta">
                        <span>Unseen Client Domains</span>
                        <span>{m.value}</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill model" style={{ width: `${m.pct}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
                <div className="bench-card">
                  <div className="bench-label">
                    <span>PRODUCTION REFRESH QUEUE</span>
                    <span className="bench-delta">30,000 → 3,602</span>
                  </div>
                  <p style={{ margin: "6px 0 0", fontSize: "13px", color: "var(--content-secondary)" }}>
                    Client-based holdout splits prevent domain leakage while surfacing <strong>3,602 high-confidence pages</strong> for refresh.
                  </p>
                </div>
              </div>

              <div className="cli-stepper">
                <div className="cli-stage-pills">
                  {FLYRANK_DATA.cliStages.map((st, idx) => (
                    <button
                      key={st.name}
                      type="button"
                      className={`scenario-pill ${flyrankStage === idx ? "active" : ""}`}
                      onClick={() => {
                        playClick();
                        setFlyrankStage(idx);
                      }}
                    >
                      {st.name}
                    </button>
                  ))}
                </div>
                <pre className="cli-output-pre">{FLYRANK_DATA.cliStages[flyrankStage].out}</pre>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 4: IIT-GN VISION & OCR BENCHMARK VIEWER */}
      {tab === "vision" && (
        <div className="workbench-pane" role="tabpanel">
          <div className="scenario-bar">
            <span className="metric-pill">{visionSample.paper}</span>
            <span className="cmd-item-sub">Supervisor: Prof. Mayank Singh · IIT Gandhinagar SRIP</span>
          </div>

          <div
            style={{
              border: "1px solid var(--line-strong)",
              borderRadius: "12px",
              padding: "14px",
              background: "var(--surface-subtle)",
              marginBottom: "14px",
            }}
          >
            <div style={{ fontSize: "12.5px", color: "var(--content-secondary)", marginBottom: "8px" }}>
              <strong style={{ color: "var(--content)" }}>Extraction Stage:</strong> {visionSample.extraction}
            </div>
            <div
              style={{
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px dashed var(--line-strong)",
                background: "var(--surface)",
                fontSize: "13px",
              }}
            >
              <strong>Caption:</strong> {visionSample.blipCaption}
            </div>
          </div>

          <div className="bench-grid">
            {visionSample.models.map((m) => (
              <button
                key={m.name}
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedModel(m.name);
                }}
                className="bench-card"
                style={{
                  textAlign: "left",
                  borderColor: selectedModel === m.name ? "var(--inspect)" : "var(--line-strong)",
                }}
              >
                <div className="bench-label">
                  <span style={{ color: "var(--content)", fontWeight: 700 }}>{m.name}</span>
                  <span className="bench-delta">{m.highlight}</span>
                </div>
                <div className="bar-row">
                  <div className="bar-meta">
                    <span>Character F1</span>
                    <span>{m.charF1.toFixed(2)}%</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill model" style={{ width: `${m.charF1}%` }} />
                  </div>
                </div>
                <div className="bar-row">
                  <div className="bar-meta">
                    <span>Word F1</span>
                    <span>{m.wordF1.toFixed(2)}%</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill baseline" style={{ width: `${m.wordF1}%` }} />
                  </div>
                </div>
                <div className="cmd-item-sub" style={{ marginTop: "8px" }}>
                  LCS: {m.lcs} · CLIP Alignment: {m.clip}
                </div>
              </button>
            ))}
            <div className="bench-card">
              <div className="bench-label">
                <span>CLI PIPELINE FEATURES</span>
                <Cpu size={14} />
              </div>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--content-secondary)" }}>
                Packaged ingestion, PyMuPDF vector crop rendering, duplicate removal, BLIP-Large captioning, LCS/Levenshtein/CLIP scoring, API rate-limit handling, Google Drive sync, and JSONL streaming.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
