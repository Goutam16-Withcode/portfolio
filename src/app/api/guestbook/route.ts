import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  createdAt: string;
}

const DATA_PATH = path.join(process.cwd(), "data", "guestbook.json");

const SEED_ENTRIES: GuestbookEntry[] = [
  {
    id: "seed-1",
    name: "Prof. Mayank Singh (Lab Note)",
    role: "Research · IIT Gandhinagar",
    message: "Great ownership packaging the arXiv PyMuPDF + BLIP-Large figure extraction and OCR evaluation CLI during SRIP 2026.",
    createdAt: "2026-06-24",
  },
  {
    id: "seed-2",
    name: "Hash Engineering Team",
    role: "Fellowship · AI/Data",
    message: "Clean 5-stage forecasting CLI, zero temporal leakage, and 49 green tests across 2,928 evaluation hours.",
    createdAt: "2026-10-18",
  },
  {
    id: "seed-3",
    name: "Goutam Sharma",
    role: "Author",
    message: "Welcome! Feel free to test Bugify in /lab, ask the semantic RAG in ⌘K, or drop a note below.",
    createdAt: "2026-11-28",
  },
];

let memoryFallback: GuestbookEntry[] = [...SEED_ENTRIES];

async function readEntries(): Promise<GuestbookEntry[]> {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw) as GuestbookEntry[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_ENTRIES;
  } catch {
    return memoryFallback;
  }
}

async function writeEntries(entries: GuestbookEntry[]): Promise<void> {
  memoryFallback = entries;
  try {
    await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
    await fs.writeFile(DATA_PATH, JSON.stringify(entries, null, 2), "utf-8");
  } catch {
    // Graceful memory fallback if filesystem is read-only
  }
}

export async function GET() {
  const entries = await readEntries();
  return NextResponse.json({ entries });
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { name?: string; role?: string; message?: string };
  const name = (body.name || "").trim().slice(0, 60);
  const role = (body.role || "Visitor").trim().slice(0, 48);
  const message = (body.message || "").trim().slice(0, 320);

  if (name.length < 2 || message.length < 3) {
    return NextResponse.json({ error: "Please enter your name (2+ chars) and a message (3+ chars)." }, { status: 400 });
  }

  const existing = await readEntries();
  const nextEntry: GuestbookEntry = {
    id: `gb-${Date.now()}`,
    name,
    role: role || "Visitor",
    message,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  const updated = [nextEntry, ...existing].slice(0, 50);
  await writeEntries(updated);
  return NextResponse.json({ entry: nextEntry, entries: updated }, { status: 201 });
}
