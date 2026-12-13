"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/es";

type Phase = "closed" | "opening" | "open" | "closing";

export function Hero() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [reducedMotion, setReducedMotion] = useState(false);
  const timers = useRef<number[]>([]);
  const autoOpened = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  function clearTimers() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }

  function openEnvelope() {
    if (phase === "open" || phase === "opening") return;
    clearTimers();
    if (reducedMotion) {
      setPhase("open");
      return;
    }
    setPhase("opening");
    timers.current.push(window.setTimeout(() => setPhase("open"), 1100));
  }

  function closeEnvelope() {
    if (phase === "closed" || phase === "closing") return;
    clearTimers();
    if (reducedMotion) {
      setPhase("closed");
      return;
    }
    setPhase("closing");
    timers.current.push(window.setTimeout(() => setPhase("closed"), 450));
  }

  function toggle() {
    if (phase === "closed" || phase === "closing") openEnvelope();
    else closeEnvelope();
  }

  // Auto-open on first load (receiver experience).
  useEffect(() => {
    if (autoOpened.current) return;
    autoOpened.current = true;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
    const t = window.setTimeout(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPhase("open");
      } else {
        setPhase("opening");
        timers.current.push(window.setTimeout(() => setPhase("open"), 1100));
      }
    }, delay);
    timers.current.push(t);
    return () => clearTimers();
  }, []);

  const isOpen = phase === "open" || phase === "opening";
  const isClosing = phase === "closing";

  return (
    <section className="overflow-hidden bg-[radial-gradient(ellipse_at_top,_#F7E5E6_0%,_#FFF8EF_55%,_#FFF8EF_100%)]">
      <div className="section-shell flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-8 md:py-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E8D3D6] bg-[#FFFDF9]/80 px-4 py-1.5 text-sm font-semibold tracking-[0.01em] text-[#891339]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C81443]" aria-hidden="true" />
            Te llegó una carta
          </p>
          <h1 className="mt-5 font-display text-[2rem] leading-[1.1] tracking-[-0.03em] text-[#451328] sm:text-5xl md:text-[3.5rem]">
            Alguien te escribió algo{" "}
            <span className="font-hand text-[1.15em] font-normal italic text-[#891339]">especial.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-[#67414B] sm:text-lg">
            Así se siente recibir una carta en Lacrada.
          </p>
        </div>

        <div className="mx-auto mt-6 w-full max-w-[34rem] sm:mt-8">
          <div className="relative mx-auto w-full">
            <div className="rounded-[2rem] bg-[radial-gradient(ellipse_at_center,_#F7E5E6_0%,_rgba(255,248,239,0)_72%)] px-3 pb-4 pt-5 sm:px-8 sm:pt-8">
              {/* Letter (rises out) */}
              <div className="relative mx-auto w-[88%]">
                <div
                  className={[
                    "relative z-20 mx-auto rounded-[4px] border border-[#ECDDD8] bg-[#FFFDF9] px-5 py-6 shadow-[0_8px_24px_rgba(69,19,40,0.10)] sm:px-8 sm:py-7",
                    reducedMotion ? "" : "transition-all duration-700 ease-out",
                    isOpen ? "-translate-y-10 opacity-100 sm:-translate-y-12" : "translate-y-16 opacity-0",
                    isClosing ? "translate-y-16 opacity-0" : "",
                  ].join(" ")}
                  aria-hidden={!isOpen}
                >
                  <p className="font-hand text-[1.35rem] text-[#891339] sm:text-2xl">
                    Para: {copy.hero.demoToName}
                  </p>
                  <p className="mt-4 text-[1rem] leading-8 text-[#451328] sm:text-[1.05rem]">
                    {copy.hero.demoBody}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="font-hand text-xl text-[#67414B]">Con cariño</span>
                    <span className="h-px flex-1 bg-[#ECDDD8]" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Envelope */}
              <div className="relative z-30 -mt-10 sm:-mt-12">
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={isOpen ? "Cerrar el sobre de ejemplo" : "Abrir el sobre de ejemplo"}
                  aria-pressed={isOpen}
                  className="group relative mx-auto block aspect-[1.65/1] w-full max-w-[480px] rounded-[6px] text-left focus-visible:outline-offset-6"
                  style={{ perspective: "1400px" }}
                >
                  <div className="absolute inset-0 rounded-[6px] bg-[#7A1233] shadow-[0_18px_36px_rgba(69,19,40,0.20)]" />
                  <div className="absolute inset-x-[3%] top-[10%] h-[46%] rounded-[4px] bg-[#8F1A3D]" />

                  <div className="absolute inset-0 overflow-hidden rounded-[6px]">
                    <svg viewBox="0 0 400 242" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="env-left" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#7A1233" />
                          <stop offset="100%" stopColor="#660F2D" />
                        </linearGradient>
                        <linearGradient id="env-right" x1="1" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#932044" />
                          <stop offset="100%" stopColor="#761431" />
                        </linearGradient>
                        <linearGradient id="env-bottom" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8B1839" />
                          <stop offset="100%" stopColor="#70122E" />
                        </linearGradient>
                      </defs>
                      <path d="M0 0 L200 145 L0 242 Z" fill="url(#env-left)" />
                      <path d="M400 0 L200 145 L400 242 Z" fill="url(#env-right)" />
                      <path d="M0 242 L200 132 L400 242 Z" fill="url(#env-bottom)" />
                      <path d="M0 0 L200 145 L400 0" fill="none" stroke="#D7B06A" strokeWidth="1.2" opacity="0.45" />
                      <path d="M0 242 L200 132 L400 242" fill="none" stroke="#D7B06A" strokeWidth="1.2" opacity="0.35" />
                    </svg>
                  </div>

                  <div
                    className={[
                      "absolute inset-x-0 top-0 z-20 origin-top",
                      reducedMotion ? "" : "transition-all duration-700 ease-[cubic-bezier(0.22,0.8,0.2,1)]",
                      isOpen ? "[transform:translateY(-18px)_rotateX(175deg)] opacity-0" : "[transform:translateY(0)_rotateX(0deg)] opacity-100",
                    ].join(" ")}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <svg viewBox="0 0 400 170" className="block h-auto w-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.12)]" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="flap" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#B1425E" />
                          <stop offset="100%" stopColor="#8A183A" />
                        </linearGradient>
                      </defs>
                      <path d="M3 3 L200 160 L397 3 Q397 0 394 0 L6 0 Q3 0 3 3 Z" fill="url(#flap)" stroke="#D7B06A" strokeWidth="1" />
                      <path d="M30 14 L200 140 L370 14" fill="none" stroke="#F0D8A8" strokeWidth="0.8" opacity="0.45" />
                    </svg>
                  </div>

                  <div
                    className={[
                      "absolute left-1/2 top-[58%] z-40 -translate-x-1/2 -translate-y-1/2",
                      reducedMotion ? "" : "transition-all duration-500 ease-out",
                      isOpen ? "translate-y-3 scale-90 opacity-0" : "scale-100 opacity-100 group-hover:scale-[1.03]",
                    ].join(" ")}
                  >
                    <div className="relative h-[5.2rem] w-[5.2rem] sm:h-[5.8rem] sm:w-[5.8rem]">
                      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_10px_16px_rgba(50,20,10,0.35)]" aria-hidden="true">
                        <defs>
                          <radialGradient id="wax" cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="#FBE7A8" />
                            <stop offset="35%" stopColor="#EBC57F" />
                            <stop offset="100%" stopColor="#B07A3A" />
                          </radialGradient>
                          <radialGradient id="wax-inner" cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="#F6DB96" />
                            <stop offset="100%" stopColor="#C88E46" />
                          </radialGradient>
                        </defs>
                        <g fill="#C8924A">
                          {[
                            [60,10],[78,14],[93,25],[103,42],[106,60],[102,78],[90,94],[74,104],[56,108],[38,104],[22,94],[11,77],[8,59],[12,41],[24,25],[42,13],
                          ].map(([cx, cy], i) => (
                            <circle key={i} cx={cx} cy={cy} r="7" />
                          ))}
                        </g>
                        <circle cx="60" cy="60" r="44" fill="url(#wax)" />
                        <circle cx="60" cy="60" r="37" fill="none" stroke="#FBEAB4" strokeWidth="1.4" opacity="0.9" />
                        <circle cx="60" cy="60" r="33" fill="url(#wax-inner)" stroke="#A86C33" strokeWidth="1" opacity="0.55" />
                        <path d="M60 78 L56.5 74.5 C45 64.2 38 58 38 49.8 C38 43 43.1 38 49.7 38 C53.6 38 57.3 39.9 60 43 C62.7 39.9 66.4 38 70.3 38 C76.9 38 82 43 82 49.8 C82 58 75 64.2 63.5 74.5 Z" fill="#A96A31" opacity="0.35" transform="translate(1.2 1.4)" />
                        <path d="M60 78 L56.5 74.5 C45 64.2 38 58 38 49.8 C38 43 43.1 38 49.7 38 C53.6 38 57.3 39.9 60 43 C62.7 39.9 66.4 38 70.3 38 C76.9 38 82 43 82 49.8 C82 58 75 64.2 63.5 74.5 Z" fill="#F7E3A4" opacity="0.92" />
                      </svg>
                    </div>
                  </div>

                  <div
                    className={[
                      "absolute left-1/2 top-[73%] z-30 -translate-x-1/2 text-center",
                      reducedMotion ? "" : "transition-all duration-500",
                      isOpen ? "translate-y-2 opacity-0" : "opacity-100",
                    ].join(" ")}
                  >
                    <p className="font-hand text-[1.4rem] text-[#F6DDE4] sm:text-[1.75rem]">
                      <span className="text-[#F0C9D4]">Para: </span>{copy.hero.demoToName}
                    </p>
                  </div>

                  <span className={`pointer-events-none absolute left-[10%] top-[18%] z-10 text-[#E8899C] ${!reducedMotion && !isOpen ? "animate-pulse" : ""}`} aria-hidden="true">❀</span>
                  <span className={`pointer-events-none absolute right-[12%] top-[22%] z-10 text-sm text-[#E8899C] ${!reducedMotion && !isOpen ? "animate-pulse" : ""}`} aria-hidden="true">❀</span>
                </button>
              </div>
            </div>

            <p className="mt-3 text-center font-hand text-[1.45rem] text-[#891339] sm:text-2xl">
              {isOpen ? "Así se siente abrir una carta en Lacrada." : copy.hero.demoTap}
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
              {isOpen ? (
                <button type="button" onClick={closeEnvelope} className="font-semibold text-[#891339] underline decoration-[#E7C4CC] underline-offset-4 hover:text-[#5A0F24]">
                  Volver a cerrar
                </button>
              ) : (
                <button type="button" onClick={openEnvelope} className="font-semibold text-[#891339] underline decoration-[#E7C4CC] underline-offset-4 hover:text-[#5A0F24]">
                  Leer sin animación
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-[#67414B]">Desliza para crear la tuya</p>
          <a href="#crear" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B7C0] bg-[#FFFDF9] text-[#891339] shadow-sm transition-colors hover:bg-[#F7E5E6]" aria-label="Bajar a crear mi carta">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
