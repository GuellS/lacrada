import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "PolÃ­tica de privacidad de Lacrada.",
};

export default function PrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="PolÃ­tica de privacidad"
      intro="Esta polÃ­tica explica quÃ© datos tratamos cuando usas Lacrada, para quÃ© los usamos y cÃ³mo puedes contactarnos."
      updatedAt="13 de abril de 2026"
      sections={[
        {
          heading: "1. Datos que tratamos",
          body: ["Tratamos los datos necesarios para crear, pagar y entregar tu pÃ¡gina."],
          bullets: [
            "Contenido que escribes: nombres, mensajes, fechas, dedicatorias y textos opcionales.",
            "Fotos que subes para incluir en la pÃ¡gina.",
            "Correo electrÃ³nico: para enviarte el enlace de la pÃ¡gina y el acceso privado de ediciÃ³n.",
            "Datos de pago: el cobro lo procesa la pasarela (por ejemplo, Paddle). Lacrada no almacena los datos completos de tu tarjeta.",
            "Datos tÃ©cnicos bÃ¡sicos: direcciÃ³n IP, navegador/dispositivo y registros necesarios para seguridad, prevenciÃ³n de abuso y diagnÃ³stico.",
          ],
        },
        {
          heading: "2. Para quÃ© usamos los datos",
          body: ["Usamos los datos para operar el servicio."],
          bullets: [
            "Guardar tu borrador y publicar tu pÃ¡gina cuando el pago se confirma.",
            "Enviarte el enlace pÃºblico y el enlace privado de ediciÃ³n.",
            "Procesar pagos, reembolsos y soporte.",
            "Prevenir fraude, abuso y accesos no autorizados.",
            "Cumplir obligaciones legales y contables aplicables.",
          ],
        },
        {
          heading: "3. Fotos y contenido",
          body: [
            "Las fotos se almacenan en almacenamiento privado y se muestran en la pÃ¡gina pÃºblica solo cuando corresponde a una carta pagada y vigente, mediante enlaces firmados de acceso temporal.",
            "No indexamos las pÃ¡ginas personales en buscadores y aplicamos medidas para reducir su exposiciÃ³n, pero cualquier persona con el enlace pÃºblico podrÃ¡ ver la pÃ¡gina.",
          ],
        },
        {
          heading: "4. Proveedores",
          body: [
            "Usamos proveedores para operar Lacrada. Estos pueden tratar datos en nuestro nombre segÃºn sus propias polÃ­ticas y contratos:",
          ],
          bullets: [
            "Supabase: base de datos y almacenamiento.",
            "Paddle y/u otros proveedores de pago: procesamiento de pagos e impuestos cuando corresponda.",
            "Resend: envÃ­o de correos transaccionales.",
            "Vercel: alojamiento de la aplicaciÃ³n.",
          ],
        },
        {
          heading: "5. ConservaciÃ³n",
          body: [
            "Conservamos borradores y pÃ¡ginas por el tiempo necesario para prestar el servicio, cumplir obligaciones legales o resolver disputas. Los enlaces pÃºblicos tienen una vigencia segÃºn el plan informado al momento de la compra.",
          ],
        },
        {
          heading: "6. Tus opciones",
          body: [
            "Puedes escribirnos para solicitar acceso, correcciÃ³n o eliminaciÃ³n de una pÃ¡gina y sus datos asociados, en la medida permitida por la ley aplicable. Para atender la solicitud podemos pedir informaciÃ³n que verifique que eres quien creÃ³ la pÃ¡gina.",
          ],
        },
        {
          heading: "7. Cookies y almacenamiento local",
          body: [
            "Usamos almacenamiento local del navegador para guardar borradores y el acceso de ediciÃ³n en tu dispositivo. TambiÃ©n podemos usar cookies o tecnologÃ­as similares necesarias para el funcionamiento y la seguridad del servicio.",
          ],
        },
        {
          heading: "8. Contacto",
          body: [
            "Para consultas de privacidad, escrÃ­benos a lacradasoporte@gmail.com.",
          ],
        },
      ]}
    />
  );
}

