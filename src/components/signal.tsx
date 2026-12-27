"use client";

import { useEffect, useRef } from "react";

export default function Signal() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0,
      height = 0,
      frame = 0,
      last = 0,
      visible = false;
    let x = 0.59,
      z = 0.46,
      targetX = x,
      targetZ = z,
      launch = -10000;
    let ink = "",
      accent = "";

    function draw(time: number) {
      frame = 0;
      const flight = (time - launch) / 3300;
      const flying = flight >= 0 && flight < 1;
      if (visible && (!motion.matches || flying)) frame = requestAnimationFrame(draw);
      if (!motion.matches && time - last < 33) return;
      last = time;
      const phase = motion.matches ? 0 : time * 0.00032;
      x += (targetX - x) * (motion.matches ? 1 : 0.115);
      z += (targetZ - z) * (motion.matches ? 1 : 0.115);
      const peak = flying ? flight * 1.23 - 0.12 : x;
      ctx.clearRect(0, 0, width, height);
      const rows = width < 460 ? 22 : 29;
      for (let row = 0; row < rows; row++) {
        const v = row / (rows - 1);
        for (let i = 0; i < width + 4; i += 5) {
          const u = i / width;
          const hill = Math.exp(-52 * ((u - peak) ** 2 + 0.15 * (v - z) ** 2));
          const side = Math.exp(-30 * ((u - 0.26) ** 2 + 0.18 * (v - 0.53) ** 2));
          const ripple =
            Math.sin(13 * u + 5 * v + phase) * 0.056 +
            Math.cos(19 * u - 7 * v + phase * 0.8) * 0.046 +
            Math.sin(31 * u + 9 * v - phase) * 0.021;
          const py = height * (0.62 + v * 0.37 - ripple - side * 0.17 - hill * 0.43);
          const px = i + 8 * v - 4;
          const highlight = hill > 0.63;
          ctx.fillStyle = highlight ? accent : ink;
          ctx.globalAlpha = Math.min(
            1,
            (0.12 + 0.47 * v + hill * 0.46) * Math.max(0, Math.min(1, u * 8, (1 - u) * 8)),
          );
          const r = highlight ? 1.95 : 1.55;
          ctx.fillRect(px, py, r, r);
        }
      }
      if (flying) {
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.translate(peak * width, height * (0.3 - Math.sin(flight * Math.PI) * 0.17));
        ctx.rotate(-0.4 * Math.cos(flight * Math.PI));
        ctx.fillStyle = accent;
        ctx.fill(new Path2D("M18 0L-12 -10L-7 -1L8 0L-7 1L-12 10Z"));
        ctx.restore();
      }
    }
    function refresh() {
      cancelAnimationFrame(frame);
      const style = getComputedStyle(canvas);
      ink = style.color;
      accent = style.getPropertyValue("--accent").trim();
      last = -100;
      draw(performance.now());
    }
    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      refresh();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    intersection.observe(canvas);
    resize.observe(canvas);
    function move(e: PointerEvent) {
      if (motion.matches) return;
      targetX = Math.max(0.06, Math.min(0.94, e.offsetX / width));
      targetZ = 0.15 + (e.offsetY / height) * 0.7;
    }
    function reset() {
      targetX = 0.59;
      targetZ = 0.46;
    }
    let keys = "";
    function secret(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]")) return;
      keys = (keys + e.key.toLowerCase()).slice(-3);
      if (keys !== "fly") return;
      canvas.scrollIntoView({ block: "start", behavior: motion.matches ? "instant" : "smooth" });
      if (!motion.matches) launch = performance.now() + 250;
      else {
        targetX = targetX === 0.59 ? 0.28 : 0.59;
        refresh();
      }
    }
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    motion.addEventListener("change", refresh);
    window.addEventListener("keydown", secret);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", refresh);
      window.removeEventListener("keydown", secret);
    };
  }, []);
  return <canvas ref={ref} className="signal" aria-hidden="true" />;
}
