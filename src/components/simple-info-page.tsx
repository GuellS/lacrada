import Link from "next/link";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SimpleInfoPage({ eyebrow, title, description }: Props) {
  return (
    <main className="flex-1 py-14 md:py-20">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-[#EADCDD] bg-white/85 p-8 shadow-[0_10px_30px_rgba(90,15,36,0.05)] sm:p-10">
          <p className="text-sm font-bold tracking-[0.14em] text-seal uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl leading-tight tracking-[-0.02em] text-wine sm:text-4xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-muted">{description}</p>
          <p className="mt-6 text-base leading-7 text-ink-muted">
            Si necesitas ayuda mientras tanto, escrÃ­benos a{" "}
            <a
              href="mailto:lacradasoporte@gmail.com"
              className="font-semibold text-seal underline decoration-rose underline-offset-4"
            >
              lacradasoporte@gmail.com
            </a>
            .
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8B7C0] px-7 py-3 text-base font-bold text-wine transition-colors hover:bg-rose-soft/50"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}

