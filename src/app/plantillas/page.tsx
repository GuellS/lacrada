import type { Metadata } from "next";
import { templates } from "@/config/templates";
import { copy } from "@/content/es";
import { TemplateCatalog } from "@/components/templates/template-catalog";

export const metadata: Metadata = {
  title: "Plantillas",
  description:
    "Elige una plantilla para tu carta: aniversario, San Valentín, pedida de noviazgo, perdón, cumpleaños o a distancia.",
};

export default function PlantillasPage() {
  return (
    <main className="flex-1 py-12 md:py-16">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.14em] text-[#891339] uppercase">
            {copy.templates.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-5xl">
            Elige el momento
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#67414B]">
            Cada plantilla viene con una estructura lista para ayudarte a empezar.
            Después puedes cambiar el texto, las fotos y los detalles a tu manera.
          </p>
        </div>

        <div className="mt-10">
          <TemplateCatalog templates={templates} showNotes />
        </div>

        <p className="mt-10 max-w-2xl text-sm leading-6 text-[#67414B]">
          Puedes escribir en español neutro y elegir el tono que mejor te suene: con “tú” o con “vos”.
        </p>
      </div>
    </main>
  );
}
