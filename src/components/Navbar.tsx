"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sparkles, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useApp } from "./AppContext";

const NAV_ITEMS = [
  { href: "/projects", label: "Projects", inspect: "<NavLink:Projects />" },
  { href: "/lab", label: "Lab", inspect: "<NavLink:Lab />" },
  { href: "/blogs", label: "Blogs", inspect: "<NavLink:Blogs />" },
  { href: "/guestbook", label: "GuestBook", inspect: "<NavLink:GuestBook />" },
  { href: "/resume", label: "Resume", inspect: "<NavLink:Resume />" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, xray, toggleXRay, soundOn, toggleSound, openCmdPalette, playClick } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-bar">
        <div className="nav-left">
          <Link
            href="/"
            className="brand-mark"
            aria-label="Goutam Sharma Home"
            data-inspect="<BrandLogo />"
            onClick={() => playClick(600)}
          >
            GS
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${active ? "active-route" : ""}`}
                  data-inspect={item.inspect}
                  onClick={() => playClick(520)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="nav-right">
          <button
            type="button"
            className="cmd-pill"
            onClick={() => openCmdPalette("ask")}
            title="Ask Goutam AI (Semantic RAG)"
            aria-label="Ask Goutam AI"
            data-inspect="<AskAIButton />"
          >
            <Sparkles size={13} />
            <span className="xray-label">Ask AI</span>
          </button>

          <button
            type="button"
            className="cmd-pill"
            onClick={() => openCmdPalette("commands")}
            title="Command Palette (Ctrl/Cmd + K)"
            aria-label="Open command palette"
            data-inspect="<CmdPaletteTrigger />"
          >
            <Search size={12} />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            className={`xray-btn ${xray ? "active" : ""}`}
            onClick={toggleXRay}
            aria-pressed={xray}
            title="Toggle full-page Figma X-Ray Inspector"
            data-inspect="<XRayToggle />"
          >
            <span>[ ]</span>
            <span className="xray-label">X-Ray</span>
          </button>

          <button
            type="button"
            className="btn-chunky btn-icon"
            onClick={toggleSound}
            aria-label="Toggle keycap sound FX"
            title={soundOn ? "Mute keycap sound FX" : "Enable subtle keycap sound FX"}
            data-inspect="<SoundToggle />"
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <button
            type="button"
            className="btn-chunky btn-icon"
            onClick={toggleTheme}
            aria-label="Toggle light/dark theme"
            title="Toggle Light / Dark theme"
            data-inspect="<ThemeToggle />"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="btn-chunky btn-icon mobile-menu-btn"
            onClick={() => {
              playClick();
              setMobileOpen((v) => !v);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? "open" : ""}`} aria-label="Mobile navigation">
        <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
        {NAV_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
            {item.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            openCmdPalette("ask");
          }}
        >
          Ask Goutam AI ✦
        </button>
      </div>
    </header>
  );
}
