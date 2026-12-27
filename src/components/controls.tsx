"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Check,
  Command,
  Copy,
  FileUser,
  FlaskConical,
  Folder,
  House,
  Mail,
  Moon,
  Search,
  Sun,
  Trophy,
  Images,
  X,
} from "lucide-react";
import { SITE } from "@/lib/data";

export function CopyEmail() {
  const [message, setMessage] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setMessage("Copied");
    } catch {
      setMessage("Select the email to copy");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 2200);
  }
  return (
    <button type="button" className="icon-button copy" aria-label="Copy email" onClick={copy}>
      {message === "Copied" ? <Check /> : <Copy />}
      <span role="status">{message}</span>
    </button>
  );
}

function flipTheme() {
  const button = document.querySelector(".theme")?.getBoundingClientRect();
  if (
    !button ||
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    applyTheme();
    return;
  }
  const x = button.left + button.width / 2,
    y = Math.max(0, button.top + button.height / 2);
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(applyTheme);
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [0, radius].map((r) => "circle(" + r + "px at " + x + "px " + y + "px)") },
        {
          duration: 790,
          easing: "cubic-bezier(.4,0,.16,1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});
}
function applyTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0d0e0e" : "#fafaf8");
  try {
    localStorage.setItem("aq.theme", theme);
  } catch {}
}

export default function Controls() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const path = usePathname();
  const actions = [
    { title: "Home", href: "/", icon: House },
    { title: "Selected work", href: "/#work", icon: Folder },
    { title: "Experience", href: "/#experience", icon: FileUser },
    { title: "Highlights", href: "/#gallery", icon: Images },
    { title: "Awards", href: "/#awards", icon: Trophy },
    { title: "Explore the 3D lab", href: "/lab", icon: FlaskConical },
    { title: "Contact Ahqaf", href: "/#contact", icon: Mail },
    { title: "Switch theme", href: "theme", icon: Sun },
  ].filter((action) => action.title.toLowerCase().includes(query.trim().toLowerCase()));

  function toggle() {
    if (dialog.current?.open) dialog.current.close();
    else {
      setQuery("");
      setSelected(0);
      dialog.current?.showModal();
      dialog.current?.querySelector("input")?.focus();
    }
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  function run(href: string) {
    dialog.current?.close();
    if (href === "theme") flipTheme();
    else if (href === "/" && path === "/") window.scrollTo({ top: 0 });
    else router.push(href);
  }
  return (
    <div className="controls">
      <button
        className="shortcut"
        aria-label="Open command menu"
        aria-keyshortcuts="Meta+k Control+k"
        title="Commands (⌘K or Ctrl+K)"
        onClick={toggle}
      >
        <Command size={14} />K
      </button>
      <button
        className="icon-button theme"
        aria-label="Switch color theme"
        title="Switch color theme"
        onClick={flipTheme}
      >
        <Sun />
        <Moon />
      </button>
      <dialog
        aria-label="Commands"
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="palette">
          <div className="search">
            <Search size={19} />
            <input
              placeholder="Search commands…"
              aria-label="Search commands"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelected(0);
              }}
              onKeyDown={(e) => {
                if (!actions.length) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  run(actions[selected].href);
                }
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  setSelected(
                    (i) => (i + (e.key === "ArrowDown" ? 1 : -1) + actions.length) % actions.length,
                  );
                }
              }}
            />
            <button className="icon-button" aria-label="Close menu" onClick={toggle}>
              <X />
            </button>
          </div>
          {actions.map(({ title, href, icon: Icon }, i) => (
            <button
              key={href}
              className={i === selected ? "action current" : "action"}
              onMouseMove={() => setSelected(i)}
              onClick={() => run(href)}
            >
              <Icon size={17} />
              {title}
            </button>
          ))}
          {!actions.length && <p className="empty">No commands found.</p>}
        </div>
      </dialog>
    </div>
  );
}
