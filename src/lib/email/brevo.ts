import { getAppUrl } from "@/lib/payments/config";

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
    editUrl: `${appUrl}/editar/${editToken}`,
  };
}

export function renderCartaReadyEmail(input: {
  recipientName?: string;
  senderName?: string;
  publicUrl: string;
  editUrl?: string;
}) {
  const toName = input.recipientName?.trim() || "tu persona especial";
  const sender = input.senderName?.trim();
  const subject = `Tu página para ${toName} está lista`;
  const preheader = "Aquí tienes el enlace para compartirla y el acceso privado para editarla.";
  const text = [
    `Tu página de Lacrada para ${toName} ya está lista.`,
    "",
    `Enlace para compartir: ${input.publicUrl}`,
    ...(input.editUrl ? [`Enlace privado para editar: ${input.editUrl}`, ""] : []),
    ...(input.editUrl
      ? ["Guarda este correo. El enlace de edición es privado."]
      : ["Ya te enviamos antes tu enlace privado de edición. Si no lo encuentras, escríbenos a lacradasoporte@gmail.com."]),
    "",
    "Lacrada — Escríbelo. Séllalo. Que lo abra.",
  ].join("\n");

  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background:#FFF4F6;font-family:Arial,Helvetica,sans-serif;color:#2A1520;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF4F6;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #ECDADF;border-radius:24px;overflow:hidden;">
            <tr>
              <td style="padding:32px 28px 16px 28px;background:linear-gradient(180deg,#FFF8F9 0%,#FFFFFF 100%);">
                <p style="margin:0;font-size:13px;letter-spacing:1.6px;text-transform:uppercase;color:#B3173A;font-weight:700;">Lacrada</p>
                <h1 style="margin:14px 0 0 0;font-size:32px;line-height:1.15;color:#5A0F24;font-weight:700;">Tu página está lista</h1>
                <p style="margin:16px 0 0 0;font-size:17px;line-height:1.7;color:#6A4F58;">La página para <strong style="color:#5A0F24;">${escapeHtml(toName)}</strong>${sender ? `, de parte de ${escapeHtml(sender)},` : ""} ya está publicada y lista para compartir.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 28px 0 28px;">
                <p style="margin:0 0 10px 0;font-size:14px;font-weight:700;color:#5A0F24;">Enlace para compartir</p>
                <p style="margin:0 0 18px 0;font-size:15px;line-height:1.7;word-break:break-word;"><a href="${input.publicUrl}" style="color:#B3173A;text-decoration:underline;">${escapeHtml(input.publicUrl)}</a></p>
                <a href="${input.publicUrl}" style="display:inline-block;background:#B3173A;color:#FFFFFF;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:700;font-size:15px;">Abrir mi página</a>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <div style="background:#FFF8F9;border:1px solid #F0DEE2;border-radius:16px;padding:18px;">
                  <p style="margin:0 0 8px 0;font-size:14px;font-weight:700;color:#5A0F24;">Acceso privado de edición</p>
                  ${input.editUrl
                    ? `<p style="margin:0 0 12px 0;font-size:14px;line-height:1.7;color:#6A4F58;">Guarda este enlace. Te permite volver a editar tu página desde cualquier dispositivo.</p>
                  <p style="margin:0;font-size:14px;line-height:1.7;word-break:break-word;"><a href="${input.editUrl}" style="color:#5A0F24;text-decoration:underline;">${escapeHtml(input.editUrl)}</a></p>`
                    : `<p style="margin:0;font-size:14px;line-height:1.7;color:#6A4F58;">Ya te enviamos antes tu enlace privado de edición. Si no lo encuentras, escríbenos a <a href="mailto:lacradasoporte@gmail.com" style="color:#5A0F24;text-decoration:underline;">lacradasoporte@gmail.com</a>.</p>`}
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 30px 28px;">
                <p style="margin:0;font-size:13px;line-height:1.7;color:#7A6168;">Si no creaste esta página, puedes ignorar este correo. Para ayuda, responde a este mensaje o escribe a lacradasoporte@gmail.com.</p>
                <p style="margin:14px 0 0 0;font-size:13px;color:#8A6A73;">Lacrada — Escríbelo. Séllalo. Que lo abra.</p>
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
