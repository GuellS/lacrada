import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Reportar",
  description: "Reporta un enlace o contenido problemÃ¡tico en Lacrada.",
};

export default function ReportarPage() {
  return (
    <LegalPage
      eyebrow="Soporte"
      title="Reportar un enlace o contenido"
      intro="Si encontraste una pÃ¡gina de Lacrada que infringe estos tÃ©rminos, usa contenido no autorizado o te causa un problema, repÃ³rtala."
      updatedAt="13 de abril de 2026"
      sections={[
        {
          heading: "QuÃ© incluir en el reporte",
          body: ["Para revisar el caso rÃ¡pido, envÃ­anos:"],
          bullets: [
            "El enlace de la pÃ¡gina (URL).",
            "El motivo del reporte.",
            "Si eres la persona afectada o su representante, explica brevemente por quÃ©.",
            "Tu correo de contacto para poder responderte.",
          ],
        },
        {
          heading: "QuÃ© podemos hacer",
          body: [
            "Podemos revisar el reporte, solicitar informaciÃ³n adicional y, cuando corresponda, desactivar el enlace o limitar su acceso mientras se evalÃºa el caso.",
          ],
        },
        {
          heading: "Contacto",
          body: [
            "EnvÃ­a tu reporte a lacradasoporte@gmail.com con el asunto â€œReporte de enlaceâ€.",
          ],
        },
      ]}
    />
  );
}

