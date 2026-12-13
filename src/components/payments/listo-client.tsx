"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

type StatusResponse = {
  carta?: { id: string; slug: string; estado: string; plan: string; expira_en: string | null };
  pago?: { referencia: string; estado: string; moneda: string; monto: number } | null;
  error?: string;
};

export function ListoClient({ cartaId, referencia }: { cartaId: string; referencia: string | null }) {
  const [status, setStatus] = useState<StatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState<"link" | "edit" | null>(null);
  const [editToken, setEditToken] = useState<string | null>(null);

  const origin = typeof window !== "undefined" ? window.location.origin : (process.env.NEXT_PUBLIC_APP_URL || "");
  const shareUrl = status?.carta?.slug ? `${origin}/c/${status.carta.slug}` : "";
  const editUrl = editToken ? `${origin}/editar/${editToken}` : "";

  useEffect(() => {
    let active = true;
    let timer: number | null = null;

    async function poll() {
      try {
        const token = findEditToken(cartaId);
        if (token) setEditToken(token);
        if (!token && !referencia) {
          setError("No encontramos el acceso en este dispositivo. Si ya pagaste, revisa tu correo: allí recibirás el enlace.");
          return;
        }
        const qs = new URLSearchParams({ cartaId });
        if (referencia) qs.set("ref", referencia);
        const headers: HeadersInit = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        const res = await fetch(`/api/payments/status?${qs.toString()}`, {
          headers,
          cache: "no-store",
        });
        const data = (await res.json()) as StatusResponse;
        if (!active) return;
        if (!res.ok) {
          setError(data.error || "No pudimos verificar el estado.");
          return;
        }
        setStatus(data);
        if (data.carta?.estado === "pagada" && data.carta.slug) {
          const url = `${window.location.origin}/c/${data.carta.slug}`;
          const qr = await QRCode.toDataURL(url, { margin: 1, width: 320, color: { dark: "#451328", light: "#FFFFFF" } });
          if (active) setQrDataUrl(qr);
          return; // stop polling
        }
        if (data.pago?.estado === "rechazado" || data.pago?.estado === "error") return;
      } catch (e) {
        if (!active) return;
        setError(e instanceof Error ? e.message : "Error al verificar.");
      }
      timer = window.setTimeout(poll, 4000);
    }

    poll();
    return () => {
      active = false;
      if (timer) window.clearTimeout(timer);
    };
  }, [cartaId, referencia]);

  const paid = status?.carta?.estado === "pagada";
  const pending = status?.pago?.estado === "pendiente" || (!paid && !error && !!status);
  const failed = status?.pago?.estado === "rechazado" || status?.pago?.estado === "error";

  async function copy(text: string, kind: "link" | "edit") {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(kind);
    setTimeout(() => setCopied(null), 2000);
  }

  function downloadQr() {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = "lacrada-qr.png";
    a.click();
  }

  const whatsappHref = useMemo(() => {
    if (!shareUrl) return "#";
    const text = `Te hice una página en Lacrada 💌\n${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [shareUrl]);

  return (
    <main className="flex-1 py-14 md:py-20">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-[#EADCDD] bg-white/90 p-8 shadow-[0_10px_30px_rgba(90,15,36,0.06)] sm:p-10">
          {!status && !error && (
            <>
              <p className="text-sm font-bold tracking-[0.14em] text-[#C81443] uppercase">Verificando</p>
              <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] text-[#451328]">Estamos confirmando tu pago</h1>
              <p className="mt-4 text-lg leading-8 text-[#67414B]">Esto puede tardar unos segundos. No cierres esta página.</p>
            </>
          )}

          {error && (
            <>
              <p className="text-sm font-bold tracking-[0.14em] text-[#C81443] uppercase">No pudimos verificar</p>
              <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] text-[#451328]">Hubo un problema</h1>
              <p className="mt-4 text-lg leading-8 text-[#67414B]">{error}</p>
            </>
          )}

          {status && !paid && pending && !failed && (
            <>
              <p className="text-sm font-bold tracking-[0.14em] text-[#C81443] uppercase">Pago pendiente</p>
              <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] text-[#451328]">Tu pago está en proceso</h1>
              <p className="mt-4 text-lg leading-8 text-[#67414B]">
                Algunos métodos de pago tardan en confirmarse. Tu borrador está guardado y el enlace se activará cuando el pago se apruebe.
              </p>
              <p className="mt-4 text-base leading-7 text-[#67414B]">
                Cuando se confirme, también te enviaremos el enlace a tu correo. Puedes volver a esta página más tarde.
              </p>
            </>
          )}

          {status && failed && (
            <>
              <p className="text-sm font-bold tracking-[0.14em] text-[#C81443] uppercase">Pago no completado</p>
              <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] text-[#451328]">No se pudo completar el pago</h1>
              <p className="mt-4 text-lg leading-8 text-[#67414B]">
                No se realizó ningún cobro confirmado. Tu borrador sigue guardado. Puedes volver al editor e intentarlo de nuevo.
              </p>
            </>
          )}

          {paid && (
            <>
              <p className="text-sm font-bold tracking-[0.14em] text-[#C81443] uppercase">Tu página está lista</p>
              <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] text-[#451328]">Ya puedes compartirla</h1>
              <p className="mt-4 text-lg leading-8 text-[#67414B]">
                Este es el enlace privado de tu página. Quien lo reciba podrá abrirla gratis.
              </p>

              <div className="mt-6 rounded-2xl bg-[#FFF9FA] p-4 ring-1 ring-[#EADCDD]">
                <p className="break-all text-sm font-medium text-[#451328]">{shareUrl}</p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#25A35A] px-6 text-base font-bold text-white hover:bg-[#1f8a4c]">
                  Enviar por WhatsApp
                </a>
                <button type="button" onClick={() => copy(shareUrl, "link")} className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8B7C0] px-6 text-base font-bold text-[#451328] hover:bg-[#FFF9FA]">
                  {copied === "link" ? "Enlace copiado" : "Copiar enlace"}
                </button>
                <button type="button" onClick={downloadQr} disabled={!qrDataUrl} className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8B7C0] px-6 text-base font-bold text-[#451328] hover:bg-[#FFF9FA] disabled:opacity-50">
                  Descargar QR
                </button>
              </div>

              {qrDataUrl && (
                <div className="mt-8 flex justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qrDataUrl} alt="Código QR de tu carta" className="h-48 w-48 rounded-2xl border border-[#EADCDD] bg-white p-2" />
                </div>
              )}

              <div className="mt-8 rounded-2xl border border-[#EADCDD] bg-[#FFFCFC] p-5">
                <p className="text-sm font-bold text-[#451328]">Guarda tu acceso de edición</p>
                <p className="mt-2 text-sm leading-6 text-[#67414B]">
                  Este enlace es privado. Te permite volver a editar tu página. También lo enviaremos a tu correo cuando el envío esté configurado.
                </p>
                {editUrl ? (
                  <div className="mt-3">
                    <p className="break-all rounded-xl bg-[#FFF9FA] px-3 py-3 text-xs text-[#451328] ring-1 ring-[#EADCDD]">{editUrl}</p>
                    <button type="button" onClick={() => copy(editUrl, "edit")} className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full border border-[#D8B7C0] px-5 text-sm font-bold text-[#451328] hover:bg-[#FFF9FA]">
                      {copied === "edit" ? "Enlace de edición copiado" : "Copiar enlace de edición"}
                    </button>
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-[#67414B]">Abre esta página desde el mismo dispositivo donde creaste la carta para ver el enlace de edición.</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function findEditToken(cartaId: string): string | null {
  if (typeof window === "undefined") return null;
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (!k || !k.startsWith("lacrada:server:")) continue;
    try {
      const v = JSON.parse(window.localStorage.getItem(k) || "null") as { cartaId?: string; editToken?: string } | null;
      if (v?.cartaId === cartaId && v.editToken) return v.editToken;
    } catch {
      // ignore
    }
  }
  return null;
}
