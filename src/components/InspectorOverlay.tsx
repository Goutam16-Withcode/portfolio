"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "./AppContext";

export function InspectorOverlay() {
  const { xray } = useApp();
  const [box, setBox] = useState<{
    visible: boolean;
    left: number;
    top: number;
    width: number;
    height: number;
    label: string;
  }>({ visible: false, left: 0, top: 0, width: 0, height: 0, label: "" });

  useEffect(() => {
    let activeTarget: HTMLElement | null = null;

    const update = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      const inNav = Boolean(el.closest(".site-header"));
      if (rect.bottom < 0 || rect.top > window.innerHeight || (!inNav && rect.top < 66)) {
        setBox((prev) => ({ ...prev, visible: false }));
        return;
      }
      const tag = el.getAttribute("data-inspect") || "<Element />";
      setBox({
        visible: true,
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        label: `${tag} · ${Math.round(rect.width)} × ${Math.round(rect.height)}`,
      });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("[data-inspect]") as HTMLElement | null;
      if (!target) {
        activeTarget = null;
        setBox((prev) => ({ ...prev, visible: false }));
        return;
      }
      const inNav = Boolean(target.closest(".site-header"));
      if (!xray && !inNav) {
        activeTarget = null;
        setBox((prev) => ({ ...prev, visible: false }));
        return;
      }
      activeTarget = target;
      update(target);
    };

    const onScroll = () => {
      if (activeTarget) update(activeTarget);
    };

    const onLeave = () => {
      activeTarget = null;
      setBox((prev) => ({ ...prev, visible: false }));
    };

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [xray]);

  return (
    <div
      id="inspector-overlay"
      aria-hidden="true"
      className={box.visible ? "visible" : ""}
      style={{
        transform: `translate(${box.left}px, ${box.top}px)`,
        width: `${box.width}px`,
        height: `${box.height}px`,
      }}
    >
      <span className="inspect-handle tl" />
      <span className="inspect-handle tr" />
      <span className="inspect-handle bl" />
      <span className="inspect-handle br" />
      <span className="inspect-pill">{box.label}</span>
    </div>
  );
}
