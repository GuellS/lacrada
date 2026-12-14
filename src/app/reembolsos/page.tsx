import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Reembolsos",
  description: "Política de reembolsos de Lacrada.",
};

export default function ReembolsosPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de reembolsos"
      intro="Queremos que el pago sea claro y justo. Esta política explica cuándo podemos ayudarte con un reembolso o una corrección."
      updatedAt="13 de abril de 2026"
      sections={[
        {
          heading: "1. Producto digital",
          body: [
            "Lacrada ofrece un producto digital personalizado. Una vez que el pago se confirma, la página se publica y el enlace queda disponible para compartir.",
          ],
        },
        {
          heading: "2. Cuándo sí revisaremos tu caso",
          body: ["Escríbenos si ocurre alguno de estos casos:"],
          bullets: [
            "Se realizó un cobro pero la página no se activó correctamente.",
            "Fuiste cobrado dos veces por la misma compra.",
            "Hubo un error técnico que impidió recibir o usar el enlace.",
            "El cobro no fue autorizado por el titular del medio de pago.",
          ],
        },
        {
          heading: "3. Cuándo normalmente no aplica",
          body: [
            "Como el producto es digital y personalizable, normalmente no ofrecemos reembolso cuando la página ya fue entregada correctamente y el motivo es un cambio de opinión o un error en el contenido ingresado.",
          ],
          bullets: [
            "Puedes corregir el contenido usando tu enlace privado de edición.",
            "Si necesitas ayuda para corregir un problema, podemos asistirte.",
          ],
        },
        {
          heading: "4. Cómo solicitar ayuda",
          body: [
            "Escribe a lacradasoporte@gmail.com con el correo usado en la compra, la fecha aproximada y el enlace o referencia si la tienes. Respondemos lo antes posible.",
          ],
        },
        {
          heading: "5. Método y plazos",
          body: [
            "Si el reembolso procede, se realizará por el mismo medio de pago cuando sea posible. El tiempo de acreditación depende de la pasarela y de la entidad financiera.",
            "Cuando el pago fue procesado por Wompi, Paddle u otro proveedor, el reembolso también puede gestionarse según sus procesos.",
          ],
        },
      ]}
    />
  );
}
