import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Política de privacidad de Lacrada.",
};

export default function PrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de privacidad"
      intro="Esta política explica qué datos tratamos cuando usas Lacrada, para qué los usamos y cómo puedes contactarnos."
      updatedAt="13 de abril de 2026"
      sections={[
        {
          heading: "1. Datos que tratamos",
          body: ["Tratamos los datos necesarios para crear, pagar y entregar tu página."],
          bullets: [
            "Contenido que escribes: nombres, mensajes, fechas, dedicatorias y textos opcionales.",
            "Fotos que subes para incluir en la página.",
            "Correo electrónico: para enviarte el enlace de la página y el acceso privado de edición.",
            "Datos de pago: el cobro lo procesa la pasarela de pago (Wompi, Paddle u otro proveedor habilitado). Lacrada no almacena los datos completos de tu tarjeta.",
            "Datos técnicos básicos: dirección IP, navegador/dispositivo y registros necesarios para seguridad, prevención de abuso y diagnóstico.",
          ],
        },
        {
          heading: "2. Para qué usamos los datos",
          body: ["Usamos los datos para operar el servicio."],
          bullets: [
            "Guardar tu borrador y publicar tu página cuando el pago se confirma.",
            "Enviarte el enlace público y el enlace privado de edición.",
            "Procesar pagos, reembolsos y soporte.",
            "Prevenir fraude, abuso y accesos no autorizados.",
            "Cumplir obligaciones legales y contables aplicables.",
          ],
        },
        {
          heading: "3. Fotos y contenido",
          body: [
            "Las fotos se almacenan en almacenamiento privado y se muestran en la página pública solo cuando corresponde a una carta pagada y vigente, mediante enlaces firmados de acceso temporal.",
            "No indexamos las páginas personales en buscadores y aplicamos medidas para reducir su exposición, pero cualquier persona con el enlace público podrá ver la página.",
          ],
        },
        {
          heading: "4. Proveedores",
          body: [
            "Usamos proveedores para operar Lacrada. Estos pueden tratar datos en nuestro nombre según sus propias políticas y contratos:",
          ],
          bullets: [
            "Supabase: base de datos y almacenamiento.",
            "Wompi (Bancolombia): procesamiento de pagos en Colombia.",
            "Paddle u otros proveedores de pago: procesamiento de pagos internacionales cuando corresponda.",
            "Resend: envío de correos transaccionales.",
            "Vercel: alojamiento de la aplicación.",
          ],
        },
        {
          heading: "5. Conservación",
          body: [
            "Conservamos borradores y páginas por el tiempo necesario para prestar el servicio, cumplir obligaciones legales o resolver disputas. Los enlaces públicos tienen una vigencia según el plan informado al momento de la compra.",
          ],
        },
        {
          heading: "6. Tus opciones",
          body: [
            "Puedes escribirnos para solicitar acceso, corrección o eliminación de una página y sus datos asociados, en la medida permitida por la ley aplicable. Para atender la solicitud podemos pedir información que verifique que eres quien creó la página.",
          ],
        },
        {
          heading: "7. Cookies y almacenamiento local",
          body: [
            "Usamos almacenamiento local del navegador para guardar borradores y el acceso de edición en tu dispositivo. También podemos usar cookies o tecnologías similares necesarias para el funcionamiento y la seguridad del servicio.",
          ],
        },
        {
          heading: "8. Contacto",
          body: [
            "Para consultas de privacidad, escríbenos a lacradasoporte@gmail.com.",
          ],
        },
      ]}
    />
  );
}
