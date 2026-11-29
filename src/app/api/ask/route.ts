import { NextRequest, NextResponse } from "next/server";
import { buildGoutamSystemPrompt, KNOWLEDGE_DOCS } from "@/data/knowledge";

interface CacheEntry {
  tokens: Set<string>;
  answer: string;
  citations: { id: string; title: string; href: string; category: string }[];
  similarity: number;
  provider: string;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const semanticCache: CacheEntry[] = [];

function tokenize(text: string): Set<string> {
  const stop = new Set([
    "what",
    "when",
    "where",
    "which",
    "about",
    "does",
    "did",
    "with",
    "from",
    "that",
    "this",
    "have",
    "your",
    "goutam",
    "explain",
    "tell",
    "please",
    "could",
    "would",
  ]);
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9+.#-]+/)
      .filter((t) => t.length > 2 && !stop.has(t))
  );
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

function retrieveTopDocs(question: string) {
  const qTokens = tokenize(question);
  const scored = KNOWLEDGE_DOCS.map((doc) => {
    const docTokens = new Set([...tokenize(doc.title), ...tokenize(doc.text), ...doc.keywords]);
    let hits = 0;
    for (const qt of qTokens) {
      if (docTokens.has(qt)) hits += 2;
      else {
        for (const dt of docTokens) {
          if (dt.includes(qt) || qt.includes(dt)) {
            hits += 1;
            break;
          }
        }
      }
    }
    const score = hits / Math.max(1, Math.sqrt(Math.max(1, qTokens.size) * 4));
    return { doc, score };
  }).sort((a, b) => b.score - a.score);

  const top = scored.filter((s) => s.score > 0).slice(0, 3);
  const chosen = top.length > 0 ? top : scored.slice(0, 2);
  const similarity = Math.min(0.99, Math.max(0.45, Number((chosen[0].score / 2.2).toFixed(2))));

  return { chosen, qTokens, similarity };
}

export async function POST(req: NextRequest) {
  const start = performance.now();
  const body = (await req.json().catch(() => ({}))) as {
    question?: string;
    history?: ChatTurn[];
  };

  const question = (body.question || "").trim();
  const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

  if (!question) {
    return NextResponse.json({ error: "Question is required." }, { status: 400 });
  }

  const { chosen, qTokens, similarity } = retrieveTopDocs(question);
  const citations = chosen.map((c) => ({
    id: c.doc.id,
    title: c.doc.title,
    href: c.doc.href,
    category: c.doc.category,
  }));

  // 1. Semantic cache check for single-turn or fresh queries
  if (history.length === 0) {
    let bestCache: CacheEntry | null = null;
    let bestCacheSim = 0;
    for (const entry of semanticCache) {
      const sim = jaccard(qTokens, entry.tokens);
      if (sim > bestCacheSim) {
        bestCacheSim = sim;
        bestCache = entry;
      }
    }
    if (bestCache && bestCacheSim >= 0.78) {
      const latencyMs = Math.max(1, Math.round(performance.now() - start));
      return NextResponse.json({
        answer: bestCache.answer,
        cacheHit: true,
        provider: `${bestCache.provider} (cached)`,
        latencyMs,
        similarity: Number(bestCacheSim.toFixed(2)),
        citations: bestCache.citations,
      });
    }
  }

  const retrievedContext = chosen.map((c) => `[${c.doc.category}] ${c.doc.title}: ${c.doc.text}`).join("\n");
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const candidateModels = Array.from(
    new Set(
      [process.env.GROQ_MODEL?.trim(), "openai/gpt-oss-120b", "qwen/qwen3.8-27b", "openai/gpt-oss-20b"].filter(
        Boolean
      ) as string[]
    )
  );

  // 2. Call Groq LLM when GROQ_API_KEY is configured
  if (groqKey) {
    const messages = [
      { role: "system", content: buildGoutamSystemPrompt(retrievedContext) },
      ...history.map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: question },
    ];

    for (const groqModel of candidateModels) {
      try {
        const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },
          body: JSON.stringify({
            model: groqModel,
            messages,
            temperature: 0.3,
            max_tokens: 450,
          }),
          signal: AbortSignal.timeout(12000),
        });

        if (groqRes.ok) {
          const data = (await groqRes.json()) as {
            choices?: { message?: { content?: string } }[];
          };
          const answer = data.choices?.[0]?.message?.content?.trim();
          if (answer) {
            const provider = `Groq · ${groqModel}`;
            if (history.length === 0) {
              semanticCache.unshift({ tokens: qTokens, answer, citations, similarity, provider });
              if (semanticCache.length > 50) semanticCache.pop();
            }
            const latencyMs = Math.max(12, Math.round(performance.now() - start));
            return NextResponse.json({
              answer,
              cacheHit: false,
              provider,
              latencyMs,
              similarity,
              citations,
            });
          }
        }
      } catch {
        // Try next candidate model or fall back to local semantic RAG
      }
    }
  }

  // 3. Deterministic Local Semantic RAG Fallback (offline / sandbox / key unset)
  const fallbackAnswer = chosen.map((c) => c.doc.text).join(" ");
  const provider = "Local RAG Fallback";
  if (history.length === 0) {
    semanticCache.unshift({ tokens: qTokens, answer: fallbackAnswer, citations, similarity, provider });
    if (semanticCache.length > 50) semanticCache.pop();
  }
  const latencyMs = Math.max(8, Math.round(performance.now() - start) + 12);

  return NextResponse.json({
    answer: fallbackAnswer,
    cacheHit: false,
    provider,
    latencyMs,
    similarity,
    citations,
  });
}
