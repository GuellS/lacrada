"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { copy } from "@/content/es";

const navItems = [
  { href: "/plantillas", label: copy.nav.templates },
  { href: "/#como-funciona", label: copy.nav.howItWorks },
  { href: "/#precios", label: copy.nav.pricing },
  { href: "/#preguntas", label: copy.nav.faq },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#EADCDD] bg-[#FFFDF9]/95 backdrop-blur-md">
      <div className="section-shell flex min-h-[4rem] items-center justify-between gap-4 py-3 md:min-h-[4.5rem]">
        <Logo />

        <nav
          aria-label="Principal"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.96rem] font-medium text-[#67414B] transition-colors hover:text-[#451328]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/plantillas"
            className="hidden min-h-11 items-center justify-center rounded-full bg-[#C81443] px-5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(200,20,67,0.18)] transition-colors hover:bg-[#A10E35] sm:inline-flex"
          >
            {copy.nav.create}
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#D8C3C8] text-[#451328] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6 6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Menú móvil"
          className="border-t border-[#EADCDD] bg-[#FFFDF9] md:hidden"
        >
          <div className="section-shell flex flex-col py-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-2 py-3 text-base font-medium text-[#67414B] hover:bg-[#F7E5E6] hover:text-[#451328]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/plantillas"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[#C81443] px-5 text-base font-bold text-white"
              onClick={() => setOpen(false)}
            >
              {copy.nav.create}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
