import { getAppUrl } from "@/lib/payments/config";
import { getPlanById } from "@/lib/payments/config";

type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

type BrevoSendResponse = {
  messageId?: string;
  messageIds?: string[];
  code?: string;
  message?: string;
};

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim();
  const senderName = (process.env.BREVO_SENDER_NAME || "Lacrada").trim();
  return { apiKey, senderEmail, senderName };
}

export function emailConfigured() {
  const { apiKey, senderEmail } = getBrevoConfig();
  return Boolean(apiKey && senderEmail);
}

export async function sendEmail(input: SendEmailInput): Promise<{ ok: boolean; id?: string; error?: string }> {
  const { apiKey, senderEmail, senderName } = getBrevoConfig();
  if (!apiKey || !senderEmail) {
    return { ok: false, error: "Email no configurado (falta BREVO_API_KEY o BREVO_SENDER_EMAIL)." };
  }

  const to = input.to?.trim();
  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    return { ok: false, error: "El correo destinatario no es válido." };
  }

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: to }],
        subject: input.subject,
        htmlContent: input.html,
        textContent: input.text,
        ...(input.replyTo ? { replyTo: { email: input.replyTo } } : {}),
      }),
    });

    const data = (await res.json().catch(() => null)) as BrevoSendResponse | null;
    if (!res.ok) {
      const msg = data?.message || `Brevo error (${res.status})`;
      return { ok: false, error: msg };
    }

    const id = data?.messageId || data?.messageIds?.[0];
    return { ok: true, id };
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo enviar el correo.";
    return { ok: false, error: message };
  }
}

export function buildCartaLinks(slug: string, editToken: string) {
  const appUrl = getAppUrl();
  return {
    publicUrl: `${appUrl}/c/${slug}`,
    editUrl: editToken ? `${appUrl}/editar/${editToken}` : "",
  };
}

function formatCop(cents: number) {
  const pesos = Math.round((cents || 0) / 100);
  return pesos.toLocaleString("es-CO");
}

function formatDateCO(dateIso?: string | null) {
  const d = dateIso ? new Date(dateIso) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/Bogota",
  }).format(d);
}

