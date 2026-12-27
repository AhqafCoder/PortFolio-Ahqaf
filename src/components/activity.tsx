"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";

const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const date = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export default function Activity(initial: { start: string; counts: number[]; offline: boolean }) {
  const [{ start, counts, offline }, setStats] = useState(initial);
  useEffect(() => {
    const controller = new AbortController();
    let last = 0;
    async function refresh() {
      if (document.hidden || Date.now() - last < 60000) return;
      last = Date.now();
      try {
        const res = await fetch("/api/activity", { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        if (!data.offline) setStats(data);
      } catch {
        /* retain last rendered calendar */
      }
    }
    refresh();
    const id = setInterval(refresh, 900000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(id);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const [active, setActive] = useState<number | null>(null);
  const day = (i: number) => new Date(Date.parse(start) + 86400000 * i);
  const columns = Math.ceil(counts.length / 7);
  const total = counts.reduce((sum, value) => sum + value, 0);
  const summary =
    total.toLocaleString("en-US") +
    " contributions " +
    (offline ? "through " + date.format(day(counts.length - 1)) : "in the last year");
  const info =
    active === null
      ? summary
      : counts[active] +
        (counts[active] === 1 ? " contribution" : " contributions") +
        " on " +
        date.format(day(active));
  return (
    <div className="activity">
      <div className="months" aria-hidden="true">
        {Array.from({ length: columns }, (_, col) => {
          const d = day(col * 7 + 3);
          if (d.getUTCDate() > 7 || col > columns - 3) return null;
          return (
            <span key={col} style={{ gridColumn: col + 1 }}>
              {month.format(d)}
            </span>
          );
        })}
      </div>
      <a
        className="cells"
        href={SITE.git}
        target="_blank"
        rel="noreferrer"
        aria-label={summary + ". Open GitHub profile"}
        onPointerLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
        onKeyDown={(e) => {
          const shift = (
            { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 } as Record<string, number>
          )[e.key];
          if (shift) {
            e.preventDefault();
            setActive(Math.max(0, Math.min(counts.length - 1, (active ?? counts.length - 1) + shift)));
          }
        }}
      >
        {counts.map((count, i) => (
          <span
            key={i}
            className={active === i ? "chosen" : ""}
            onPointerEnter={() => setActive(i)}
            data-level={count === 0 ? 0 : count <= 3 ? 1 : count <= 8 ? 2 : count <= 16 ? 3 : 4}
          />
        ))}
      </a>
      <div className="calendar-caption">
        <span aria-live="polite">{info}</span>
        <span className="legend">
          Less{" "}
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} data-level={n} />
          ))}{" "}
          More
        </span>
      </div>
    </div>
  );
}
