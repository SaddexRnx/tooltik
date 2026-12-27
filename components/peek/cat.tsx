"use client";

import * as React from "react";

/** What the cat is doing. Each pose is one step of the flow. */
export type Pose = "idle" | "drag" | "look" | "found" | "work" | "done" | "error";

const EAR = "M67 262C67 160 104 66 164 8C184 88 230 146 306 172L300 262Z";

function Scene() {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice">
      <rect width="180" height="320" fill="#FF7A59" />
      <rect y="120" width="180" height="90" fill="#FFA36B" />
      <circle cx="118" cy="176" r="42" fill="#FFE3A3" />
      <path d="M0 178C30 150 58 168 84 176C112 184 140 150 180 168V230H0Z" fill="#B8395F" />
      <path d="M0 206C40 188 70 214 104 208C136 202 156 190 180 200V320H0Z" fill="#6B1F4E" />
      <path d="M0 246H180V320H0Z" fill="#35113A" />
    </svg>
  );
}

/** First frame of the picked video; the drawn scene shows if it can't play here. */
function Thumb({ file }: { file: File }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const url = URL.createObjectURL(file);
    el.src = `${url}#t=0.1`;
    return () => {
      el.removeAttribute("src");
      el.load();
      URL.revokeObjectURL(url);
    };
  }, [file]);
  return (
    <video
      ref={ref}
      muted
      playsInline
      preload="auto"
      tabIndex={-1}
      aria-hidden="true"
      onLoadedData={(e) => {
        const v = e.currentTarget;
        const card = v.parentElement;
        if (!card || !v.videoWidth) return;
        const ratio = Math.min(1.78, Math.max(0.5625, v.videoWidth / v.videoHeight));
        card.style.setProperty("--card-ratio", String(ratio));
        card.style.setProperty("--card-width", ratio > 1.2 ? "43%" : ratio > 0.8 ? "36%" : "27%");
        v.style.opacity = "1";
      }}
    />
  );
}

/**
 * The cat from the logo, grown into the interface. `percent` fills its eyes
 * while it works; `onPercent` receives the smoothed value for the counter.
 */
