import { getAppUrl } from "@/lib/payments/config";

type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

export async function sendEmail(input: SendEmailInput): Promise<{ ok: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    return { ok: false, error: "Email no configurado (falta RESEND_API_KEY o EMAIL_FROM)." };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: input.subject,
      html: input.html,
      text: input.text,
      reply_to: input.replyTo,
    }),
  });

  const data = (await res.json().catch(() => null)) as { id?: string; message?: string; name?: string } | null;
  if (!res.ok) {
    const msg = data?.message || `Resend error (${res.status})`;
    return { ok: false, error: msg };
  }
  return { ok: true, id: data?.id };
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
  const subject = `Tu pÃ¡gina para ${toName} estÃ¡ lista`;
  const preheader = "AquÃ­ tienes el enlace para compartirla y el acceso privado para editarla.";
  const text = [
    `Tu pÃ¡gina de Lacrada para ${toName} ya estÃ¡ lista.`,
    "",
    `Enlace para compartir: ${input.publicUrl}`,
    ...(input.editUrl ? [`Enlace privado para editar: ${input.editUrl}`, ""] : []),
    ...(input.editUrl
      ? ["Guarda este correo. El enlace de ediciÃ³n es privado."]
      : ["Ya te enviamos antes tu enlace privado de ediciÃ³n. Si no lo encuentras, escrÃ­benos a lacradasoporte@gmail.com."]),
    "",
    "Lacrada â€” EscrÃ­belo. SÃ©llalo. Que lo abra.",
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
                <h1 style="margin:14px 0 0 0;font-size:32px;line-height:1.15;color:#5A0F24;font-weight:700;">Tu pÃ¡gina estÃ¡ lista</h1>
                <p style="margin:16px 0 0 0;font-size:17px;line-height:1.7;color:#6A4F58;">La pÃ¡gina para <strong style="color:#5A0F24;">${escapeHtml(toName)}</strong>${sender ? `, de parte de ${escapeHtml(sender)},` : ""} ya estÃ¡ publicada y lista para compartir.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 28px 0 28px;">
                <p style="margin:0 0 10px 0;font-size:14px;font-weight:700;color:#5A0F24;">Enlace para compartir</p>
                <p style="margin:0 0 18px 0;font-size:15px;line-height:1.7;word-break:break-word;"><a href="${input.publicUrl}" style="color:#B3173A;text-decoration:underline;">${escapeHtml(input.publicUrl)}</a></p>
                <a href="${input.publicUrl}" style="display:inline-block;background:#B3173A;color:#FFFFFF;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:700;font-size:15px;">Abrir mi pÃ¡gina</a>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <div style="background:#FFF8F9;border:1px solid #F0DEE2;border-radius:16px;padding:18px;">
                  <p style="margin:0 0 8px 0;font-size:14px;font-weight:700;color:#5A0F24;">Acceso privado de ediciÃ³n</p>
                  ${input.editUrl
                    ? `<p style="margin:0 0 12px 0;font-size:14px;line-height:1.7;color:#6A4F58;">Guarda este enlace. Te permite volver a editar tu pÃ¡gina desde cualquier dispositivo.</p>
                  <p style="margin:0;font-size:14px;line-height:1.7;word-break:break-word;"><a href="${input.editUrl}" style="color:#5A0F24;text-decoration:underline;">${escapeHtml(input.editUrl)}</a></p>`
                    : `<p style="margin:0;font-size:14px;line-height:1.7;color:#6A4F58;">Ya te enviamos antes tu enlace privado de ediciÃ³n. Si no lo encuentras, escrÃ­benos a <a href="mailto:lacradasoporte@gmail.com" style="color:#5A0F24;text-decoration:underline;">lacradasoporte@gmail.com</a>.</p>`}
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 30px 28px;">
                <p style="margin:0;font-size:13px;line-height:1.7;color:#7A6168;">Si no creaste esta pÃ¡gina, puedes ignorar este correo. Para ayuda, responde a este mensaje o escribe a lacradasoporte@gmail.com.</p>
                <p style="margin:14px 0 0 0;font-size:13px;color:#8A6A73;">Lacrada Â· EscrÃ­belo. SÃ©llalo. Que lo abra.</p>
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
  const subject = `Tu acceso privado para editar la pÃ¡gina de ${toName}`;
  const preheader = "Guarda este enlace privado para volver a editar tu pÃ¡gina.";
  const text = [
    `Recibimos el inicio de tu pago en Lacrada para la pÃ¡gina de ${toName}.`,
    "",
    `Guarda este enlace privado de ediciÃ³n: ${input.editUrl}`,
    "",
    "Cuando el pago se confirme, tu pÃ¡gina se publicarÃ¡ y tambiÃ©n te enviaremos el enlace para compartir.",
    "",
    "Lacrada â€” EscrÃ­belo. SÃ©llalo. Que lo abra.",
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
        <p style="margin:16px 0 0 0;font-size:17px;line-height:1.7;color:#6A4F58;">Recibimos el inicio de tu pago para la pÃ¡gina de <strong style="color:#5A0F24;">${escapeHtml(toName)}</strong>. Si el pago se confirma, la pÃ¡gina se publicarÃ¡ automÃ¡ticamente.</p>
      </td></tr>
      <tr><td style="padding:0 28px 28px 28px;">
        <div style="background:#FFF8F9;border:1px solid #F0DEE2;border-radius:16px;padding:18px;">
          <p style="margin:0 0 8px 0;font-size:14px;font-weight:700;color:#5A0F24;">Enlace privado de ediciÃ³n</p>
          <p style="margin:0 0 12px 0;font-size:14px;line-height:1.7;color:#6A4F58;">Este enlace es personal. GuÃ¡rdalo para volver a editar tu pÃ¡gina.</p>
          <p style="margin:0;font-size:14px;line-height:1.7;word-break:break-word;"><a href="${input.editUrl}" style="color:#5A0F24;text-decoration:underline;">${escapeHtml(input.editUrl)}</a></p>
        </div>
        <p style="margin:18px 0 0 0;font-size:13px;line-height:1.7;color:#7A6168;">Cuando el pago se confirme, recibirÃ¡s otro correo con el enlace para compartir.</p>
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

