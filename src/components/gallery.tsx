"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, ChevronLeft, ChevronRight, Maximize2, X, MessageCircle } from "lucide-react";
export function Discord() {
  const [label, set] = useState("Discord");
  return (
    <button
      className="btn"
      title="Copy Discord username"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText("ahqafcoder");
          set("Copied!");
        } catch {
          set("ahqafcoder");
        }
        setTimeout(() => set("Discord"), 3000);
      }}
    >
      <MessageCircle />
      {label}
    </button>
  );
}

export default function Gallery({ items }: { items: { url: string; caption: string }[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, set] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || paused || reduced) return;
    let direction = 1;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(el);
    const timer = window.setInterval(() => {
      if (
        !visible ||
        document.hidden ||
        ref.current?.open ||
        el.matches(":hover, :focus-within, :active")
      )
        return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if (el.scrollLeft >= max - 2) direction = -1;
      if (el.scrollLeft <= 2) direction = 1;
      slide(el, direction);
    }, 3800);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [paused, reduced]);

  function step(dir: number) {
    if (ref.current?.open) set((i) => (i + dir + items.length) % items.length);
    else if (track.current) {
      setPaused(true);
      slide(track.current, dir);
    }
  }
  const buttons = (
    <>
      <button className="icon-button" aria-label="Previous photo" onClick={() => step(-1)}>
        <ChevronLeft />
      </button>
      <button className="icon-button" aria-label="Next photo" onClick={() => step(1)}>
        <ChevronRight />
      </button>
    </>
  );
  return (
    <section id="gallery" className="ruled">
      <div className="section-title pad">
        <h2>Highlights</h2>
        <div className="pager">
          {!reduced && (
            <button
              className="icon-button"
              aria-label={paused ? "Play highlights" : "Pause highlights"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          )}
          {buttons}
        </div>
      </div>
      <div
        ref={track}
        className="reel pad"
        onTouchStart={() => setPaused(true)}
        data-lenis-prevent-horizontal
      >
        {items.map((item, i) => (
          <button
            key={item.url}
            className="photo"
            onClick={() => {
              set(i);
              ref.current?.showModal();
            }}
          >
            <img src={item.url} loading="lazy" alt="" />
            <span>
              {item.caption}
              <Maximize2 size={14} />
            </span>
          </button>
        ))}
      </div>
      <dialog
        className="lightbox"
        aria-label="Highlights viewer"
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <img src={items[index].url} alt={items[index].caption} />
        <div className="pager">
          {buttons}
          <span aria-live="polite">{items[index].caption}</span>
          <button className="icon-button" aria-label="Close viewer" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
      </dialog>
    </section>
  );
}

function slide(el: HTMLDivElement, dir: number) {
  const max = el.scrollWidth - el.clientWidth;
  const x = el.scrollLeft;
  const stride =
    el.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
  const next = dir > 0 ? Math.floor((x + 2) / stride) + 1 : Math.ceil((x - 2) / stride) - 1;
  el.scrollTo({
    left: dir > 0 && x >= max - 2 ? 0 : dir < 0 && x < 2 ? max : next * stride,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}
