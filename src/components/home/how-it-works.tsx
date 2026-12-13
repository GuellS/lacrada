import { copy } from "@/content/es";

const icons = [
  (
    <svg key="choose" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d="M4 5h7v7H4z" />
      <path d="M13 5h7v7h-7z" />
      <path d="M4 14h7v5H4z" />
      <path d="M13 14h7v5h-7z" />
    </svg>
  ),
  (
    <svg key="write" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  ),
  (
    <svg key="share" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d="M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7" />
      <path d="M12 3v12" />
      <path d="m8 7 4-4 4 4" />
    </svg>
  ),
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-24 border-y border-[#EADCDD] bg-[#FFF9FA] py-16 md:py-24">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.14em] text-[#891339] uppercase">
            {copy.howItWorks.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-4xl">
            {copy.howItWorks.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {copy.howItWorks.steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-[1.5rem] bg-[#FFFDF9] p-7 ring-1 ring-[#EADCDD]"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7E5E6] text-[#C81443]">
                  {icons[index]}
                </span>
                <span className="font-hand text-2xl text-[#891339]/45">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[1.6rem] leading-tight text-[#451328]">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-[#67414B]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
