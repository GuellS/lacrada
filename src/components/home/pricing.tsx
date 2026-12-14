import Link from "next/link";
import { copy } from "@/content/es";
import { formatCop, formatUsd, getVisiblePlans } from "@/config/pricing";

export function Pricing() {
  const plans = getVisiblePlans();
  return (
    <section id="precios" className="scroll-mt-24 py-16 md:py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-[0.14em] text-[#891339] uppercase">
            {copy.pricing.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-4xl">
            {copy.pricing.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-[#67414B]">
            {copy.pricing.subtitle}
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 lg:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={[
                "relative flex flex-col rounded-[1.75rem] p-7 sm:p-8",
                plan.highlighted
                  ? "border-2 border-[#EBC57F] bg-[#FFFDF9] shadow-[0_18px_40px_rgba(69,19,40,0.10)]"
                  : "border border-[#EADCDD] bg-[#FFFDF9]/80 shadow-[0_4px_14px_rgba(69,19,40,0.04)]",
              ].join(" ")}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-7 inline-flex rounded-full bg-[#EBC57F] px-4 py-1 text-xs font-extrabold tracking-[0.08em] text-[#3D2A0A] uppercase">
                  {copy.pricing.featuredBadge}
                </span>
              )}

              <p className="font-display text-2xl text-[#451328]">{plan.name}</p>
              <p className="mt-2 text-base leading-7 text-[#67414B]">
                {plan.description}
              </p>

              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-5xl tracking-[-0.03em] text-[#451328]">
                  {formatUsd(plan.priceUsd)}
                </span>
                <span className="mb-1.5 text-sm font-medium text-[#67414B]">USD</span>
              </div>
              <p className="mt-2 text-sm text-[#67414B]">
                {plan.testOnly ? "Solo para pruebas internas." : copy.pricing.noHiddenFees}
              </p>
              {!plan.testOnly && (
                <p className="mt-1 text-sm font-semibold text-[#891339]">
                  En Colombia: {formatCop(plan.priceCop)} COP
                </p>
              )}

              <ul className="mt-7 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-base text-[#451328]">
                    <svg
                      className={`mt-0.5 h-5 w-5 shrink-0 ${plan.highlighted ? "text-[#C59B3A]" : "text-[#C81443]"}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Link
                  href="/plantillas"
                  className={[
                    "inline-flex min-h-[52px] w-full items-center justify-center rounded-full px-6 py-3.5 text-base font-bold transition-colors",
                    plan.highlighted
                      ? "bg-[#C81443] text-white shadow-[0_10px_24px_rgba(200,20,67,0.20)] hover:bg-[#A10E35]"
                      : "border border-[#D8B7C0] bg-white text-[#451328] hover:bg-[#F7E5E6]",
                  ].join(" ")}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-7 text-[#67414B]">
          {copy.pricing.payNote}
        </p>
      </div>
    </section>
  );
}
