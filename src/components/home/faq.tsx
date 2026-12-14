import { copy } from "@/content/es";

export function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-24 border-t border-[#EADCDD] bg-[#FFF9FA] py-16 md:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-sm font-bold tracking-[0.14em] text-[#891339] uppercase">
            {copy.faq.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-4xl">
            {copy.faq.title}
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-[#67414B]">
            Si tienes otra duda, escrÃ­benos a{" "}
            <a
              href="mailto:lacradasoporte@gmail.com"
              className="font-semibold text-[#891339] underline decoration-[#E7C4CC] underline-offset-4"
            >
              lacradasoporte@gmail.com
            </a>
            .
          </p>
        </div>

        <div className="space-y-4">
          {copy.faq.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-[1.25rem] border border-[#EADCDD] bg-[#FFFDF9] px-6 py-1 shadow-[0_2px_8px_rgba(69,19,40,0.03)]"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold text-[#451328] marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F7E5E6] text-[#C81443] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="pb-5 pr-10 text-base leading-7 text-[#67414B]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

