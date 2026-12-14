import Link from "next/link";

type Section = {
  heading: string;
  body: string[];
  bullets?: string[];
};

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  updatedAt: string;
  sections: Section[];
};

export function LegalPage({ eyebrow, title, intro, updatedAt, sections }: Props) {
  return (
    <main className="flex-1 py-14 md:py-20">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-[#EADCDD] bg-white/90 p-8 shadow-[0_10px_30px_rgba(90,15,36,0.05)] sm:p-10">
          <p className="text-sm font-bold tracking-[0.14em] text-seal uppercase">{eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl leading-tight tracking-[-0.02em] text-wine sm:text-4xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-muted">{intro}</p>
          <p className="mt-3 text-sm text-ink-muted">Ãšltima actualizaciÃ³n: {updatedAt}</p>

          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl tracking-[-0.01em] text-wine">{section.heading}</h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((p) => (
                    <p key={p} className="text-base leading-7 text-ink-muted">
                      {p}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-ink-muted">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-[#EADCDD] pt-6">
            <p className="text-base leading-7 text-ink-muted">
              Si tienes una consulta, escrÃ­benos a{" "}
              <a href="mailto:lacradasoporte@gmail.com" className="font-semibold text-seal underline decoration-rose underline-offset-4">
                lacradasoporte@gmail.com
              </a>
              .
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8B7C0] px-7 py-3 text-base font-bold text-wine transition-colors hover:bg-rose-soft/50"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

