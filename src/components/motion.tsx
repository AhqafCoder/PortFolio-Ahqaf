"use client";
import Lenis from "lenis";
import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let engine: Lenis | undefined;
    const setup = () => {
      engine?.destroy();
      if (reduced.matches) return;
      engine = new Lenis({
        autoRaf: true,
        anchors: true,
        lerp: 0.14,
        prevent: (node) => !!node.closest("dialog") || !!document.querySelector("dialog[open]"),
      });
    };
    setup();
    reduced.addEventListener("change", setup);
    return () => {
      engine?.destroy();
      reduced.removeEventListener("change", setup);
    };
  }, []);
  return null;
}