export function Cat({
  pose,
  file,
  saved,
  percent,
  counter,
}: {
  pose: Pose;
  file: File | null;
  saved: boolean;
  percent: number;
  counter: React.RefObject<HTMLElement | null>;
}) {
  const den = React.useRef<HTMLDivElement>(null);
  const svg = React.useRef<SVGSVGElement>(null);
  const left = React.useRef<SVGGElement>(null);
  const right = React.useRef<SVGGElement>(null);
  const live = React.useRef({ pose, percent });
  const wake = React.useRef<() => void>(() => {});

  React.useEffect(() => {
    live.current = { pose, percent };
    wake.current();
  }, [pose, percent]);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const eye = { x: 0, y: -6, z: 1 };
    let shown = 0;
    let pointer: { x: number; y: number } | null = null;
    let last = 0;
    let raf = 0;

    const target = (seconds: number, still: boolean): [number, number, number] => {
      switch (live.current.pose) {
        case "work": {
          const a = still ? 0 : seconds * 2.4;
          return [Math.sin(a) * 26, Math.cos(a) * -22, 1];
        }
        case "look":
          return [still ? 0 : Math.sin(seconds * 7) * 18, -30, 1.15];
        case "found":
          return [4, -30, 1];
        case "error":
          return [34, 10, 0.8];
        default: {
          const z = live.current.pose === "drag" ? 1.5 : 1;
          const box = svg.current?.getBoundingClientRect();
          if (pointer && box) {
            const dx = pointer.x - (box.left + box.width / 2);
            const dy = pointer.y - (box.top + box.height * 0.7);
            const length = Math.hypot(dx, dy) || 1;
            const reach = Math.min(z > 1 ? 20 : 30, length / 9);
            return [(dx / length) * reach, (dy / length) * reach, z];
          }
          return still ? [0, -6, z] : [Math.sin(seconds * 0.7) * 20, Math.cos(seconds * 0.5) * 8 - 6, z];
        }
      }
    };

    const frame = (now: number) => {
      const still = reduce.matches;
      // Leave the processor to the video while it is being converted.
      if (!still && live.current.pose === "work" && now - last < 45) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const [x, y, z] = target(now / 1000, still);
      const ease = still ? 1 : 1 - Math.exp(-dt * 10);
      eye.x += (x - eye.x) * ease;
      eye.y += (y - eye.y) * ease;
      eye.z += (z - eye.z) * ease;
      for (const [node, cx] of [[left.current, 214], [right.current, 426]] as const) {
        node?.setAttribute(
          "transform",
          `translate(${(cx + eye.x).toFixed(1)} ${(296 + eye.y).toFixed(1)}) scale(${eye.z.toFixed(3)})`,
        );
      }
      const goal = live.current.percent;
      // A new run starts from zero instead of counting backwards.
      shown = goal < shown || still ? goal : shown + (goal - shown) * (1 - Math.exp(-dt * 6));
      if (goal - shown < 0.3) shown = goal;
      den.current?.style.setProperty("--p", String(shown / 100));
      if (counter.current) counter.current.textContent = `${Math.floor(shown)}%`;
      if (!still) raf = requestAnimationFrame(frame);
    };
    const restart = () => {
      cancelAnimationFrame(raf);
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent | DragEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
    };
    // With reduced motion there is no loop: each change paints one frame.
    wake.current = () => {
      if (reduce.matches) restart();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("dragover", move, { passive: true });
    reduce.addEventListener("change", restart);
    restart();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("dragover", move);
      reduce.removeEventListener("change", restart);
      wake.current = () => {};
    };
  }, [counter]);

  return (
    <div ref={den} className="pk-den" data-saved={saved} aria-hidden="true">
      <div className="pk-card" key={file ? `${file.name}-${file.size}` : "none"}>
        <Scene />
        {file && <Thumb file={file} />}
      </div>
      <div className="pk-cat">
        <svg ref={svg} className="pk-chew" viewBox="0 0 640 420">
          <g className="pk-skin">
            <path className="pk-ear" d={EAR} />
            <g className="pk-ear-far" transform="matrix(-1 0 0 1 640 0)">
              <path className="pk-ear" d={EAR} />
            </g>
            <path d="M50 520C50 380 67 300 67 236C120 180 210 168 320 168C430 168 520 180 573 236C573 300 590 380 590 520Z" />
          </g>
          <g className="pk-open">
            <g className="pk-lid" fill="#FFC928">
              <circle cx="214" cy="296" r="72" />
              <circle cx="426" cy="296" r="72" />
            </g>
            <g ref={left} transform="translate(214 290)">
              <circle r="31" fill="#141414" />
              <circle cx="11" cy="-12" r="9" fill="#fff" />
            </g>
            <g ref={right} transform="translate(426 290)">
              <circle r="31" fill="#141414" />
              <circle cx="11" cy="-12" r="9" fill="#fff" />
            </g>
          </g>
          <g className="pk-flat pk-skin">
            <path d="M136 218H292V288L136 262Z" />
            <path d="M504 218H348V288L504 262Z" />
          </g>
          <g className="pk-happy" fill="none" stroke="#FFC928" strokeWidth="16" strokeLinecap="round">
            <path d="M156 312C176 262 252 262 272 312" />
            <path d="M368 312C388 262 464 262 484 312" />
          </g>
          <g fill="none" stroke="#fff" strokeWidth="12">
            <circle className="pk-ring" pathLength="1" cx="214" cy="296" r="72" transform="rotate(-90 214 296)" />
            <circle className="pk-ring" pathLength="1" cx="426" cy="296" r="72" transform="rotate(-90 426 296)" />
          </g>
          <path d="M302 366H338C340 378 328 384 320 392C312 384 300 378 302 366Z" fill="#FF7E9D" />
        </svg>
      </div>
      <span className="pk-paw pk-paw-a" />
      <span className="pk-paw pk-paw-b" />
    </div>
  );
}
