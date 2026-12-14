"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Kind = "envelope" | "heart" | "petal" | "seal";

// x, y in % from center; phase = initial depth (0 far, 1 near)
const ITEMS: [Kind, number, number, number, number][] = [
  ["envelope", -38, -24, 0.55, 150],
  ["seal", 36, -30, 0.2, 80],
  ["heart", 30, 18, 0.7, 60],
  ["petal", -28, 28, 0.35, 70],
  ["envelope", 42, 6, 0.05, 130],
  ["petal", 24, -20, 0.85, 55],
  ["heart", -44, 8, 0.15, 50],
  ["seal", -34, 34, 0.75, 90],
  ["envelope", -26, -36, 0.95, 120],
  ["petal", 46, 32, 0.45, 80],
  ["heart", 22, -38, 0.3, 45],
  ["envelope", 32, 36, 0.65, 140],
  ["petal", -48, -6, 0.9, 60],
  ["seal", 48, -14, 0.5, 70],
];

function Shape({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      {kind === "envelope" && (
        <>
          <rect x="4" y="20" width="92" height="62" rx="4" fill="#8B1538" />
          <path d="M4 82 50 48 96 82Z" fill="#7A1233" />
          <path d="M4 22 50 58 96 22Z" fill="#A52A4A" stroke="#D9AE62" strokeWidth="1.5" />
          <circle cx="50" cy="55" r="9" fill="#E8C47A" />
        </>
      )}
      {kind === "heart" && (
        <path d="M50 88C10 60 6 38 18 24c10-12 26-8 32 6 6-14 22-18 32-6 12 14 8 36-32 64Z" fill="#C81442" />
      )}
      {kind === "petal" && <path d="M50 6C86 24 90 70 50 94 18 72 16 30 50 6Z" fill="#E63968" opacity="0.8" />}
      {kind === "seal" && (
        <>
          <circle cx="50" cy="50" r="42" fill="#D9AE62" stroke="#C99A4E" strokeWidth="8" strokeDasharray="10 6" />
          <circle cx="50" cy="50" r="30" fill="#F0D08A" />
          <path d="M50 67C32 54 30 44 36 38c5-5 12-3 14 3 2-6 9-8 14-3 6 6 4 16-14 29Z" fill="#A97C35" />
        </>
      )}
    </svg>
  );
}

const word: CSSProperties = {
  position: "absolute",
  left: "50%",
  whiteSpace: "nowrap",
  fontSize: "clamp(90px, 18vw, 260px)",
  lineHeight: 1,
  color: "#8B1538",
  opacity: 0.07,
};

export function LetterSpace({ rootRef }: { rootRef: RefObject<HTMLDivElement | null> }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer) return;
    if (root.offsetParent === null) return; // oculto (p. ej. versión móvil): no animar

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(layer.querySelectorAll<HTMLElement>("[data-item]"));
    const words = Array.from(layer.querySelectorAll<HTMLElement>("[data-word]"));
    const state = { p: 0, mx: 0, my: 0 };

    const render = () => {
      const w = layer.clientWidth;
      const h = layer.clientHeight;
      items.forEach((el, i) => {
        const [, x, y, phase] = ITEMS[i];
        const t = (phase + state.p * 1.8) % 1;
        const z = -2400 + t * 2900;
        const fade = Math.min(1, t / 0.12, (1 - t) / 0.15);
        const px = (x / 100) * w + state.mx * t * 50;
        const py = (y / 100) * h + state.my * t * 35;
        const spin = state.p * 260 * (i % 2 ? 1 : -1) + i * 23;
        el.style.opacity = String(fade);
        el.style.transform = `translate(-50%, -50%) translate3d(${px}px, ${py}px, ${z}px) rotateY(${spin * 0.5}deg) rotateZ(${spin * 0.25}deg)`;
      });
      words.forEach((el, i) => {
        const dir = i % 2 ? 1 : -1;
        el.style.transform = `translateX(calc(-50% + ${dir * (state.p - 0.5) * w * 0.9}px))`;
      });
    };

    render();
    if (reduce) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      gsap.to(state, {
        mx: e.clientX / window.innerWidth - 0.5,
        my: e.clientY / window.innerHeight - 0.5,
        duration: 0.8,
        overwrite: "auto",
        onUpdate: render,
      });
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", render);

    const tween = gsap.to(state, {
      p: 1,
      ease: "none",
      onUpdate: render,
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", render);
      tween.scrollTrigger?.kill();
      gsap.killTweensOf(state);
    };
  }, [rootRef]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, zIndex: 1, overflow: "hidden", pointerEvents: "none" }}
    >
      <span data-word className="font-display" style={{ ...word, top: "12%" }}>
        para ti · para ti
      </span>
      <span data-word className="font-display" style={{ ...word, bottom: "8%" }}>
        con amor · con amor
      </span>
      <div style={{ position: "absolute", inset: 0, perspective: 900 }}>
        {ITEMS.map(([kind, , , , size], i) => (
          <div
            key={i}
            data-item
            className={i % 2 ? "hidden md:block" : undefined}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: size,
              height: size,
              opacity: 0,
              filter: i % 4 === 3 ? "blur(3px)" : "drop-shadow(0 14px 18px rgba(90,10,40,.25))",
            }}
          >
            <Shape kind={kind} />
          </div>
        ))}
      </div>
    </div>
  );
}
