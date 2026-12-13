import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTemplateById, templates } from "@/config/templates";
import { LetterEditor } from "@/components/editor/letter-editor";

type Props = {
  params: Promise<{ plantilla: string }>;
};

// Templates are a fixed, small list: block on params instead of streaming a
// fallback, so the editor is present (and hydrates) from the first paint.
export const instant = false;

export function generateStaticParams() {
  return templates.map((t) => ({ plantilla: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { plantilla } = await params;
  const template = getTemplateById(plantilla);
  if (!template) return { title: "Plantilla no encontrada" };
  return {
    title: `Crear carta — ${template.name}`,
    description: `Personaliza la plantilla ${template.name} y crea tu carta en Lacrada.`,
  };
}

export default async function CrearPlantillaPage({ params }: Props) {
  const { plantilla } = await params;
  const template = getTemplateById(plantilla);
  if (!template) notFound();
  return (
    <main className="flex-1">
      <LetterEditor template={template} />
    </main>
  );
}
