export interface BugifyScenario {
  id: string;
  label: string;
  traceback: string;
  stages: {
    agent: string;
    log: string;
    ms: number;
    status: "pass" | "retry";
  }[];
  retryInfo?: string;
  diffTitle: string;
  diffLines: { type: "ctx" | "del" | "add"; text: string }[];
}

export const BUGIFY_SCENARIOS: BugifyScenario[] = [
  {
    id: "qdrant-dim",
    label: "Qdrant 384d Mismatch",
    traceback: `Traceback (most recent call last):
  File "app/rag/retriever.py", line 42, in search_context
    hits = client.search(collection_name="code_ast", query_vector=vec, limit=5)
qdrant_client.http.exceptions.UnexpectedResponse: Vector dimension error: expected dim: 384, got 768`,
    stages: [
      { agent: "01 AST Analyzer", log: "Parsed app/rag/retriever.py:42 -> detected embedding vec passed to client.search()", ms: 34, status: "pass" },
      { agent: "02 Qdrant 384d RAG", log: "Retrieved 4 schema invariants: all-MiniLM-L6-v2 outputs 384-dim; fallback in-memory index ready", ms: 48, status: "pass" },
      { agent: "03 LLaMA 3.3 Patcher", log: "Synthesized dimension guard + projection/encoder alignment in retriever.py", ms: 195, status: "pass" },
      { agent: "04 OWASP Audit", log: "Checked collection injection & untrusted query_vector serialization -> 0 vulnerabilities", ms: 29, status: "pass" },
      { agent: "05 Big-O Profiler", log: "Vector normalization O(d) with d=384; zero heap bloat -> PASS", ms: 21, status: "pass" },
      { agent: "06 Test Generator", log: "Generated test_retriever_dim_guard() asserting 384-dim + in-memory fallback", ms: 62, status: "pass" },
      { agent: "07 Docker Pytest", log: "docker run --network=none --memory=512m pytest -q -> 3 passed in 0.84s", ms: 840, status: "pass" },
      { agent: "08 Retry Router", log: "Verification green on Attempt 1/3 -> emitting reviewed patch", ms: 12, status: "pass" },
    ],
    diffTitle: "app/rag/retriever.py · Attempt 1/3 Verified",
    diffLines: [
      { type: "ctx", text: "def search_context(query: str, limit: int = 5):" },
      { type: "del", text: "    vec = legacy_encoder.encode(query)  # 768-dim mismatch" },
      { type: "add", text: "    vec = minilm_384_encoder.encode(query)" },
      { type: "add", text: "    if len(vec) != 384:" },
      { type: "add", text: '        raise ValueError(f"Expected 384-dim vector, got {len(vec)}")' },
      { type: "ctx", text: '    return client.search(collection_name="code_ast", query_vector=vec, limit=limit)' },
    ],
  },
  {
    id: "async-timeout",
    label: "FastAPI Timeout (Retry 1→2)",
    traceback: `Traceback (most recent call last):
  File "app/api/routes.py", line 78, in run_agent_step
    res = requests.post(LLM_ENDPOINT, json=payload)
httpx.PoolTimeout: Blocking synchronous HTTP call starved FastAPI event loop (>60s)`,
    retryInfo: "Attempt 1 failed Big-O/event-loop check -> Conditional Router triggered Retry 2/3",
    stages: [
      { agent: "01 AST Analyzer", log: "Detected blocking requests.post() inside async def run_agent_step()", ms: 31, status: "pass" },
      { agent: "02 Qdrant 384d RAG", log: "Matched 3 FastAPI concurrency patterns (shared httpx.AsyncClient + bounded timeout)", ms: 44, status: "pass" },
      { agent: "03 LLaMA 3.3 Patcher", log: "Attempt 1: switched to httpx.post (still sync!) -> Attempt 2: refactored to async client", ms: 228, status: "retry" },
      { agent: "04 OWASP Audit", log: "Verified TLS verify=True and explicit timeout=15.0s -> PASS", ms: 26, status: "pass" },
      { agent: "05 Big-O Profiler", log: "Removed O(N) connection-pool exhaustion; non-blocking await -> PASS", ms: 24, status: "pass" },
      { agent: "06 Test Generator", log: "Generated test_concurrent_agent_requests() with 20 async tasks", ms: 58, status: "pass" },
      { agent: "07 Docker Pytest", log: "docker run --network=none --memory=512m pytest -q -> 4 passed in 0.91s", ms: 910, status: "pass" },
      { agent: "08 Retry Router", log: "Attempt 1 caught sync httpx call -> Routed Retry 2/3 -> ALL CHECKS PASS", ms: 16, status: "pass" },
    ],
    diffTitle: "app/api/routes.py · Attempt 2/3 Verified (Auto-Retried)",
    diffLines: [
      { type: "ctx", text: "async def run_agent_step(payload: dict, client: httpx.AsyncClient):" },
      { type: "del", text: "    res = requests.post(LLM_ENDPOINT, json=payload)" },
      { type: "add", text: "    res = await client.post(LLM_ENDPOINT, json=payload, timeout=15.0)" },
      { type: "add", text: "    res.raise_for_status()" },
      { type: "ctx", text: "    return res.json()" },
    ],
  },
  {
    id: "sqli-route",
    label: "SQLi Vulnerable Route",
    traceback: `OWASP Alert + Traceback:
  File "app/db/queries.py", line 19, in fetch_user_runs
    cursor.execute(f"SELECT * FROM runs WHERE user_id = '{user_id}'")
sqlite3.OperationalError: unrecognized token / SQL injection vector detected`,
    stages: [
      { agent: "01 AST Analyzer", log: "Flagged JoinedStr f-string inside cursor.execute() at queries.py:19", ms: 28, status: "pass" },
      { agent: "02 Qdrant 384d RAG", log: "Fetched parameterized SQLite/PostgreSQL query rules from security corpus", ms: 39, status: "pass" },
      { agent: "03 LLaMA 3.3 Patcher", log: "Replaced interpolated f-string with parameterized placeholder binding", ms: 174, status: "pass" },
      { agent: "04 OWASP Audit", log: "OWASP A03 Injection check: parameterized tuple verified -> SECURE", ms: 33, status: "pass" },
      { agent: "05 Big-O Profiler", log: "Query plan preserves indexed user_id lookup O(log N) -> PASS", ms: 19, status: "pass" },
      { agent: "06 Test Generator", log: "Generated test_sqli_payload_blocked() testing \"' OR '1'='1\"", ms: 54, status: "pass" },
      { agent: "07 Docker Pytest", log: "docker run --network=none --memory=512m pytest -q -> 5 passed in 0.72s", ms: 720, status: "pass" },
      { agent: "08 Retry Router", log: "Security + pytest green on Attempt 1/3 -> patch approved", ms: 11, status: "pass" },
    ],
    diffTitle: "app/db/queries.py · Attempt 1/3 Verified",
    diffLines: [
      { type: "ctx", text: "def fetch_user_runs(cursor, user_id: str):" },
      { type: "del", text: "    cursor.execute(f\"SELECT * FROM runs WHERE user_id = '{user_id}'\")" },
      { type: "add", text: '    cursor.execute("SELECT * FROM runs WHERE user_id = ?", (user_id,))' },
      { type: "ctx", text: "    return cursor.fetchall()" },
    ],
  },
];

