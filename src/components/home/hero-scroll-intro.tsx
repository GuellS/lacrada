"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LetterSpace } from "@/components/home/letter-space";

gsap.registerPlugin(ScrollTrigger);

const MESSAGE = `Hoy celebro el tiempo que llevamos juntos y todo lo que hemos construido. Gracias por tu cariño, por tu paciencia y por hacer que mi vida se sienta más bonita contigo.

Quiero seguir eligiéndote, en los días fáciles y también en los que cuestan un poco más.`;

const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&h=1000&q=80",
    caption: "El día que todo empezó",
  },
  {
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&h=1000&q=80",
    caption: "Nuestro lugar favorito",
  },
  {
    src: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=800&h=1000&q=80",
    caption: "Una tarde que guardo",
  },
];

export function HeroScrollIntro() {
  const rootRef = useRef<HTMLDivElement>(null);

  const scrollToProgress = (p: number) => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const letter = root.querySelector<HTMLElement>('[data-scene="letter"]');
      letter?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }
    const rect = root.getBoundingClientRect();
    const start = window.scrollY + rect.top;
    const end = start + root.offsetHeight - window.innerHeight;
    const target = start + (end - start) * p;
    window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
  };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // La versión de escritorio no se inicializa en celular: ahí manda HeroMobile.
    if (window.matchMedia("(max-width: 639px)").matches) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;

    const ctx = gsap.context(() => {
      const q = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
      const cover = root.querySelector<HTMLElement>('[data-scene="cover"]');
      const letter = root.querySelector<HTMLElement>('[data-scene="letter"]');
      const photos = root.querySelector<HTMLElement>('[data-scene="photos"]');
      const finale = root.querySelector<HTMLElement>('[data-scene="finale"]');
      const envWrap = root.querySelector<HTMLElement>('[data-anim="envelope-wrap"]');
      const envFloat = root.querySelector<HTMLElement>('[data-anim="envelope-float"]');
      const flap = root.querySelector<HTMLElement>('[data-anim="flap"]');
      const seal = root.querySelector<HTMLElement>('[data-anim="seal"]');
      const burst = q('[data-anim="burst"]');
      const pops = q('[data-anim="pop"]');
      const coverHint = root.querySelector<HTMLElement>('[data-anim="cover-hint"]');
      const photoCards = q('[data-anim="photo-card"]');
      const glow = root.querySelector<HTMLElement>('[data-anim="glow"]');
      const sparkles = q('[data-anim="sparkle"]');

      if (reduce) {
        root.querySelector<HTMLElement>("[data-anim='pin']")?.style.setProperty("min-height", "auto");
        root.querySelector<HTMLElement>("[data-anim='stage']")?.style.setProperty("min-height", "auto");
        root.style.minHeight = "auto";
        const inner = root.querySelector<HTMLElement>("[data-anim='inner']");
        if (inner) {
          inner.style.minHeight = "auto";
          inner.style.height = "auto";
          inner.style.display = "flex";
          inner.style.flexDirection = "column";
          inner.style.alignItems = "stretch";
          inner.style.justifyContent = "flex-start";
          inner.style.paddingTop = "2rem";
          inner.style.paddingBottom = "2rem";
        }
        [cover, letter, photos, finale].forEach((el) => {
          if (!el) return;
          el.style.position = "relative";
          el.style.top = "auto";
          el.style.left = "auto";
          el.style.transform = "none";
          el.style.opacity = "1";
          el.style.visibility = "visible";
          el.style.margin = "0 auto";
          el.style.paddingTop = "2.5rem";
          el.style.paddingBottom = "2.5rem";
        });
        const scrollHint = root.querySelector<HTMLElement>("[data-anim='scroll-hint']");
        if (scrollHint) scrollHint.style.display = "none";
        gsap.set([cover, letter, photos, finale, envWrap, flap, seal, ...burst, ...pops, photoCards, glow, sparkles], { clearProps: "transform,opacity,visibility" });
        gsap.set(letter, { opacity: 1, visibility: "visible" });
        gsap.set(photos, { opacity: 1, visibility: "visible" });
        gsap.set(finale, { opacity: 1, visibility: "visible" });
        gsap.set(photoCards, { opacity: 1, visibility: "visible" });
        if (seal) { seal.style.opacity = "1"; seal.style.transform = ""; }
        burst.forEach((b) => { b.style.opacity = "0"; });
        pops.forEach((p) => { p.style.opacity = "0"; });
        return;
      }

      gsap.set(cover, { autoAlpha: 1, y: 0 });
      gsap.set(letter, { autoAlpha: 0, y: 60 });
      gsap.set(photos, { autoAlpha: 0, y: 60 });
      gsap.set(finale, { autoAlpha: 0, y: 50 });
      gsap.set(envWrap, { rotateX: 16, rotateY: -14, rotateZ: -4, scale: mobile ? 0.84 : 0.92, transformPerspective: 1600 });
      gsap.set(envFloat, { y: 0 });
      gsap.set(flap, { rotateX: 0, transformOrigin: "top center", transformPerspective: 1200 });
      gsap.set(seal, { opacity: 1, scale: 1 });
      gsap.set(burst, { opacity: 0, scale: 0.4, x: 0, y: 0 });
      gsap.set(pops, { opacity: 0, scale: 0.3, x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0 });

      gsap.set(photoCards, { opacity: 0, y: 70, rotateX: 18, z: -120, transformPerspective: 1200 });
      gsap.set(glow, { opacity: 0.55, scale: 0.9 });
      gsap.set(sparkles, { opacity: 0.2, scale: 0.7 });

      gsap.to(envFloat, { y: mobile ? -8 : -12, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(sparkles, { opacity: 0.8, scale: 1, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.15 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          pin: root.querySelector<HTMLElement>('[data-anim="pin"]'),
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1) Cover: envelope 3D turn
      tl.to(envWrap, { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, duration: 0.1, ease: "power2.out" }, 0);
      tl.to(glow, { opacity: 0.95, scale: 1.15, duration: 0.1 }, 0);

      // 2) Seal pops and flap opens
      tl.to(coverHint, { autoAlpha: 0, y: -10, duration: 0.04 }, 0.12);
      tl.to(seal, { scale: 1.25, duration: 0.03, ease: "power2.out" }, 0.14);
      tl.to(seal, { scale: 0, opacity: 0, duration: 0.05, ease: "power3.in" }, 0.17);
      tl.to(
        burst,
        {
          opacity: 1,
          scale: 1,
          x: (i: number) => Math.cos((i / burst.length) * Math.PI * 2) * (38 + (i % 3) * 14),
          y: (i: number) => Math.sin((i / burst.length) * Math.PI * 2) * (38 + (i % 3) * 14),
          duration: 0.07,
          ease: "power2.out",
          stagger: 0.002,
        },
        0.17,
      );
      tl.to(burst, { opacity: 0, scale: 0.2, duration: 0.08, ease: "power1.in" }, 0.23);
      tl.to(flap, { rotateX: 178, duration: 0.12, ease: "power2.inOut" }, 0.2);

      // 2b) When opened: details pop out from inside the envelope toward the screen in 3D
      tl.fromTo(
        pops,
        { opacity: 0, scale: 0.2, x: 0, y: 20, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0 },
        {
          opacity: 1,
          scale: (i: number) => 1 + (i % 3) * 0.3,
          x: (i: number) => Math.cos((i / pops.length) * Math.PI * 2 - Math.PI / 2) * (60 + (i % 4) * 24),
          y: (i: number) => Math.sin((i / pops.length) * Math.PI * 2 - Math.PI / 2) * (45 + (i % 3) * 16) - 70,
          z: (i: number) => 120 + (i % 5) * 45,
          rotateX: (i: number) => (i % 2 === 0 ? 1 : -1) * (45 + i * 10),
          rotateY: (i: number) => (i % 2 === 0 ? -1 : 1) * (35 + i * 12),
          rotateZ: (i: number) => (i % 2 === 0 ? 1 : -1) * (35 + i * 16),
          duration: 0.1,
          ease: "power3.out",
          stagger: 0.003,
        },
        0.24,
      );
      tl.to(
        pops,
        {
          scale: (i: number) => 1.9 + (i % 3) * 0.3,
          z: (i: number) => 260 + (i % 5) * 40,
          y: (i: number) => Math.sin((i / pops.length) * Math.PI * 2 - Math.PI / 2) * (45 + (i % 3) * 16) - 20,
          opacity: 0,
          duration: 0.12,
          ease: "power2.in",
          stagger: 0.002,
        },
        0.34,
      );

      // 3) Cover exits, letter enters (no overlap)
      tl.to(cover, { autoAlpha: 0, y: -70, scale: 0.96, duration: 0.1, ease: "power2.in" }, 0.33);
      tl.to(letter, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" }, 0.38);

      // 4) Letter exits, photos enter
      tl.to(letter, { autoAlpha: 0, y: -60, duration: 0.08, ease: "power2.in" }, 0.58);
      tl.to(photos, { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.62);
      tl.to(photoCards[0], { opacity: 1, y: 0, rotateX: 0, z: 0, duration: 0.1, ease: "power2.out" }, 0.66);
      tl.to(photoCards[1], { opacity: 1, y: 0, rotateX: 0, z: 0, duration: 0.1, ease: "power2.out" }, 0.72);
      tl.to(photoCards[2], { opacity: 1, y: 0, rotateX: 0, z: 0, duration: 0.1, ease: "power2.out" }, 0.78);

      // 5) Photos exit, finale enters
      tl.to(photos, { autoAlpha: 0, y: -50, duration: 0.08, ease: "power2.in" }, 0.88);
      tl.to(finale, { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.92);
      tl.to(glow, { opacity: 1, scale: 1.25, duration: 0.08 }, 0.92);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative min-h-[420svh] bg-[#FFF7F0] max-sm:hidden md:min-h-[520svh]">
      <div data-anim="stage" className="min-h-[420svh] md:min-h-[520svh]">
        <div data-anim="pin" className="relative min-h-[100svh] overflow-hidden">
          <LetterSpace rootRef={rootRef} />

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
            <div data-anim="glow" className="absolute left-1/2 top-[48%] h-[75vmin] w-[75vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(244,206,216,0.95)_0%,_rgba(255,227,210,0.45)_35%,_rgba(255,247,240,0)_72%)]" />
            <div className="absolute left-[10%] top-[12%] h-40 w-40 rounded-full bg-[#F3D8C8]/50 blur-3xl" />
            <div className="absolute right-[8%] bottom-[16%] h-48 w-48 rounded-full bg-[#F0CFD8]/50 blur-3xl" />
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                data-anim="sparkle"
                className="absolute h-1.5 w-1.5 rounded-full bg-[#F6DFA0] shadow-[0_0_10px_rgba(246,223,160,0.9)]"
                style={{ left: `${8 + i * 9}%`, top: `${14 + (i % 5) * 16}%` }}
              />
            ))}
          </div>

          <div data-anim="inner" className="section-shell relative z-10 flex min-h-[100svh] items-center justify-center py-10">
            {/* SCENE 1: COVER */}
            <div data-scene="cover" className="absolute inset-x-0 top-[47%] mx-auto w-full max-w-4xl -translate-y-1/2 px-4 text-center max-sm:top-0 max-sm:flex max-sm:h-full max-sm:translate-y-0 max-sm:flex-col max-sm:items-center max-sm:justify-center short-landscape:top-0 short-landscape:flex short-landscape:h-full short-landscape:translate-y-0 short-landscape:flex-col short-landscape:items-center short-landscape:justify-center sm:top-1/2 sm:px-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[125%] w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,248,239,0.94)_0%,rgba(255,248,239,0.78)_40%,rgba(255,248,239,0)_70%)] short-landscape:hidden sm:hidden max-sm:block"
              />
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#891339] uppercase short-landscape:text-[9px] sm:text-sm">Tienes una página esperándote</p>
              <div className="mx-auto mt-3 w-full max-w-[19rem] short-landscape:mt-1 short-landscape:max-w-[13rem] sm:mt-7 sm:max-w-[28rem]">
                <div data-anim="envelope-wrap" className="relative mx-auto w-full will-change-transform" style={{ transformStyle: "preserve-3d" }}>
                  <div data-anim="envelope-float" className="relative" style={{ transformStyle: "preserve-3d" }}>
                    <div className="relative mx-auto aspect-[1.65/1] w-full">
                      <div className="absolute inset-0 rounded-[6px] bg-[#7A1233] shadow-[0_28px_50px_rgba(69,19,40,0.28)]" />
                      <div className="absolute inset-[10px] rounded-[4px] border border-[#D9AE62]/35" aria-hidden="true" />
                      <div className="absolute left-[3%] right-[3%] top-[10%] h-[46%] rounded-[4px] bg-[linear-gradient(180deg,#F4E3E7_0%,#E7CDD5_100%)] opacity-95" />
                      <div className="absolute inset-0 z-20 overflow-hidden rounded-[6px]">
                        <svg viewBox="0 0 400 242" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                          <defs>
                            <linearGradient id="il" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#7A1233" /><stop offset="100%" stopColor="#660F2D" /></linearGradient>
                            <linearGradient id="ir" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A52A4A" /><stop offset="100%" stopColor="#761431" /></linearGradient>
                            <linearGradient id="ib" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8B1839" /><stop offset="100%" stopColor="#70122E" /></linearGradient>
                          </defs>
                          <path d="M0 0 L200 145 L0 242 Z" fill="url(#il)" />
                          <path d="M400 0 L200 145 L400 242 Z" fill="url(#ir)" />
                          <path d="M0 242 L200 132 L400 242 Z" fill="url(#ib)" />
                          <path d="M0 0 L200 145 L400 0" fill="none" stroke="#D9AE62" strokeWidth="1.2" opacity="0.55" />
                          <path d="M0 242 L200 132 L400 242" fill="none" stroke="#D9AE62" strokeWidth="1.2" opacity="0.45" />
                        </svg>
                      </div>
                      <div data-anim="flap" className="absolute inset-x-0 top-0 z-30 origin-top" style={{ transformStyle: "preserve-3d" }}>
                        <svg viewBox="0 0 400 170" className="block h-auto w-full drop-shadow-[0_8px_10px_rgba(0,0,0,0.18)]" preserveAspectRatio="none" aria-hidden="true">
                          <defs><linearGradient id="iflap" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B1425E" /><stop offset="100%" stopColor="#8A183A" /></linearGradient></defs>
                          <path d="M3 3 L200 160 L397 3 Q397 0 394 0 L6 0 Q3 0 3 3 Z" fill="url(#iflap)" stroke="#D9AE62" strokeWidth="1" />
                          <path d="M30 14 L200 140 L370 14" fill="none" stroke="#F6DFA0" strokeWidth="0.9" opacity="0.55" />
                        </svg>

                        <div data-anim="seal" className="absolute left-1/2 top-[88%] z-40 -translate-x-1/2 -translate-y-1/2">
                          <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-[0_10px_14px_rgba(50,20,10,0.35)] sm:h-16 sm:w-16" aria-hidden="true">
                            <defs>
                              <radialGradient id="heart3d" cx="35%" cy="30%" r="75%">
                                <stop offset="0%" stopColor="#FBE7A8" />
                                <stop offset="35%" stopColor="#F0C86A" />
                                <stop offset="100%" stopColor="#B07A3A" />
                              </radialGradient>
                              <radialGradient id="heart3dInner" cx="35%" cy="30%" r="75%">
                                <stop offset="0%" stopColor="#FFF3C4" />
                                <stop offset="100%" stopColor="#D89A4A" />
                              </radialGradient>
                            </defs>
                            <path d="M32 54C14 41 7 31 7 21.5 7 13.5 13.2 8 20.5 8c4.5 0 8.5 2.1 11.5 5.6C35 10.1 39 8 43.5 8 50.8 8 57 13.5 57 21.5 57 31 50 41 32 54Z" fill="url(#heart3d)" />
                            <path d="M32 49C17.5 38.5 11.5 30 11.5 22.2c0-5.9 4.5-10 9.8-10 3.6 0 6.9 1.8 9.2 4.8l1.5 1.9 1.5-1.9c2.3-3 5.6-4.8 9.2-4.8 5.3 0 9.8 4.1 9.8 10 0 7.8-6 16.3-20.5 26.8Z" fill="url(#heart3dInner)" opacity="0.55" />
                            <path d="M20 14c-3.6 0-6.5 2.8-6.5 7 0 2 .7 4.1 2.2 6.4" fill="none" stroke="#FFF6CF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
                          </svg>
                        </div>
                        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[88%] z-50">
                          {Array.from({ length: 14 }).map((_, i) => (
                            <span
                              key={`d${i}`}
                              data-anim="burst"
                              className="absolute h-2 w-2 rounded-full bg-[#F6DFA0] shadow-[0_0_10px_rgba(246,223,160,1)]"
                              style={{ width: i % 3 === 0 ? 10 : 7, height: i % 3 === 0 ? 10 : 7, marginLeft: -4, marginTop: -4 }}
                            />
                          ))}
                        </div>
                      </div>

                      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[28%] z-[60]" style={{ perspective: 900, transformStyle: "preserve-3d" }}>
                        {[
                          { t: "❤", c: "#E2556F", s: 22 },
                          { t: "❤", c: "#C81442", s: 18 },
                          { t: "❤", c: "#F0A3B8", s: 20 },
                          { t: "❤", c: "#D94B6A", s: 16 },
                          { t: "✦", c: "#F3D27A", s: 18 },
                          { t: "✦", c: "#EBC57F", s: 14 },
                          { t: "❤", c: "#E86A86", s: 15 },
                        ].map((p, i) => (
                          <span
                            key={`h${i}`}
                            data-anim="pop"
                            className="absolute left-0 top-0"
                            style={{ marginLeft: -p.s / 2, marginTop: -p.s / 2, fontSize: p.s, color: p.c, textShadow: "0 8px 14px rgba(69,19,40,0.18)" }}
                          >
                            {p.t}
                          </span>
                        ))}
                        {[
                          { c: "#F0C86A", w: 7, h: 22, r: -25 },
                          { c: "#E2556F", w: 7, h: 18, r: 20 },
                          { c: "#F6DFA0", w: 6, h: 24, r: 45 },
                          { c: "#D88AA0", w: 7, h: 20, r: -50 },
                          { c: "#EBC57F", w: 6, h: 16, r: 15 },
                          { c: "#C81442", w: 7, h: 18, r: -10 },
                          { c: "#F3C9D6", w: 6, h: 20, r: 35 },
                          { c: "#F0C86A", w: 7, h: 16, r: -35 },
                          { c: "#FFD9E3", w: 6, h: 22, r: 60 },
                        ].map((p, i) => (
                          <span
                            key={`c${i}`}
                            data-anim="pop"
                            className="absolute left-0 top-0 rounded-[2px]"
                            style={{ width: p.w, height: p.h, marginLeft: -p.w / 2, marginTop: -p.h / 2, backgroundColor: p.c, transform: `rotate(${p.r}deg)`, boxShadow: "0 6px 10px rgba(69,19,40,0.12)" }}
                          />
                        ))}
                      </div>

                      <div className="absolute left-1/2 top-[72%] z-30 -translate-x-1/2 text-center">
                        <p className="font-hand text-[1.2rem] text-[#F6DDE4] sm:text-2xl">Para: Sofi</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 font-hand text-lg text-[#891339] short-landscape:mt-2 short-landscape:text-base sm:mt-6 sm:text-2xl">Mi persona favorita</p>
              <p className="mx-auto mt-2 max-w-[18rem] font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-[#451328] short-landscape:mt-1 short-landscape:max-w-[26rem] short-landscape:text-base sm:mt-3 sm:max-w-lg sm:text-3xl">
                Una historia que sigo eligiendo, todos los días.
              </p>
              <div data-anim="cover-hint" className="mt-4 flex flex-col items-center gap-2 short-landscape:mt-1 sm:mt-7">
                <button type="button" onClick={() => scrollToProgress(0.4)} className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#C81442] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(200,20,66,0.22)] transition-colors hover:bg-[#A10E35] short-landscape:min-h-[40px] short-landscape:py-2 short-landscape:text-xs sm:min-h-[52px] sm:px-8 sm:text-base">
                  Abrir mi página
                </button>
                <p data-anim="scroll-hint" className="text-[11px] text-[#8A6A73] short-landscape:hidden sm:text-sm">o desliza para abrir</p>
              </div>
            </div>

            {/* SCENE 2: LETTER */}
            <div data-scene="letter" className="absolute inset-x-0 top-1/2 mx-auto w-full max-w-2xl -translate-y-1/2 px-4 max-sm:top-0 max-sm:flex max-sm:h-full max-sm:translate-y-0 max-sm:items-center max-sm:justify-center short-landscape:top-0 short-landscape:flex short-landscape:h-full short-landscape:translate-y-0 short-landscape:items-center short-landscape:justify-center sm:px-5">
              <div className="mx-auto max-w-xl rounded-[1.5rem] border border-[#ECDDD8] bg-[#FFFDF9]/95 p-4 shadow-[0_20px_50px_rgba(69,19,40,0.12)] short-landscape:p-3 sm:rounded-[1.75rem] sm:p-8">
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#891339] uppercase sm:text-sm">Una página hecha para Sofi</p>
                <h2 className="mt-2 font-display text-2xl leading-tight tracking-[-0.02em] text-[#451328] short-landscape:mt-1 short-landscape:text-lg sm:mt-3 sm:text-4xl">Un año más contigo</h2>
                <p className="mt-1.5 font-hand text-base text-[#891339] short-landscape:mt-1 short-landscape:text-sm sm:mt-2 sm:text-2xl">Juntos desde el 14 de febrero de 2022</p>
                <div className="mt-3 space-y-3 text-[0.86rem] leading-[1.6] text-[#4A3038] short-landscape:mt-2 short-landscape:text-[0.72rem] short-landscape:leading-[1.45] sm:mt-6 sm:space-y-4 sm:text-[1.02rem] sm:leading-8">
                  {MESSAGE.split("\n\n").map((p) => <p key={p}>{p}</p>)}
                </div>
                <p className="mt-4 font-hand text-lg text-[#891339] short-landscape:mt-2 short-landscape:text-base sm:mt-6 sm:text-3xl">Con todo mi amor, Santy</p>
              </div>
            </div>

            {/* SCENE 3: PHOTOS */}
            <div data-scene="photos" className="absolute inset-x-0 top-[24%] mx-auto w-full max-w-5xl -translate-y-1/2 px-4 sm:px-5">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold tracking-[0.14em] text-[#891339] uppercase sm:text-sm">Recuerdos</p>
                <h2 className="mt-2 font-display text-2xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-4xl">Pedacitos de nuestra vida</h2>
              </div>
              <div className="mx-auto mt-3 grid max-w-4xl grid-cols-3 gap-2 sm:mt-5 sm:gap-4">
                {PHOTOS.map((photo, i) => (
                  <figure key={photo.caption} data-anim="photo-card" className="overflow-hidden rounded-[1rem] border border-[#EADCDD] bg-[#FFFDF9] shadow-[0_14px_30px_rgba(69,19,40,0.10)] sm:rounded-[1.5rem]" style={{ transformStyle: "preserve-3d" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt={photo.caption} className="aspect-[4/4.8] w-full object-cover sm:aspect-[4/4.6]" loading={i === 0 ? "eager" : "lazy"} />
                    <figcaption className="px-2 py-2 text-center font-hand text-sm leading-tight text-[#5A0F24] sm:px-3 sm:py-3 sm:text-xl">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* SCENE 4: FINALE */}
            <div data-scene="finale" className="absolute inset-x-0 top-1/2 mx-auto w-full max-w-2xl -translate-y-1/2 px-5 text-center">
              <p className="font-hand text-2xl text-[#891339] sm:text-3xl">Con todo mi amor, Santy</p>
              <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-4xl">
                Gracias por llegar hasta aquí.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-base leading-7 text-[#67414B] sm:text-lg sm:leading-8">
                Esta página se queda contigo.
              </p>
              <Link href="/plantillas" className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#C81442] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(200,20,66,0.22)] transition-colors hover:bg-[#A10E35] sm:min-h-[52px] sm:px-8 sm:text-base">
                Crear mi carta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


