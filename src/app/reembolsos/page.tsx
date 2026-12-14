import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Reembolsos",
  description: "PolÃ­tica de reembolsos de Lacrada.",
};

export default function ReembolsosPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="PolÃ­tica de reembolsos"
      intro="Queremos que el pago sea claro y justo. Esta polÃ­tica explica cuÃ¡ndo podemos ayudarte con un reembolso o una correcciÃ³n."
      updatedAt="13 de abril de 2026"
      sections={[
        {
          heading: "1. Producto digital",
          body: [
            "Lacrada ofrece un producto digital personalizado. Una vez que el pago se confirma, la pÃ¡gina se publica y el enlace queda disponible para compartir.",
          ],
        },
        {
          heading: "2. CuÃ¡ndo sÃ­ revisaremos tu caso",
          body: ["EscrÃ­benos si ocurre alguno de estos casos:"],
          bullets: [
            "Se realizÃ³ un cobro pero la pÃ¡gina no se activÃ³ correctamente.",
            "Fuiste cobrado dos veces por la misma compra.",
            "Hubo un error tÃ©cnico que impidiÃ³ recibir o usar el enlace.",
            "El cobro no fue autorizado por el titular del medio de pago.",
          ],
        },
        {
          heading: "3. CuÃ¡ndo normalmente no aplica",
          body: [
            "Como el producto es digital y personalizable, normalmente no ofrecemos reembolso cuando la pÃ¡gina ya fue entregada correctamente y el motivo es un cambio de opiniÃ³n o un error en el contenido ingresado.",
          ],
          bullets: [
            "Puedes corregir el contenido usando tu enlace privado de ediciÃ³n.",
            "Si necesitas ayuda para corregir un problema, podemos asistirte.",
          ],
        },
        {
          heading: "4. CÃ³mo solicitar ayuda",
          body: [
            "Escribe a lacradasoporte@gmail.com con el correo usado en la compra, la fecha aproximada y el enlace o referencia si la tienes. Respondemos lo antes posible.",
          ],
        },
        {
          heading: "5. MÃ©todo y plazos",
          body: [
            "Si el reembolso procede, se realizarÃ¡ por el mismo medio de pago cuando sea posible. El tiempo de acreditaciÃ³n depende de la pasarela y de la entidad financiera.",
            "Cuando el pago fue procesado por Paddle, el reembolso tambiÃ©n puede gestionarse segÃºn sus procesos como Merchant of Record.",
          ],
        },
      ]}
    />
  );
}