export const ATLAS_GRAPH = {
  nodes: [
    { id: "query", label: "User Query", kind: "ingress", x: 60, y: 120, desc: "Technical engineering query enters FastAPI backend." },
    { id: "cache", label: "Semantic Cache", kind: "cache", x: 210, y: 55, desc: "Checks cosine similarity against previously verified responses." },
    { id: "graphrag", label: "GraphRAG", kind: "retrieval", x: 210, y: 185, desc: "Multi-hop entity & dependency graph traversal." },
    { id: "mcp", label: "MCP Tools", kind: "tool", x: 375, y: 185, desc: "Model Context Protocol scientific & symbolic computation tools." },
    { id: "langgraph", label: "Self-Correction", kind: "agent", x: 375, y: 55, desc: "LangGraph reflection loop verifies grounding & regenerates weak hops." },
    { id: "eval", label: "2,500-Q Eval", kind: "eval", x: 525, y: 120, desc: "Continuously benchmarked on 2,500 AI-generated technical Qs." },
  ],
  edges: [
    ["query", "cache"],
    ["query", "graphrag"],
    ["cache", "langgraph"],
    ["graphrag", "mcp"],
    ["mcp", "langgraph"],
    ["langgraph", "eval"],
  ] as [string, string][],
  sampleTraces: [
    {
      id: "cache-hit",
      query: "Compare LoRA vs QLoRA memory footprint for 7B SFT",
      cacheHit: true,
      latencyMs: 14,
      hops: ["query", "cache", "eval"],
      answer: "Semantic cache hit (cos=0.96): QLoRA quantizes base weights to 4-bit NF4 + double quantization, cutting VRAM ~65% vs 16-bit LoRA while preserving SFT convergence.",
    },
    {
      id: "graph-mcp",
      query: "Compute thermal stress factor and verify leakage bounds",
      cacheHit: false,
      latencyMs: 410,
      hops: ["query", "graphrag", "mcp", "langgraph", "eval"],
      answer: "GraphRAG expanded 3 entity nodes -> MCP scientific compute tool evaluated matrix bounds -> LangGraph self-correction confirmed dimensional consistency.",
    },
  ],
};

