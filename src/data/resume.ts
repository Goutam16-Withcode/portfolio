export type RoleLens = "all" | "ml-systems" | "genai" | "research";

export interface ExperienceItem {
  id: string;
  company: string;
  monogram: string;
  role: string;
  date: string;
  mode: "Remote" | "Onsite";
  supervisor?: string;
  badge?: string;
  lenses: RoleLens[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  bullets: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: "Featured" | "Research & CLI System";
  lenses: RoleLens[];
  metrics: { label: string; value: string }[];
  stack: string[];
  summary: string;
  architecture: { step: string; detail: string }[];
  engineeringDecisions: string[];
  failureModes: { risk: string; mitigation: string }[];
  githubUrl: string;
  labTab?: "bugify" | "atlas" | "benchmarks" | "vision";
}

export const PROFILE = {
  name: "Goutam Sharma",
  shortName: "Goutam",
  monogram: "GS",
  title: "Data Scientist | Machine Learning & Generative AI",
  location: "Indore, India",
  email: "goutam.sharrma@gmail.com",
  phone: "+91-9244983885",
  education: {
    institution: "Institute of Engineering & Science IPS Academy",
    location: "Indore, India",
    degree: "B.Tech in Computer Science and Engineering",
    cgpa: "9.0/10",
    period: "Aug 2023 – Jun 2027",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
    ],
  },
  socials: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Goutam16-Withcode",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/goutam-sharma-3179262a4/",
    kaggle: process.env.NEXT_PUBLIC_KAGGLE_URL || "https://www.kaggle.com/goutamsharma12",
    leetcode: process.env.NEXT_PUBLIC_LEETCODE_URL || "https://leetcode.com/u/goutam___/",
    codeforces: process.env.NEXT_PUBLIC_CODEFORCES_URL || "https://codeforces.com/profile/Goutam_Sharma78",
    codechef: process.env.NEXT_PUBLIC_CODECHEF_URL || "https://www.codechef.com",
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "iit-indore",
    company: "Indian Institute of Technology Indore (IIT Indore)",
    monogram: "II",
    role: "AI/ML Researcher · Multimodal Sarcasm Detection",
    date: "Current",
    mode: "Onsite",
    badge: "Active Research",
    lenses: ["all", "research", "genai", "ml-systems"],
    highlights: ["Multimodal AI", "Sarcasm Detection", "Vision + Text Fusion"],
    metrics: [
      { label: "Domain", value: "Multimodal NLP + Vision" },
      { label: "Task", value: "Sarcasm Detection" },
      { label: "Institution", value: "IIT Indore" },
    ],
    bullets: [
      "Working as an AI/ML Researcher at IIT Indore on Multimodal Sarcasm Detection, modeling cross-modal cues across text and visual context.",
      "Designing multimodal representation and fusion pipelines to capture incongruity between literal captions and visual signals.",
    ],
  },
  {
    id: "hash",
    company: "Hash",
    monogram: "HA",
    role: "AI/Data Fellow",
    date: "Aug 2026 – Oct 2026",
    mode: "Remote",
    badge: "Letter of Recommendation",
    lenses: ["all", "ml-systems"],
    highlights: ["-44.74% MAE", "-51.34% RMSE", "49 passing tests"],
    metrics: [
      { label: "Validation MAE", value: "46.22 (from 83.65)" },
      { label: "Validation RMSE", value: "67.95 (from 139.64)" },
      { label: "Eval Horizon", value: "2,928 hours" },
      { label: "Test Suite", value: "49 passing tests" },
    ],
    bullets: [
      "Designed a bike-demand forecasting system using leakage-safe cyclical encodings and HistGradientBoostingRegressor.",
      "Reduced validation MAE by 44.74% (83.65 to 46.22) and RMSE by 51.34% (139.64 to 67.95) against a 24-hour persistence baseline across 2,928 evaluation hours.",
      "Built a reusable 5-stage CLI pipeline for model training, comparison, backtesting, and scenario testing, with temporal-leakage checks and schema validation, backed by 49 passing tests and earned a Letter of Recommendation from Hash for ownership and delivery during the fellowship.",
    ],
  },
  {
    id: "flyrank",
    company: "FlyRank AI",
    monogram: "FR",
    role: "Machine Learning Intern",
    date: "Jul 2026 – Aug 2026",
    mode: "Remote",
    lenses: ["all", "ml-systems"],
    highlights: ["30,000 pages", "0.740 P@50 (3.08x)", "0.750 ROC AUC"],
    metrics: [
      { label: "Dataset Scale", value: "30,000 web pages" },
      { label: "Precision@50", value: "0.740 (3.08x baseline)" },
      { label: "ROC AUC / AP", value: "0.750 / 0.618" },
      { label: "Refresh Queue", value: "3,602 pages" },
    ],
    bullets: [
      "Built a Random Forest model on 30,000 web pages to flag content needing refresh, using client-based holdout splits to prevent domain leakage.",
      "Achieved 0.740 Precision@50 (3.08x over heuristic baseline), 0.750 ROC AUC, and 0.618 AP on unseen client domains.",
      "Built a 5-stage CLI pipeline (features, training, evaluation, reporting) producing a refresh queue of 3,602 high-confidence pages.",
    ],
  },
  {
    id: "iitgn",
    company: "Indian Institute of Technology Gandhinagar",
    monogram: "IG",
    role: "SRIP Intern",
    supervisor: "Prof. Mayank Singh",
    date: "May 2026 – Jun 2026",
    mode: "Onsite",
    badge: "SRIP Research",
    lenses: ["all", "research", "genai"],
    highlights: ["5 OCR & VLMs", "60.32% char F1", "BLIP-Large"],
    metrics: [
      { label: "EasyOCR Char F1", value: "60.32%" },
      { label: "Tesseract Word F1", value: "50.72%" },
      { label: "Models Evaluated", value: "5 OCR & VLM systems" },
      { label: "Output Format", value: "JSONL + GDrive sync" },
    ],
    bullets: [
      "Developed a pipeline that extracts figures from arXiv papers using PyMuPDF, renders vector-graphic regions as images, removes duplicates, and generates captions with BLIP-Large.",
      "Compared 5 OCR and vision-language models on scientific diagrams, reaching 60.32% character F1 (EasyOCR) and 50.72% word F1 (Tesseract); scored outputs with LCS, Levenshtein distance, and CLIP.",
      "Packaged the work as a command-line tool covering ingestion, extraction, captioning, and evaluation, with API rate-limit handling, Google Drive sync, and results streamed to JSONL.",
    ],
  },
  {
    id: "iiitv",
    company: "Indian Institute of Information Technology Vadodara",
    monogram: "IV",
    role: "Research Intern",
    supervisor: "Prof. Deepika Gupta",
    date: "May 2025 – Jul 2025",
    mode: "Onsite",
    badge: "Research Survey",
    lenses: ["all", "research"],
    highlights: ["6 Indian scripts", "25+ datasets/models", "99%+ benchmarks"],
    metrics: [
      { label: "Scripts Surveyed", value: "6 Indian scripts" },
      { label: "Literature Scope", value: "25+ datasets & models" },
      { label: "Peak Benchmarks", value: "99%+ accuracy" },
      { label: "Focus", value: "Edge & few-shot" },
    ],
    bullets: [
      "Surveyed deep learning methods for handwritten digit recognition across 6 Indian scripts (Devanagari, Urdu, Bangla, Telugu, Gujarati, Gurmukhi), comparing 25+ datasets and models from CNNs to Transformers.",
      "Synthesized reported benchmarks (up to 99%+ accuracy) and identified data scarcity as the key bottleneck, with augmentation and transfer learning as main remedies.",
      "Assessed deployment constraints (latency, model size, edge devices) and proposed directions such as synthetic data generation and few-shot learning.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "atlas",
    title: "Atlas",
    tagline: "Self-Correcting GraphRAG & MCP Technical AI Agent",
    category: "Featured",
    lenses: ["all", "genai"],
    metrics: [
      { label: "Eval Dataset", value: "2,500 AI-generated Qs" },
      { label: "Tooling", value: "MCP + GraphRAG" },
      { label: "Backend", value: "FastAPI + Semantic Cache" },
    ],
    stack: ["LangGraph", "GraphRAG", "MCP", "FastAPI", "Semantic Cache"],
    summary:
      "Built an AI agent using LangGraph with self-correction loops, GraphRAG, and Model Context Protocol (MCP) tools to answer technical questions, analyze engineering problems, and support scientific computations through a FastAPI backend.",
    architecture: [
      {
        step: "01 · Semantic Cache Lookup",
        detail:
          "Checks normalized embedding similarity in the FastAPI layer before invoking the reasoning graph, eliminating redundant LLM passes on recurring technical queries.",
      },
      {
        step: "02 · GraphRAG + MCP Retrieval",
        detail:
          "Traverses entity-relation subgraphs alongside Model Context Protocol (MCP) computational tools for grounded engineering & scientific reasoning.",
      },
      {
        step: "03 · LangGraph Self-Correction & 2,500-Q Eval",
        detail:
          "Critiques candidate answers against retrieved context, loops on low-faithfulness scores, and benchmarks reasoning quality across an AI-generated 2,500-question evaluation suite.",
      },
    ],
    engineeringDecisions: [
      "Paired GraphRAG entity traversal with MCP tool execution so symbolic math and multi-hop architectural reasoning do not rely purely on parametric LLM memory.",
      "Added semantic caching at the FastAPI ingress to cut token cost and tail latency on repeated technical queries.",
      "Generated a 2,500-question synthetic evaluation suite to systematically stress-test reasoning depth and answer faithfulness.",
    ],
    failureModes: [
      {
        risk: "Shallow single-hop vector retrieval missing transitive dependencies",
        mitigation: "GraphRAG multi-hop entity expansion with bounded traversal depth.",
      },
      {
        risk: "Hallucinated scientific calculations or unsupported claims",
        mitigation: "Dedicated MCP computation tools + LangGraph self-correction critique loop.",
      },
    ],
    githubUrl: "https://github.com/Goutam16-Withcode/Atlas",
    labTab: "atlas",
  },
  {
    slug: "bugify",
    title: "Bugify",
    tagline: "8-Agent Autonomous Traceback Debugging & Verification System",
    category: "Featured",
    lenses: ["all", "genai", "ml-systems"],
    metrics: [
      { label: "Orchestration", value: "8 Agents · max 3 retries" },
      { label: "Vector Store", value: "Qdrant 384-dim RAG" },
      { label: "Sandbox", value: "Docker 512MB / 60s" },
    ],
    stack: ["LangGraph", "FastAPI", "Qdrant", "Groq LLaMA 3.3", "Docker", "pytest"],
    summary:
      "Built an 8-agent debugging system on LangGraph and FastAPI that takes a traceback and produces a reviewed patch using AST analysis, Qdrant RAG (384-dim embeddings) and Groq LLaMA 3.3, with added agents for OWASP security audits, Big-O profiling and test generation, and a conditional router with up to 3 retries.",
    architecture: [
      {
        step: "01 · AST Analysis & Qdrant 384-dim RAG",
        detail:
          "Parses the failing traceback and Python AST, then retrieves relevant repository context using 384-dimensional embeddings in Qdrant (with in-memory search fallback).",
      },
      {
        step: "02 · Groq LLaMA 3.3 Patch + OWASP & Big-O Review",
        detail:
          "Synthesizes a candidate patch, runs automated OWASP security auditing and Big-O complexity profiling, and generates regression pytest cases.",
      },
      {
        step: "03 · Ephemeral Docker Pytest & Retry Router",
        detail:
          "Executes pytest inside an ephemeral, network-isolated Docker container (512 MB cap, 60s timeout) with subprocess fallback; failed checks route back through up to 3 conditional retries.",
      },
    ],
    engineeringDecisions: [
      "Enforced network isolation, 512 MB memory caps, and 60-second execution timeouts inside ephemeral Docker containers so LLM-generated patches can never compromise the host.",
      "Built graceful degradation paths (Docker → isolated subprocess, Qdrant → in-memory vector search) so the pipeline stays operational in constrained environments.",
      "Separated patch synthesis from OWASP security auditing, Big-O complexity review, and pytest generation rather than overloading a single monolithic prompt.",
    ],
    failureModes: [
      {
        risk: "Patch fixes the crash but introduces SQLi/XSS or O(n²) regression",
        mitigation: "Dedicated OWASP Audit and Big-O Profiler agents gate patch acceptance.",
      },
      {
        risk: "Infinite retry loops on unfixable tracebacks or missing Docker daemon",
        mitigation: "Conditional router hard-capped at 3 retries + subprocess & in-memory fallbacks.",
      },
    ],
    githubUrl: "https://github.com/Goutam16-Withcode/Bugify",
    labTab: "bugify",
  },
  {
    slug: "anvesh",
    title: "ANVESH (अन्वेष)",
    tagline: "AI-Powered Global Career Discovery & Multi-Stage Recommendation Platform",
    category: "Featured",
    lenses: ["all", "ml-systems", "genai"],
    metrics: [
      { label: "Skill Ontology", value: "15,400+ canonical nodes" },
      { label: "ML Ranker", value: "LightGBM LambdaMART + TreeSHAP" },
      { label: "Vector + Dedup", value: "Qdrant 384d + MinHash LSH" },
    ],
    stack: ["FastAPI", "Next.js", "Qdrant", "LightGBM", "PostgreSQL"],
    summary:
      "Engineered an AI career discovery and recommendation platform replacing brittle keyword search with a 15,400+ canonical skill ontology, 384-dimensional Qdrant HNSW semantic retrieval, MinHash LSH deduplication (Jaccard > 0.88), deterministic LightGBM LambdaMART + TreeSHAP ranking, and a real-time What-If skill simulation engine.",
    architecture: [
      {
        step: "01 · Skill Ontology & MinHash LSH Ingestion",
        detail:
          "Normalizes arbitrary resume and job skill variants onto a 15,400+ canonical skill graph while deduplicating scraped listings via MinHash LSH (Jaccard > 0.88) and exponential freshness decay.",
      },
      {
        step: "02 · 384-Dim Qdrant Retrieval + LightGBM LambdaMART",
        detail:
          "Combines dense 384-dim HNSW vector retrieval in Qdrant with PostgreSQL 16 storage and deterministic LightGBM LambdaMART ranking optimized for NDCG@10.",
      },
      {
        step: "03 · TreeSHAP Explainability & What-If Engine",
        detail:
          "Pairs every job match with TreeSHAP feature attributions and a counterfactual What-If simulator showing exact opportunities unlocked by learning new skills.",
      },
    ],
    engineeringDecisions: [
      "Used deterministic LightGBM LambdaMART + TreeSHAP instead of uncalibrated LLM scoring so every ranking decision is reproducible and explainable.",
      "Built a 15,400+ canonical skill ontology so equivalent terms like K8s and Kubernetes Orchestration resolve to the same graph node.",
    ],
    failureModes: [
      {
        risk: "Duplicate scraped postings and stale listings crowding top-K results",
        mitigation: "MinHash LSH deduplication (Jaccard > 0.88) paired with exponential freshness decay.",
      },
    ],
    githubUrl: "https://github.com/Goutam16-Withcode/Anvesh.github.io",
  },
  {
    slug: "chitrabodh",
    title: "ChitraBodh",
    tagline: "IIT Gandhinagar arXiv Figure Extraction, BLIP-Large Captioning & OCR/VLM CLI",
    category: "Featured",
    lenses: ["all", "research", "genai"],
    metrics: [
      { label: "EasyOCR Char F1", value: "60.32%" },
      { label: "Tesseract Word F1", value: "50.72%" },
      { label: "Models Compared", value: "5 OCR & VLMs" },
    ],
    stack: ["PyMuPDF", "BLIP-Large", "EasyOCR", "Tesseract", "CLIP"],
    summary:
      "Built at IIT Gandhinagar (under Prof. Mayank Singh) to extract figures from arXiv papers using PyMuPDF, render vector-graphic regions as images, remove duplicates, generate captions with BLIP-Large, and benchmark 5 OCR and vision-language models using LCS, Levenshtein distance, and CLIP.",
    architecture: [
      {
        step: "01 · PyMuPDF Ingestion & Vector Rendering",
        detail:
          "Parses arXiv PDFs, extracts embedded figures, and rasterizes multi-part vector-graphic regions with perceptual deduplication.",
      },
      {
        step: "02 · BLIP-Large Captioning & 5-Model OCR Benchmark",
        detail:
          "Generates dense captions via BLIP-Large and runs 5 OCR/vision-language systems, scoring outputs with LCS, Levenshtein distance, and CLIP.",
      },
      {
        step: "03 · Rate-Limited JSONL & Google Drive Sync",
        detail:
          "Streams structured results to JSONL with API rate-limit backoff and automated Google Drive synchronization.",
      },
    ],
    engineeringDecisions: [
      "Rendered vector-graphic regions directly from PDF drawing commands via PyMuPDF rather than relying solely on embedded raster images.",
      "Combined lexical metrics (LCS, Levenshtein, Char/Word F1) with semantic CLIP scoring to capture both exact symbol fidelity and caption alignment.",
    ],
    failureModes: [
      {
        risk: "Duplicate figure panels or API throttling on large arXiv batches",
        mitigation: "Image deduplication stage + built-in rate-limit handler and resumable JSONL streaming.",
      },
    ],
    githubUrl: "https://github.com/Goutam16-Withcode/ChitraBodh",
    labTab: "vision",
  },
  {
    slug: "bike-demand-cli",
    title: "Bike-Demand Forecasting CLI",
    tagline: "Leakage-Safe 5-Stage Time-Series Pipeline (Hash Fellowship)",
    category: "Research & CLI System",
    lenses: ["all", "ml-systems"],
    metrics: [
      { label: "MAE Reduction", value: "-44.74% (83.65 → 46.22)" },
      { label: "RMSE Reduction", value: "-51.34% (139.64 → 67.95)" },
      { label: "Verification", value: "49 passing tests" },
    ],
    stack: ["Scikit-learn", "Python", "HistGradientBoosting", "CLI", "Pytest"],
    summary:
      "Designed a leakage-safe bike-demand forecasting system and reusable 5-stage CLI pipeline (training, comparison, backtesting, scenario testing) with temporal-leakage checks and schema validation across 2,928 evaluation hours.",
    architecture: [
      {
        step: "01 · Schema Validation & Leakage Guard",
        detail:
          "Validates input columns, enforces strict chronological ordering, and blocks future-target leakage prior to cyclical feature encoding.",
      },
      {
        step: "02 · HistGradientBoosting & Baseline Comparison",
        detail:
          "Trains HistGradientBoostingRegressor with cyclical time encodings and benchmarks directly against the 24-hour persistence baseline.",
      },
      {
        step: "03 · Rolling Backtesting & Scenario CLI",
        detail:
          "Evaluates across 2,928 hours and exposes 5 CLI stages verified by 49 automated unit and integration tests.",
      },
    ],
    engineeringDecisions: [
      "Used cyclical sin/cos encodings with strictly causal lag features instead of naive global normalization to eliminate temporal data leakage.",
      "Automated schema validation and temporal-leakage assertions inside a 49-test pytest suite.",
    ],
    failureModes: [
      {
        risk: "Silent future-window leakage inflating validation metrics",
        mitigation: "Explicit temporal-leakage guard checks and rolling backtest splits across 2,928 hours.",
      },
    ],
    githubUrl: PROFILE.socials.github,
    labTab: "benchmarks",
  },
];

