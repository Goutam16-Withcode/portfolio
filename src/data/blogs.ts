export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  summary: string;
  sections: { heading: string; body: string[]; code?: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "preventing-temporal-and-domain-leakage",
    title: "Preventing Temporal & Client-Domain Leakage in ML Pipelines",
    date: "Oct 2026",
    readTime: "4 min read",
    tag: "ML Systems",
    summary:
      "Lessons from cutting bike-demand MAE by 44.74% at Hash and hitting 0.740 Precision@50 across 30,000 web pages at FlyRank AI without lying to your validation score.",
    sections: [
      {
        heading: "Why Random Splits Lie in Production ML",
        body: [
          "Standard K-fold cross-validation breaks down in two everyday settings: time-series demand forecasting and multi-tenant B2B datasets. At Hash, random shuffling leaks future demand spikes backward into lag features; at FlyRank AI, random page splits leak a client's template and domain signals across train and test.",
          "Both failure modes produce artificially rosy offline metrics that collapse the moment the pipeline runs on unseen hours or unseen client domains.",
        ],
      },
      {
        heading: "Two Guardrails That Hold Up",
        body: [
          "1. Leakage-safe cyclical encodings & causal lags (Hash): Encode hour-of-day and day-of-week cyclically, enforce strict timestamp ordering, and automate temporal-leakage assertions inside a 49-test pytest suite before HistGradientBoostingRegressor even fits. Across 2,928 evaluation hours, MAE dropped 44.74% (83.65 to 46.22) and RMSE dropped 51.34% (139.64 to 67.95).",
          "2. Client-based holdout splits (FlyRank AI): Group all 30,000 web pages strictly by client domain during splitting. On completely unseen client domains, the Random Forest classifier reached 0.740 Precision@50 (3.08x heuristic baseline), 0.750 ROC AUC, and 0.618 AP, surfacing a clean 3,602-page refresh queue.",
        ],
        code: `# Temporal & domain isolation checks inside CLI stage 01
assert train_df["timestamp"].max() < val_df["timestamp"].min()
assert set(train_df["client_domain"]).isdisjoint(set(val_df["client_domain"]))`,
      },
    ],
  },
  {
    slug: "sandboxing-llm-patches-in-ephemeral-docker",
    title: "Sandboxing LLM Patches in Ephemeral 512 MB Docker Containers",
    date: "Sep 2026",
    readTime: "5 min read",
    tag: "GenAI & Agents",
    summary:
      "How Bugify orchestrates 8 LangGraph agents—from AST analysis and 384-dim Qdrant RAG to OWASP audits, Big-O profiling, and isolated Docker pytest verification.",
    sections: [
      {
        heading: "Never Trust a Single-Shot LLM Diff",
        body: [
          "An LLM can make a stack trace disappear while silently introducing SQL injection, an O(n²) loop, or a broken edge case. Bugify splits responsibility across 8 focused agents orchestrated on LangGraph and FastAPI.",
          "First, AST analysis pinpoints the failing syntactic construct while Qdrant RAG (384-dim embeddings) pulls relevant repository context. Next, Groq LLaMA 3.3 proposes a candidate patch that must survive OWASP security auditing, Big-O profiling, and generated pytest cases.",
        ],
      },
      {
        heading: "Ephemeral Verification & Graceful Fallbacks",
        body: [
          "Every candidate patch is executed inside an ephemeral, network-isolated Docker container capped at 512 MB RAM and a 60-second timeout. If pytest fails, a conditional router loops back with diagnostic feedback for up to 3 retries.",
          "When running in restricted environments without a Docker daemon or Qdrant server, Bugify degrades cleanly from Docker to an isolated subprocess and from Qdrant to in-memory vector search.",
        ],
        code: `docker run --rm --network=none --memory=512m --cpus=1.0 \\
  -v "$PATCH_DIR:/workspace:ro" bugify-runner pytest -q`,
      },
    ],
  },
  {
    slug: "benchmarking-ocr-and-vlms-on-arxiv-diagrams",
    title: "Benchmarking 5 OCR & Vision-Language Models on Scientific Diagrams",
    date: "Jun 2026",
    readTime: "4 min read",
    tag: "Research · IIT-Gn",
    summary:
      "Engineering takeaways from extracting vector figures with PyMuPDF, captioning with BLIP-Large, and scoring EasyOCR vs. Tesseract with LCS, Levenshtein, and CLIP.",
    sections: [
      {
        heading: "Vector Graphics Are Where Standard PDF Extractors Fail",
        body: [
          "Many arXiv diagrams aren't embedded PNGs—they are layered PDF drawing paths and text spans. Using PyMuPDF to detect and rasterize vector-graphic bounding regions preserves crisp equations, arrows, and axis labels before deduplication.",
        ],
      },
      {
        heading: "Why Multiple Evaluation Metrics Matter",
        body: [
          "Across 5 evaluated OCR and vision-language models at IIT Gandhinagar (under Prof. Mayank Singh), EasyOCR led character-level fidelity at 60.32% character F1 while Tesseract led whole-token recall at 50.72% word F1. Pairing lexical metrics (LCS, Levenshtein distance) with CLIP semantic similarity alongside BLIP-Large captions gave a far clearer picture than any single metric.",
        ],
      },
    ],
  },
];