export const HASH_SERIES = {
  // 12 representative rolling windows across the 2,928 evaluation hours
  windows: [
    { label: "00h", baselineMae: 81.2, modelMae: 44.8, baselineRmse: 136.4, modelRmse: 66.2 },
    { label: "260h", baselineMae: 86.5, modelMae: 47.9, baselineRmse: 142.1, modelRmse: 69.5 },
    { label: "520h", baselineMae: 79.4, modelMae: 43.6, baselineRmse: 133.8, modelRmse: 64.9 },
    { label: "780h", baselineMae: 88.1, modelMae: 48.2, baselineRmse: 146.2, modelRmse: 71.3 },
    { label: "1040h", baselineMae: 84.0, modelMae: 45.7, baselineRmse: 140.5, modelRmse: 67.8 },
    { label: "1300h", baselineMae: 82.9, modelMae: 45.1, baselineRmse: 137.9, modelRmse: 66.4 },
    { label: "1560h", baselineMae: 89.3, modelMae: 49.4, baselineRmse: 148.0, modelRmse: 72.1 },
    { label: "1820h", baselineMae: 80.7, modelMae: 44.2, baselineRmse: 134.9, modelRmse: 65.7 },
    { label: "2080h", baselineMae: 85.4, modelMae: 46.8, baselineRmse: 141.7, modelRmse: 68.9 },
    { label: "2340h", baselineMae: 83.1, modelMae: 45.9, baselineRmse: 138.6, modelRmse: 67.2 },
    { label: "2600h", baselineMae: 82.6, modelMae: 46.1, baselineRmse: 139.0, modelRmse: 67.5 },
    { label: "2928h", baselineMae: 80.6, modelMae: 44.9, baselineRmse: 136.6, modelRmse: 67.9 },
  ],
  cliStages: [
    { name: "01 Ingest & Schema", out: "$ hash-cli validate --dataset bike_demand.parquet\n[OK] 2,928 eval hours verified · zero NaN timestamps · schema v2.1 valid" },
    { name: "02 Cyclical Encodings", out: "$ hash-cli features --leakage-safe\n[OK] sin/cos hour-of-day & day-of-week encoded · causal lag assertions passed (0 future leaks)" },
    { name: "03 Model Comparison", out: "$ hash-cli train --model hist_gb --baseline persistence_24h\n[OK] Persistence24h MAE=83.65 RMSE=139.64 | HistGBR MAE=46.22 (-44.74%) RMSE=67.95 (-51.34%)" },
    { name: "04 Backtesting", out: "$ hash-cli backtest --horizon 2928h --rolling\n[OK] Consistent improvement across all 12 rolling windows · 49/49 pytest assertions passed" },
    { name: "05 Scenario Testing", out: "$ hash-cli scenario --peak-commute --weather-shift\n[OK] Scenario report exported · Letter of Recommendation earned from Hash" },
  ],
};

export const FLYRANK_DATA = {
  metrics: [
    { label: "Precision@50", value: "0.740", note: "3.08x over heuristic baseline", pct: 74 },
    { label: "ROC AUC", value: "0.750", note: "Unseen client-domain holdout", pct: 75 },
    { label: "Average Precision", value: "0.618", note: "Strict domain-leakage split", pct: 61.8 },
  ],
  cliStages: [
    { name: "01 Client Holdout Split", out: "$ flyrank-cli split --group-by client_domain --pages 30000\n[OK] 30,000 web pages partitioned with zero client overlap between train & holdout" },
    { name: "02 Feature Engineering", out: "$ flyrank-cli features --freshness-signals\n[OK] Extracted decay, SERP drift & content-age signals across 30,000 pages" },
    { name: "03 Random Forest Train", out: "$ flyrank-cli train --algo random_forest\n[OK] Calibrated Random Forest trained on domain-isolated folds" },
    { name: "04 Unseen Domain Eval", out: "$ flyrank-cli evaluate --top-k 50\n[OK] Precision@50: 0.740 (3.08x baseline) | ROC AUC: 0.750 | AP: 0.618" },
    { name: "05 Refresh Queue Export", out: "$ flyrank-cli report --export queue.csv\n[OK] Produced prioritized refresh queue of 3,602 high-confidence pages" },
  ],
};

export const IITGN_VISION_SAMPLES = [
  {
    id: "fig-transformer",
    paper: "arXiv:2403.xxxxx · Multimodal Architecture Crop",
    extraction: "PyMuPDF rendered vector-graphic region (300 DPI) + perceptual hash deduplicated",
    blipCaption: "BLIP-Large: A schematic diagram illustrating encoder blocks, multi-head attention layers, and residual projection paths.",
    models: [
      { name: "EasyOCR", charF1: 60.32, wordF1: 48.9, lcs: "0.64", clip: "0.82", highlight: "Best Char F1" },
      { name: "Tesseract", charF1: 56.1, wordF1: 50.72, lcs: "0.59", clip: "0.79", highlight: "Best Word F1" },
      { name: "VLM-Baseline A", charF1: 53.4, wordF1: 46.8, lcs: "0.57", clip: "0.85", highlight: "Strong Semantic" },
      { name: "OCR-Engine B", charF1: 49.8, wordF1: 44.1, lcs: "0.52", clip: "0.74", highlight: "Fastest" },
      { name: "VLM-Baseline C", charF1: 55.2, wordF1: 47.5, lcs: "0.58", clip: "0.83", highlight: "Balanced" },
    ],
  },
];