export const SKILLS_CATEGORIES = [
  {
    category: "Programming Languages",
    skills: ["Python", "C++", "SQL"],
  },
  {
    category: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision (CV)",
      "Natural Language Processing (NLP)",
      "Large Language Models (LLMs)",
      "AI Agents",
      "Retrieval-Augmented Generation (RAG)",
      "LLM Evaluation",
      "RAG Evaluation",
    ],
  },
  {
    category: "LLM Fine-Tuning",
    skills: ["Hugging Face PEFT", "LoRA", "QLoRA", "TRL", "Supervised Fine-Tuning (SFT)"],
  },
  {
    category: "Backend & AI Infrastructure",
    skills: ["FastAPI", "REST APIs", "Qdrant", "FAISS", "PostgreSQL", "MySQL"],
  },
  {
    category: "MLOps & Deployment",
    skills: ["Docker", "CI/CD", "MLflow", "Model Serving", "Logging", "Metrics", "Monitoring", "AWS"],
  },
  {
    category: "Frameworks",
    skills: ["PyTorch", "TensorFlow", "Hugging Face Transformers", "LangChain", "LangGraph", "Scikit-learn"],
  },
];

export const ACHIEVEMENTS = [
  {
    id: "utokyo",
    org: "University of Tokyo",
    title: "GCI World 2026 — Matsuo Laboratory",
    detail: "Selected for GCI World 2026, an AI/data science program hosted by the Matsuo Laboratory (University of Tokyo).",
    tag: "Global Selection",
    lenses: ["all", "research", "ml-systems"] as RoleLens[],
  },
  {
    id: "cohere",
    org: "Cohere Labs",
    title: "ML Summer School 2026",
    detail: "Selected for the Cohere Labs Machine Learning Summer School 2026 from applicants worldwide.",
    tag: "Worldwide Selection",
    lenses: ["all", "research", "genai"] as RoleLens[],
  },
  {
    id: "stanford",
    org: "Stanford University",
    title: "Probability for AI",
    detail: "Selected from 20,000+ student applicants worldwide for Stanford University's Probability for AI course.",
    tag: "20,000+ Applicants",
    lenses: ["all", "research", "ml-systems"] as RoleLens[],
  },
  {
    id: "hash-lor",
    org: "Hash Fellowship",
    title: "Letter of Recommendation",
    detail: "Earned a formal Letter of Recommendation from Hash for ownership and delivery of the 5-stage forecasting CLI & 49-test suite.",
    tag: "Fellowship Honor",
    lenses: ["all", "ml-systems"] as RoleLens[],
  },
  {
    id: "kaggle",
    org: "Kaggle",
    title: "28 Badges & 100-Day Streak",
    detail: "Earned 28 badges across competitions, datasets, notebooks, and community alongside a continuous 100-day Kaggle streak.",
    tag: "100-Day Streak",
    lenses: ["all", "ml-systems", "research"] as RoleLens[],
  },
  {
    id: "cp",
    org: "Competitive Programming",
    title: "CF Expert 1670 · CC 3★ 1923 · LC 1744",
    detail: "Codeforces Expert (1670), CodeChef 3-Star (1923), and LeetCode Rating 1744 with 300+ algorithmic problems solved.",
    tag: "Algorithms & DS",
    lenses: ["all", "ml-systems", "genai"] as RoleLens[],
  },
];

export const CP_BASELINE = {
  leetcode: { rating: 1744, solved: "300+", rankLabel: "Top Tier" },
  codeforces: { rating: 1670, rank: "Expert" },
  codechef: { rating: 1923, stars: "3-Star" },
  kaggle: { badges: 28, streakDays: 100 },
};
