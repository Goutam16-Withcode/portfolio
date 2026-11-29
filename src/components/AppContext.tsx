"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { RoleLens } from "@/data/resume";

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: (e?: React.MouseEvent<HTMLElement>) => void;
  xray: boolean;
  toggleXRay: () => void;
  soundOn: boolean;
  toggleSound: () => void;
  playClick: (pitch?: number) => void;
  lens: RoleLens;
  setLens: (lens: RoleLens) => void;
  cmdOpen: boolean;
  setCmdOpen: (open: boolean) => void;
  cmdInitialTab: "commands" | "ask";
  openCmdPalette: (tab?: "commands" | "ask") => void;
  showToast: (msg: string) => void;
  toastMsg: string | null;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [xray, setXray] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [lens, setLensState] = useState<RoleLens>("all");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdInitialTab, setCmdInitialTab] = useState<"commands" | "ask">("commands");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("gs-theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
      document.documentElement.classList.toggle("dark", saved === "dark");
    }
    const savedSound = localStorage.getItem("gs-sound");
    if (savedSound === "on") setSoundOn(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("xray-active", xray);
  }, [xray]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const playClick = useCallback(
    (pitch = 520) => {
      if (!soundOn) return;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") void ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(pitch, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.032);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } catch {
        // Ignore audio context errors in restricted environments
      }
    },
    [soundOn]
  );

  const toggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      const next = theme === "dark" ? "light" : "dark";
      playClick(next === "dark" ? 390 : 620);

      const applyTheme = () => {
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
        localStorage.setItem("gs-theme", next);
        showToast(next === "dark" ? "Theme: Warm Obsidian Dark" : "Theme: Crisp Paper Light");
      };

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const rect = e?.currentTarget?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
        const y = rect ? rect.top + rect.height / 2 : 32;
        const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const transition = doc.startViewTransition(applyTheme);
        void transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
            },
            {
              duration: 420,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        });
      } else {
        applyTheme();
      }
    },
    [theme, playClick, showToast]
  );

  const toggleXRay = useCallback(() => {
    playClick(580);
    setXray((prev) => {
      const next = !prev;
      showToast(next ? "X-Ray Inspect Mode: ON (hover any component)" : "X-Ray Inspect Mode: OFF");
      return next;
    });
  }, [playClick, showToast]);

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      localStorage.setItem("gs-sound", next ? "on" : "off");
      showToast(next ? "Keycap Sound FX: ON" : "Keycap Sound FX: OFF");
      return next;
    });
  }, [showToast]);

  const setLens = useCallback(
    (nextLens: RoleLens) => {
      playClick(500);
      setLensState(nextLens);
      const labels: Record<RoleLens, string> = {
        all: "All Work",
        "ml-systems": "ML Systems & Forecasting",
        genai: "GenAI & Multi-Agent",
        research: "Vision & Research",
      };
      showToast(`Lens: ${labels[nextLens]}`);
    },
    [playClick, showToast]
  );

  const openCmdPalette = useCallback(
    (tab: "commands" | "ask" = "commands") => {
      playClick(540);
      setCmdInitialTab(tab);
      setCmdOpen(true);
    },
    [playClick]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdInitialTab("commands");
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        xray,
        toggleXRay,
        soundOn,
        toggleSound,
        playClick,
        lens,
        setLens,
        cmdOpen,
        setCmdOpen,
        cmdInitialTab,
        openCmdPalette,
        showToast,
        toastMsg,
      }}
    >
      {children}
      <div className={`toast ${toastMsg ? "show" : ""}`} role="status" aria-live="polite">
        {toastMsg || ""}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
