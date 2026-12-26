"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, MessageCircle } from "lucide-react";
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
  function step(dir: number) {
    if (ref.current?.open) set((i) => (i + dir + items.length) % items.length);
    else {
      const el = track.current!;
      const max = el.scrollWidth - el.clientWidth;
      const left = el.scrollLeft;
      const target =
        dir > 0 && left >= max - 2
          ? 0
          : dir < 0 && left < 2
            ? max
            : left + dir * (el.children[0].clientWidth + 14);
      el.scrollTo({
        left: target,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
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
        <h2>Gallery</h2>
        <div className="pager">{buttons}</div>
      </div>
      <div ref={track} className="reel pad" data-lenis-prevent-horizontal>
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
        aria-label="Gallery viewer"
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
