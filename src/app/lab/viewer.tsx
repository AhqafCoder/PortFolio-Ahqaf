"use client";

import { useEffect, useRef, useState } from "react";
import {
  Box,
  Boxes,
  Bot,
  Github,
  Minus,
  MousePointer2,
  Pause,
  Plane,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
} from "lucide-react";
import { projects } from "@/lib/data";
import type { createScene } from "./scene";

type ModelName = "vtol" | "minex";
const mineX = projects.find((p) => p.id === "minex")!;
const notes = {
  vtol: {
    name: "Hybrid VTOL",
    status: "Flight research",
    intro:
      "I’m exploring how a drone can lift straight up, transition to winged flight and navigate autonomously. The interesting part for me is how software handles the handoff between hovering and cruising.",
    parts: [
      ["Vertical lift", "Four lift rotors let the aircraft take off without a runway."],
      ["Winged flight", "A fixed wing generates lift as the aircraft gains forward speed."],
      ["Navigation", "My research focuses on using AI to help the aircraft plan and follow a route."],
    ],
  },
  minex: {
    name: "MineX rover",
    status: "Robotics",
    intro:
      "MineX helps a team inspect a mine from a distance. I built a web console that combines the rover’s video feed, a tunnel map and sensor readings.",
    parts: [
      ["Vision", "An ESP32 camera streams video. YOLOv8 pose estimation flags people in the image."],
      ["Environment", "Gas and temperature readings feed into alerts for the operator."],
      [
        "Mapping",
        "The console uses 3D simultaneous localization and mapping to show the rover’s surroundings.",
      ],
    ],
  },
};

export default function Viewer({ initial }: { initial: ModelName }) {
  const [name, setName] = useState<ModelName>(initial);
  const [play, setPlay] = useState(false);
  const [mesh, setMesh] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const ref = useRef<HTMLCanvasElement>(null);
  const api = useRef<ReturnType<typeof createScene> | null>(null);
  const info = notes[name];
  useEffect(() => {
    setPlay(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    function back() {
      setName(new URLSearchParams(location.search).get("model") === "minex" ? "minex" : "vtol");
    }
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  useEffect(() => {
    let closed = false;
    const canvas = ref.current!;
    setStatus("loading");
    function lost() {
      if (!closed) setStatus("error");
    }
    canvas.addEventListener("webglcontextlost", lost);
    import("./scene")
      .then(({ createScene }) => {
        if (closed) return;
        api.current = createScene(canvas, name, () => setPlay(false));
        setStatus("ready");
      })
      .catch(lost);
    return () => {
      closed = true;
      canvas.removeEventListener("webglcontextlost", lost);
      api.current?.dispose();
      api.current = null;
    };
  }, [name, attempt]);
  useEffect(() => {
    api.current?.options(play, mesh);
  }, [play, mesh, status, name]);

  function choose(next: ModelName) {
    if (next === name) return;
    setName(next);
    window.history.replaceState(null, "", next === "minex" ? "/lab?model=minex" : "/lab");
  }
  const disabled = status !== "ready";
  return (
    <>
      <div className="model-switch" role="group" aria-label="3D model">
        <button aria-pressed={name === "vtol"} onClick={() => choose("vtol")}>
          <Plane size={17} />
          Hybrid VTOL
        </button>
        <button aria-pressed={name === "minex"} onClick={() => choose("minex")}>
          <Bot size={18} />
          MineX
        </button>
      </div>
      <div className="stage">
        <div className="stage-label">Concept model</div>
        <canvas
          key={name + attempt}
          ref={ref}
          role="img"
          aria-label={"Interactive 3D concept of the " + info.name}
        />
        {disabled && (
          <div role="status" className="load-state">
            {status === "loading" ? (
              "Preparing model…"
            ) : (
              <>
                <p>3D preview unavailable. This viewer needs WebGL 2.</p>
                <button className="btn" onClick={() => setAttempt((i) => i + 1)}>
                  Try again
                </button>
              </>
            )}
          </div>
        )}
        {!disabled && (
          <div className="stage-hint">
            <MousePointer2 size={13} />
            Drag to rotate
          </div>
        )}
      </div>
      <div className="viewer-tools" role="group" aria-label="Model controls">
        <button
          disabled={disabled}
          aria-label={play ? "Pause rotation" : "Play rotation"}
          title={play ? "Pause rotation" : "Play rotation"}
          onClick={() => setPlay(!play)}
        >
          {play ? <Pause /> : <Play />}
        </button>
        <button
          disabled={disabled}
          aria-label="Rotate right"
          title="Rotate right"
          onClick={() => {
            setPlay(false);
            api.current?.orbit(1);
          }}
        >
          <RotateCw />
        </button>
        <button
          disabled={disabled}
          aria-label="Zoom out"
          title="Zoom out"
          onClick={() => api.current?.zoom(-0.15)}
        >
          <Minus />
        </button>
        <button
          disabled={disabled}
          aria-label="Zoom in"
          title="Zoom in"
          onClick={() => api.current?.zoom(0.15)}
        >
          <Plus />
        </button>
        <button
          disabled={disabled}
          aria-label="Reset view"
          title="Reset view"
          onClick={() => {
            setMesh(false);
            setPlay(false);
            api.current?.reset();
          }}
        >
          <RotateCcw />
        </button>
        <button
          disabled={disabled}
          aria-pressed={mesh}
          title="Wireframe"
          aria-label="Wireframe"
          onClick={() => setMesh(!mesh)}
        >
          {mesh ? <Box /> : <Boxes />}
          <span>Wireframe</span>
        </button>
      </div>
      <article className="notes">
        <div className="note-title">
          <h2>{info.name}</h2>
          <span>{info.status}</span>
        </div>
        <p>{info.intro}</p>
        {name === "minex" && (
          <div className="buttons">
            <a href={mineX.live} className="btn primary">
              View project
            </a>
            <a href={"https://github.com/AhqafCoder/" + mineX.repo} className="btn">
              <Github />
              Source code
            </a>
          </div>
        )}
        <dl>
          {info.parts.map(([part, explanation]) => (
            <div key={part}>
              <dt>{part}</dt>
              <dd>{explanation}</dd>
            </div>
          ))}
        </dl>
      </article>
    </>
  );
}
