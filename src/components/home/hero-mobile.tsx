"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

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

const BURST = [
  { symbol: "❤", color: "#E2556F", tx: -62, ty: -74, size: 18 },
  { symbol: "❤", color: "#C81442", tx: 54, ty: -86, size: 14 },
  { symbol: "✦", color: "#F0C86A", tx: -38, ty: -104, size: 14 },
  { symbol: "❤", color: "#F0A3B8", tx: 78, ty: -48, size: 16 },
  { symbol: "✦", color: "#F6DFA0", tx: -84, ty: -40, size: 12 },
  { symbol: "❤", color: "#E86A86", tx: 24, ty: -112, size: 12 },
  { symbol: "✦", color: "#EBC57F", tx: 96, ty: -18, size: 10 },
  { symbol: "❤", color: "#D94B6A", tx: -104, ty: -12, size: 12 },
];

export function HeroMobile() {
  const rootRef = useRef<HTMLElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const photosRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [showCta, setShowCta] = useState(false);

  // Progreso de lectura + CTA flotante (solo mientras el inicio está en pantalla).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const total = Math.max(1, root.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const finale = finaleRef.current?.getBoundingClientRect();
      const atFinale = !!finale && finale.top < window.innerHeight * 0.7;
      const show = -rect.top > window.innerHeight * 0.55 && rect.bottom > window.innerHeight * 0.35 && !atFinale;
      setShowCta((prev) => (prev === show ? prev : show));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Aparición de bloques al entrar en pantalla.
  useEffect(() => {
    const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? []);
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.setAttribute("data-inview", "true"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-inview", "true");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (ref: RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openLetter = () => {
    setOpened(true);
    window.setTimeout(() => goTo(letterRef), 700);
  };

  const onCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / (el.scrollWidth / PHOTOS.length));
    setActivePhoto(Math.min(PHOTOS.length - 1, Math.max(0, index)));
  };

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-[#FFF7F0] sm:hidden">
      {/* Progreso de lectura */}
      <div className="sticky top-[4.25rem] z-30 h-[3px] bg-[#EADCDD]/70">
        <div ref={barRef} className="h-full origin-left bg-[linear-gradient(90deg,#891339,#EBC57F)]" style={{ transform: "scaleX(0)" }} />
      </div>

      {/* Fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[6%] h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,206,216,0.85)_0%,rgba(255,231,214,0.35)_45%,rgba(255,247,240,0)_72%)]" />
        <div className="absolute -left-16 top-[42%] h-56 w-56 rounded-full bg-[#F3D8C8]/50 blur-3xl" />
        <div className="absolute -right-14 top-[64%] h-60 w-60 rounded-full bg-[#F0CFD8]/45 blur-3xl" />
        <span className="font-display absolute left-1/2 top-[2%] -translate-x-1/2 whitespace-nowrap text-[5.5rem] leading-none text-[#8B1538]/[0.06]">para ti</span>
        <span className="font-display absolute bottom-[2%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[5.5rem] leading-none text-[#8B1538]/[0.06]">con amor</span>
      </div>

      {/* 1. SOBRE */}
      <div className="relative z-10 flex min-h-[calc(100svh-4.75rem)] flex-col items-center justify-center px-5 pb-10 pt-4 text-center">
        <p data-reveal className="mobile-reveal text-[11px] font-bold tracking-[0.16em] text-[#891339] uppercase">
          Tienes una página esperándote
        </p>

        <button
          type="button"
          onClick={openLetter}
          aria-expanded={opened}
          aria-label={opened ? "Ver la carta" : "Abrir la carta"}
          className="group mt-5 block w-full max-w-[21rem] cursor-pointer rounded-[10px] outline-none focus-visible:ring-4 focus-visible:ring-[#C81442]/25"
        >
          <div className="relative mx-auto aspect-[1.6/1] w-full" style={{ perspective: 1000 }}>
            {/* cuerpo */}
            <div className="absolute inset-0 rounded-[8px] bg-[linear-gradient(160deg,#8B1839_0%,#7A1233_55%,#660F2D_100%)] shadow-[0_26px_45px_rgba(69,19,40,0.30)]" />
            <div className="absolute inset-[9px] rounded-[5px] border border-[#D9AE62]/40" aria-hidden="true" />

            {/* papel interior */}
            <div
              className={`absolute inset-x-[8%] top-[12%] h-[52%] rounded-[5px] bg-[linear-gradient(180deg,#FFFDF9_0%,#F7E6E9_100%)] shadow-[inset_0_2px_6px_rgba(69,19,40,0.08)] transition-transform duration-700 ease-out ${opened ? "-translate-y-2" : ""}`}
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 z-20 h-[62%] overflow-hidden rounded-b-[8px]" aria-hidden="true">
              <svg viewBox="0 0 400 242" className="h-full w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="m-il" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#8B1839" /><stop offset="100%" stopColor="#70122E" /></linearGradient>
                  <linearGradient id="m-ir" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A52A4A" /><stop offset="100%" stopColor="#7A1533" /></linearGradient>
                </defs>
                <path d="M0 242 200 118 400 242Z" fill="url(#m-il)" />
                <path d="M0 242 200 118 400 242" fill="none" stroke="#D9AE62" strokeWidth="1.1" opacity="0.5" />
                <path d="M0 100 200 190 400 100 400 242 0 242Z" fill="url(#m-ir)" opacity="0.55" />
              </svg>
            </div>

            {/* solapa */}
            <div
              className="absolute inset-x-0 top-0 z-30 origin-top transition-transform duration-[900ms] ease-[cubic-bezier(0.34,1.2,0.64,1)]"
              style={{ transform: opened ? "rotateX(-165deg)" : "rotateX(0deg)", transformStyle: "preserve-3d" }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 400 170" className="block h-auto w-full drop-shadow-[0_10px_12px_rgba(60,10,30,0.22)]" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="m-flap" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B1425E" /><stop offset="100%" stopColor="#8A183A" /></linearGradient>
                </defs>
                <path d="M3 3 200 162 397 3Q397 0 394 0L6 0Q3 0 3 3Z" fill="url(#m-flap)" stroke="#D9AE62" strokeWidth="1" />
                <path d="M32 14 200 140 368 14" fill="none" stroke="#F6DFA0" strokeWidth="0.9" opacity="0.55" />
              </svg>

              {/* sello corazón 3D */}
              <div
                className={`absolute left-1/2 top-[88%] z-40 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${opened ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
              >
                <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_12px_16px_rgba(50,20,10,0.4)]" aria-hidden="true">
                  <defs>
                    <radialGradient id="m-heart" cx="35%" cy="30%" r="75%">
                      <stop offset="0%" stopColor="#FBE7A8" />
                      <stop offset="35%" stopColor="#F0C86A" />
                      <stop offset="100%" stopColor="#B07A3A" />
                    </radialGradient>
                    <radialGradient id="m-heart-in" cx="35%" cy="30%" r="75%">
                      <stop offset="0%" stopColor="#FFF3C4" />
                      <stop offset="100%" stopColor="#D89A4A" />
                    </radialGradient>
                  </defs>
                  <path d="M32 54C14 41 7 31 7 21.5 7 13.5 13.2 8 20.5 8c4.5 0 8.5 2.1 11.5 5.6C35 10.1 39 8 43.5 8 50.8 8 57 13.5 57 21.5 57 31 50 41 32 54Z" fill="url(#m-heart)" />
                  <path d="M32 49C17.5 38.5 11.5 30 11.5 22.2c0-5.9 4.5-10 9.8-10 3.6 0 6.9 1.8 9.2 4.8l1.5 1.9 1.5-1.9c2.3-3 5.6-4.8 9.2-4.8 5.3 0 9.8 4.1 9.8 10 0 7.8-6 16.3-20.5 26.8Z" fill="url(#m-heart-in)" opacity="0.55" />
                  <path d="M20 14c-3.6 0-6.5 2.8-6.5 7 0 2 .7 4.1 2.2 6.4" fill="none" stroke="#FFF6CF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
                </svg>
              </div>
            </div>

            {/* destinatario */}
            <p className="font-hand absolute inset-x-0 bottom-[13%] z-20 text-[1.45rem] text-[#F6DDE4]">Para: Sofi</p>

            {/* explosión al abrir */}
            {opened && (
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[70%] z-50">
                {BURST.map((b, i) => (
                  <span
                    key={i}
                    className="mobile-burst absolute left-0 top-0 motion-reduce:hidden"
                    style={
                      {
                        "--tx": `${b.tx}px`,
                        "--ty": `${b.ty}px`,
                        fontSize: b.size,
                        color: b.color,
                        animationDelay: `${i * 30}ms`,
                      } as CSSProperties
                    }
                  >
                    {b.symbol}
                  </span>
                ))}
              </div>
            )}
          </div>
        </button>

        <p data-reveal className="mobile-reveal mt-5 font-hand text-xl text-[#891339]">Mi persona favorita</p>
        <p data-reveal className="mobile-reveal mx-auto mt-1.5 max-w-[19rem] font-display text-[1.45rem] leading-[1.15] tracking-[-0.02em] text-[#451328]">
          Una historia que sigo eligiendo, todos los días.
        </p>

        <button
          type="button"
          onClick={openLetter}
          className="mt-6 inline-flex min-h-[50px] w-full max-w-[19rem] items-center justify-center rounded-full bg-[#C81442] px-7 text-[0.95rem] font-bold text-white shadow-[0_12px_26px_rgba(200,20,66,0.26)] transition-transform active:scale-[0.98]"
        >
          {opened ? "Ver la carta" : "Abrir la carta"}
        </button>
        <p className="mt-3 text-[11px] text-[#8A6A73]">{opened ? "Abriéndola para ti…" : "Toca el sobre o desliza para leerla"}</p>
      </div>

      {/* 2. CARTA */}
      <div ref={letterRef} className="relative z-10 flex min-h-[calc(100svh-4.75rem)] scroll-mt-[4.75rem] flex-col justify-center px-5 pb-24 pt-6">
        <article data-reveal className="mobile-reveal mx-auto max-w-md overflow-hidden rounded-[1.6rem] border border-[#ECDDD8] bg-[#FFFDF9] shadow-[0_22px_50px_rgba(69,19,40,0.13)]">
          <div className="h-1.5 bg-[linear-gradient(90deg,#891339,#C81442,#EBC57F)]" />
          <div className="p-5">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#891339] uppercase">Una página hecha para Sofi</p>
            <h2 className="mt-2 font-display text-[1.7rem] leading-tight tracking-[-0.02em] text-[#451328]">Un año más contigo</h2>
            <p className="mt-1 font-hand text-base text-[#891339]">Juntos desde el 14 de febrero de 2022</p>
            <div className="mt-4 space-y-3 text-[0.92rem] leading-[1.7] text-[#4A3038]">
              {MESSAGE.split("\n\n").map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-5 font-hand text-xl text-[#891339]">Con todo mi amor, Santy</p>
          </div>
        </article>

        <div className="mx-auto mt-6 flex max-w-md flex-col items-center">
          <button
            type="button"
            onClick={() => goTo(photosRef)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#C81442]/30 bg-[#FFFDF9] px-6 text-sm font-bold text-[#891339] shadow-[0_8px_20px_rgba(69,19,40,0.08)] active:scale-[0.98]"
          >
            Ver nuestros recuerdos
          </button>
          <p className="mt-2 text-[11px] text-[#8A6A73]">Sigue deslizando</p>
        </div>
      </div>

      {/* 3. RECUERDOS */}
      <div ref={photosRef} className="relative z-10 flex min-h-[calc(100svh-4.75rem)] scroll-mt-[4.75rem] flex-col justify-center pb-24 pt-4">
        <div data-reveal className="mobile-reveal px-5 text-center">
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#891339] uppercase">Recuerdos</p>
          <h2 className="mx-auto mt-2 max-w-[18rem] font-display text-2xl leading-tight tracking-[-0.02em] text-[#451328]">
            Pedacitos de nuestra vida
          </h2>
          <p className="mt-2 text-xs text-[#8A6A73]">Desliza las fotos</p>
        </div>

        <div
          ref={carouselRef}
          onScroll={onCarouselScroll}
          className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PHOTOS.map((photo, i) => (
            <figure
              key={photo.caption}
              data-reveal
              className="mobile-reveal w-[78%] shrink-0 snap-center overflow-hidden rounded-[1.2rem] border border-[#EADCDD] bg-[#FFFDF9] shadow-[0_16px_32px_rgba(69,19,40,0.12)]"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.caption} className="aspect-[4/4.6] w-full object-cover" loading={i === 0 ? "eager" : "lazy"} />
              <figcaption className="px-3 py-3 text-center font-hand text-base leading-tight text-[#5A0F24]">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          {PHOTOS.map((photo, i) => (
            <span
              key={photo.caption}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === activePhoto ? "w-6 bg-[#C81442]" : "w-1.5 bg-[#D9C2C8]"}`}
              aria-hidden="true"
            />
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center">
          <button
            type="button"
            onClick={() => goTo(finaleRef)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#C81442]/30 bg-[#FFFDF9] px-6 text-sm font-bold text-[#891339] shadow-[0_8px_20px_rgba(69,19,40,0.08)] active:scale-[0.98]"
          >
            Llegar al final
          </button>
          <p className="mt-2 text-[11px] text-[#8A6A73]">Último paso</p>
        </div>
      </div>

      {/* 4. FINAL */}
      <div ref={finaleRef} className="relative z-10 flex min-h-[calc(100svh-4.75rem)] scroll-mt-[4.75rem] flex-col items-center justify-center px-5 pb-28 pt-6 text-center">
        <p data-reveal className="mobile-reveal font-hand text-2xl text-[#891339]">Con todo mi amor, Santy</p>
        <h2 data-reveal className="mobile-reveal mx-auto mt-2 max-w-[20rem] font-display text-[2rem] leading-[1.1] tracking-[-0.02em] text-[#451328]">
          Gracias por llegar hasta aquí.
        </h2>
        <p data-reveal className="mobile-reveal mx-auto mt-3 max-w-[18rem] text-[0.95rem] leading-7 text-[#67414B]">
          Esta página se queda contigo. La próxima la escribes tú.
        </p>

        <div data-reveal className="mobile-reveal mt-6 w-full max-w-[20rem]">
          <Link
            href="/plantillas"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#C81442] px-7 text-base font-bold text-white shadow-[0_14px_30px_rgba(200,20,66,0.26)] transition-transform active:scale-[0.98]"
          >
            Crear mi carta
          </Link>
          <p className="mt-3 text-[12px] leading-5 text-[#8A6A73]">
            Desde <strong className="text-[#451328]">US$4,99</strong> · Quien la recibe la abre gratis
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 text-[13px] font-semibold text-[#891339]">
            <Link href="/plantillas" className="underline-offset-4 hover:underline">Ver plantillas</Link>
            <span className="text-[#D9C2C8]" aria-hidden="true">·</span>
            <Link href="/#como-funciona" className="underline-offset-4 hover:underline">Cómo funciona</Link>
          </div>
        </div>
      </div>

      {/* CTA flotante */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 sm:hidden ${
          showCta ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-md items-center gap-3 rounded-full border border-[#E9CFD5] bg-[#FFFDF9]/95 p-1.5 pl-4 shadow-[0_14px_34px_rgba(69,19,40,0.20)] backdrop-blur">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[11px] font-semibold text-[#67414B]">Crea la tuya hoy</p>
            <p className="text-[13px] font-bold text-[#451328]">Desde US$4,99</p>
          </div>
          <Link
            href="/plantillas"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#C81442] px-5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(200,20,66,0.24)]"
          >
            Crear mi carta
          </Link>
        </div>
      </div>
    </section>
  );
}
