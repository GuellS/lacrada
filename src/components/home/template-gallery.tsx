import Link from "next/link";
import { copy } from "@/content/es";
import { templates } from "@/config/templates";
import { TemplateCatalog } from "@/components/templates/template-catalog";

export function TemplateGallery() {
  return (
    <section id="plantillas" className="scroll-mt-24 py-16 md:py-24">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.14em] text-[#891339] uppercase">
            {copy.templates.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-4xl">
            {copy.templates.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-[#67414B]">
            {copy.templates.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <TemplateCatalog templates={templates} />
        </div>

        <div className="mt-10">
          <Link
            href="/plantillas"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8B7C0] px-6 py-3 text-base font-bold text-[#451328] transition-colors hover:bg-[#FFFDF9]"
          >
            {copy.templates.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
