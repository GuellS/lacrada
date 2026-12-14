import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Reportar",
  description: "Reporta un enlace o contenido problemático en Lacrada.",
};

export default function ReportarPage() {
  return (
    <LegalPage
      eyebrow="Soporte"
      title="Reportar un enlace o contenido"
      intro="Si encontraste una página de Lacrada que infringe estos términos, usa contenido no autorizado o te causa un problema, repórtala."
      updatedAt="13 de abril de 2026"
      sections={[
        {
          heading: "Qué incluir en el reporte",
          body: ["Para revisar el caso rápido, envíanos:"],
          bullets: [
            "El enlace de la página (URL).",
            "El motivo del reporte.",
            "Si eres la persona afectada o su representante, explica brevemente por qué.",
            "Tu correo de contacto para poder responderte.",
          ],
        },
        {
          heading: "Qué podemos hacer",
          body: [
            "Podemos revisar el reporte, solicitar información adicional y, cuando corresponda, desactivar el enlace o limitar su acceso mientras se evalúa el caso.",
          ],
        },
        {
          heading: "Contacto",
          body: [
            "Envía tu reporte a lacradasoporte@gmail.com con el asunto \"Reporte de enlace\".",
          ],
        },
      ]}
    />
  );
}