export function renderCartaReadyEmail(input: {
  recipientName?: string;
  senderName?: string;
  publicUrl: string;
  editUrl?: string;
  planId?: "esencial" | "especial" | "prueba";
  amountCents?: number;
  currency?: string;
  paidAt?: string | null;
  reference?: string;
  buyerEmail?: string;
}) {
  const toName = input.recipientName?.trim() || "tu persona especial";
  const fromName = input.senderName?.trim() || "Alguien especial";
  const plan = getPlanById(input.planId || "esencial");
  const planName = plan?.name || "Lacrada";
  const benefits = plan?.features || [];
  const isTest = input.planId === "prueba" || (input.amountCents ?? 0) === 0;
  const total = isTest ? "Gratis (plan de prueba)" : `$${formatCop(input.amountCents ?? 0)} COP`;
  const date = formatDateCO(input.paidAt);
  const reference = input.reference || "—";
  const subject = `Tu carta para ${toName} ya está publicada`;
  const preheader = "Gracias por tu compra. Aquí tienes el enlace para compartir y el acceso privado para editar.";

  const detailRow = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;color:#7A6168;font-size:14px;line-height:1.5;vertical-align:top;width:42%;">${escapeHtml(label)}</td>
      <td style="padding:10px 0;color:#451328;font-size:14px;line-height:1.5;font-weight:700;vertical-align:top;">${escapeHtml(value)}</td>
    </tr>`;

  const benefitsHtml = benefits.length
    ? `<ul style="margin:10px 0 0 0;padding-left:18px;color:#5A3E46;font-size:14px;line-height:1.8;">
        ${benefits.map((b) => `<li style="margin:0 0 6px 0;">${escapeHtml(b)}</li>`).join("")}
      </ul>`
    : `<p style="margin:10px 0 0 0;color:#5A3E46;font-size:14px;line-height:1.7;">Tu carta digital personalizada está lista para compartir.</p>`;

  const editBlock = input.editUrl
    ? `
      <div style="margin-top:18px;background:#FFF8F9;border:1px solid #F0DEE2;border-radius:18px;padding:18px;">
        <p style="margin:0 0 8px 0;font-size:14px;font-weight:700;color:#5A0F24;">Acceso privado de edición</p>
        <p style="margin:0 0 14px 0;font-size:14px;line-height:1.7;color:#6A4F58;">Este enlace es solo para ti. Te permite editar la carta cuando quieras.</p>
        <a href="${input.editUrl}" style="display:inline-block;background:#FFFFFF;color:#5A0F24;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:700;font-size:14px;border:1px solid #D8B7C0;">Editar mi carta</a>
        <p style="margin:14px 0 0 0;font-size:12px;line-height:1.7;color:#8A3A4D;"><strong>Importante:</strong> no compartas este enlace de edición. Quien lo tenga podrá modificar tu carta.</p>
      </div>`
    : `
      <div style="margin-top:18px;background:#FFF8F9;border:1px solid #F0DEE2;border-radius:18px;padding:18px;">
        <p style="margin:0 0 8px 0;font-size:14px;font-weight:700;color:#5A0F24;">Acceso privado de edición</p>
        <p style="margin:0;font-size:14px;line-height:1.7;color:#6A4F58;">Te enviamos antes el enlace privado de edición. Si no lo encuentras, escríbenos a <a href="mailto:lacradasoporte@gmail.com" style="color:#5A0F24;text-decoration:underline;">lacradasoporte@gmail.com</a>.</p>
      </div>`;

  const text = [
    "Lacrada",
    "",
    `Gracias por tu compra. Tu carta para ${toName} ya está publicada.`,
    "",
    `Plan: ${planName}`,
    `Total pagado: ${total}`,
    `Fecha de compra: ${date}`,
    `Referencia: ${reference}`,
    `De: ${fromName}`,
    `Para: ${toName}`,
    "",
    "Beneficios incluidos:",
    ...benefits.map((b) => `- ${b}`),
    "",
    `Abrir mi carta: ${input.publicUrl}`,
    ...(input.editUrl ? [`Editar mi carta (privado): ${input.editUrl}`, "No compartas el enlace privado de edición."] : []),
    "",
    "Soporte: lacradasoporte@gmail.com",
  ].join("\n");

  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="x-apple-disable-message-reformatting" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background:#FFF4F6;font-family:Arial,Helvetica,sans-serif;color:#2A1520;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF4F6;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FFFFFF;border:1px solid #ECDADF;border-radius:28px;overflow:hidden;">
            <tr>
              <td style="padding:30px 28px 18px 28px;background:linear-gradient(180deg,#FFF8F9 0%,#FFFFFF 100%);">
                <p style="margin:0;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#B3173A;font-weight:700;">Lacrada</p>
                <p style="margin:8px 0 0 0;font-size:13px;color:#8A6A73;">Escríbelo. Séllalo. Que lo abra.</p>
                <h1 style="margin:18px 0 0 0;font-size:32px;line-height:1.15;color:#5A0F24;font-weight:700;">Gracias por tu compra</h1>
                <p style="margin:14px 0 0 0;font-size:17px;line-height:1.75;color:#6A4F58;">Tu carta para <strong style="color:#5A0F24;">${escapeHtml(toName)}</strong> ya está publicada y lista para compartir.</p>
              </td>
            </tr>

            <tr>
              <td style="padding:0 28px 8px 28px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFCFC;border:1px solid #F0DEE2;border-radius:18px;">
                  <tr>
                    <td style="padding:18px 18px 6px 18px;">
                      <p style="margin:0;font-size:14px;font-weight:700;color:#5A0F24;">Detalle de la compra</p>
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;border-collapse:collapse;">
                        ${detailRow("Plan", planName)}
                        ${detailRow("Total pagado", total)}
                        ${detailRow("Fecha de compra", date || "—")}
                        ${detailRow("Referencia", reference)}
                        ${detailRow("De", fromName)}
                        ${detailRow("Para", toName)}
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:14px 28px 0 28px;">
                <p style="margin:0;font-size:14px;font-weight:700;color:#5A0F24;">Beneficios incluidos en tu plan</p>
                ${benefitsHtml}
              </td>
            </tr>

            <tr>
              <td style="padding:24px 28px 0 28px;">
                <p style="margin:0 0 10px 0;font-size:14px;font-weight:700;color:#5A0F24;">Tu enlace público</p>
                <p style="margin:0 0 16px 0;font-size:14px;line-height:1.7;word-break:break-word;color:#6A4F58;">
                  <a href="${input.publicUrl}" style="color:#B3173A;text-decoration:underline;">${escapeHtml(input.publicUrl)}</a>
                </p>
                <a href="${input.publicUrl}" style="display:inline-block;background:#B3173A;color:#FFFFFF;text-decoration:none;padding:14px 24px;border-radius:999px;font-weight:700;font-size:15px;">Abrir mi carta</a>
              </td>
            </tr>

            <tr>
              <td style="padding:10px 28px 0 28px;">
                ${editBlock}
              </td>
            </tr>

            <tr>
              <td style="padding:24px 28px 30px 28px;">
                <p style="margin:0;font-size:13px;line-height:1.7;color:#7A6168;">¿Necesitas ayuda? Escríbenos a <a href="mailto:lacradasoporte@gmail.com" style="color:#5A0F24;text-decoration:underline;">lacradasoporte@gmail.com</a>.</p>
                <p style="margin:14px 0 0 0;font-size:12px;line-height:1.7;color:#8A6A73;">Lacrada — Escríbelo. Séllalo. Que lo abra.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}

export function renderPaymentStartedEmail(input: {
  recipientName?: string;
  editUrl: string;
}) {
  const toName = input.recipientName?.trim() || "tu persona especial";
  const subject = `Tu acceso privado para editar la página de ${toName}`;
  const preheader = "Guarda este enlace privado para volver a editar tu página.";
  const text = [
    `Recibimos el inicio de tu pago en Lacrada para la página de ${toName}.`,
    "",
    `Guarda este enlace privado de edición: ${input.editUrl}`,
    "",
    "Cuando el pago se confirme, tu página se publicará y también te enviaremos el enlace para compartir.",
    "",
    "Lacrada — Escríbelo. Séllalo. Que lo abra.",
  ].join("\n");
  const html = `<!doctype html>
<html lang="es"><head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#FFF4F6;font-family:Arial,Helvetica,sans-serif;color:#2A1520;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF4F6;padding:24px 12px;"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #ECDADF;border-radius:24px;overflow:hidden;">
      <tr><td style="padding:32px 28px;background:linear-gradient(180deg,#FFF8F9 0%,#FFFFFF 100%);">
        <p style="margin:0;font-size:13px;letter-spacing:1.6px;text-transform:uppercase;color:#B3173A;font-weight:700;">Lacrada</p>
        <h1 style="margin:14px 0 0 0;font-size:30px;line-height:1.15;color:#5A0F24;font-weight:700;">Guarda tu enlace privado</h1>
        <p style="margin:16px 0 0 0;font-size:17px;line-height:1.7;color:#6A4F58;">Recibimos el inicio de tu pago para la página de <strong style="color:#5A0F24;">${escapeHtml(toName)}</strong>. Si el pago se confirma, la página se publicará automáticamente.</p>
      </td></tr>
      <tr><td style="padding:0 28px 28px 28px;">
        <div style="background:#FFF8F9;border:1px solid #F0DEE2;border-radius:16px;padding:18px;">
          <p style="margin:0 0 8px 0;font-size:14px;font-weight:700;color:#5A0F24;">Enlace privado de edición</p>
          <p style="margin:0 0 12px 0;font-size:14px;line-height:1.7;color:#6A4F58;">Este enlace es personal. Guárdalo para volver a editar tu página.</p>
          <p style="margin:0;font-size:14px;line-height:1.7;word-break:break-word;"><a href="${input.editUrl}" style="color:#5A0F24;text-decoration:underline;">${escapeHtml(input.editUrl)}</a></p>
        </div>
        <p style="margin:18px 0 0 0;font-size:13px;line-height:1.7;color:#7A6168;">Cuando el pago se confirme, recibirás otro correo con el enlace para compartir.</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
  return { subject, html, text };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
