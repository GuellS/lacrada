import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Términos",
  description: "Términos y condiciones de Lacrada.",
};

export default function TerminosPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Términos y condiciones"
      intro="Estos términos regulan el uso de Lacrada, un servicio para crear páginas-carta digitales personalizadas y compartirlas mediante un enlace."
      updatedAt="13 de abril de 2026"
      sections={[
        {
          heading: "1. Qué es Lacrada",
          body: [
            "Lacrada permite crear una página personalizada (texto, fotos y detalles visuales), pagar su publicación y compartirla por un enlace único. La persona que recibe el enlace puede verla sin pagar.",
          ],
        },
        {
          heading: "2. Uso del servicio",
          body: [
            "Puedes usar Lacrada para crear contenido personal y legítimo. Eres responsable del contenido que subas o escribas, incluyendo textos, imágenes y datos de terceros.",
          ],
          bullets: [
            "No uses el servicio para contenido ilegal, abusivo, difamatorio, que viole privacidad o derechos de autor.",
            "No uses Lacrada para spam, phishing, suplantación o distribución de malware.",
            "No intentes acceder a páginas, cuentas o datos que no te pertenezcan.",
          ],
        },
        {
          heading: "3. Creación, pago y activación",
          body: [
            "Puedes preparar un borrador gratis. La publicación del enlace público ocurre solo cuando el pago es confirmado por la pasarela de pago.",
            "El precio mostrado antes de pagar es el precio total del servicio digital. Los impuestos aplicables pueden ser calculados y gestionados por el proveedor de pago según tu ubicación.",
          ],
        },
        {
          heading: "4. Pagos",
          body: [
            "Los pagos en Colombia pueden ser procesados por Wompi. Los pagos internacionales pueden ser procesados por Paddle u otro proveedor habilitado. En cada caso, la compra también puede estar sujeta a los términos y políticas del proveedor de pago.",
            "Los métodos disponibles se muestran antes de confirmar la compra y pueden variar según el país y el medio de pago.",
          ],
        },
        {
          heading: "5. Disponibilidad del enlace",
          body: [
            "La duración del enlace depende del plan elegido y se informa antes del pago. Lacrada puede suspender o retirar enlaces que violen estos términos o que reciban reportes válidos de abuso.",
          ],
        },
        {
          heading: "6. Edición y acceso",
          body: [
            "Al crear o pagar una página, recibes un enlace privado de edición. Debes guardarlo y no compartirlo con terceros. Cualquier persona con ese enlace podrá editar la página.",
          ],
        },
        {
          heading: "7. Propiedad y licencia",
          body: [
            "Conservas los derechos sobre el contenido que creas. Nos otorgas una licencia limitada para alojar, procesar y mostrar ese contenido únicamente con el fin de operar el servicio.",
          ],
        },
        {
          heading: "8. Limitación de responsabilidad",
          body: [
            "Lacrada se ofrece \"tal cual\". Hacemos esfuerzos razonables para mantener el servicio disponible y seguro, pero no garantizamos disponibilidad ininterrumpida.",
            "En la medida permitida por la ley aplicable, nuestra responsabilidad total por reclamos relacionados con el servicio se limita al monto pagado por la página correspondiente.",
          ],
        },
        {
          heading: "9. Cambios",
          body: [
            "Podemos actualizar estos términos. La versión vigente será la publicada en esta página con su fecha de actualización.",
          ],
        },
      ]}
    />
  );
}
