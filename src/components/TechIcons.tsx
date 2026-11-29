import React from "react";

export function TechChip({
  label,
  icon,
}: {
  label: string;
  icon: "python" | "pytorch" | "langgraph" | "fastapi" | "qdrant" | "docker" | "mcp" | "llama" | "graph";
}) {
  return (
    <span className="chip" data-inspect={`<Chip:${label} />`}>
      <TechSvg kind={icon} />
      {label}
    </span>
  );
}

function TechSvg({ kind }: { kind: string }) {
  switch (kind) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3c-3.5 0-4 1.8-4 4v2h6v1H6c-2 0-3 1.5-3 4s1 4 3 4h2v-2.5c0-1.8 1.5-3 3.5-3h5c1.6 0 2.5-1 2.5-2.5V7c0-2.2-1.5-4-7-4z" />
          <circle cx="10.5" cy="6" r="0.8" fill="currentColor" />
        </svg>
      );
    case "pytorch":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l3 3a7 7 0 1 1-6 0" />
          <circle cx="15.5" cy="7.5" r="1" fill="currentColor" />
        </svg>
      );
    case "langgraph":
    case "graph":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8 7.5l3 8M16 7.5l-3 8M8.5 6h7" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
        </svg>
      );
    case "qdrant":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 20 7 20 17 12 22 4 17 4 7 12 2" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 13h18c-.5 4-3.5 7-9 7s-8.5-3-9-7z" />
          <path d="M7 10h3v3H7zM11 10h3v3h-3zM15 10h3v3h-3zM11 6h3v4h-3z" />
        </svg>
      );
    case "mcp":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="13" width="7" height="7" rx="1.5" />
          <path d="M10 7.5h4.5v5.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="8" />
          <path d="M9 9h6v6H9z" />
        </svg>
      );
  }
}
