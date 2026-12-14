"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { LetterDraft } from "@/lib/letter/types";
import type { Template } from "@/config/templates";
import { formatPrice, getPlanAmount, getVisiblePlans, type PlanId, type PriceCurrency } from "@/config/pricing";
import { getServerIds, syncDraftToServer } from "@/lib/letter/server-sync";

type Props = {
  draft: LetterDraft;
  template: Template;
  onClose: () => void;
};

type Step = "resumen" | "procesando" | "redirigiendo" | "error" | "guardado";

type CartaStatus = {
  carta?: { id: string; slug: string; estado: string; plan: string; expira_en: string | null };
  pago?: { referencia: string; estado: string; moneda: string; monto: number } | null;
  error?: string;
};

export function ShareFunnel({ draft, template, onClose }: Props) {
  const plans = useMemo(() => getVisiblePlans(), []);
  const [planId, setPlanId] = useState<PlanId>("especial");
  const [currency, setCurrency] = useState<PriceCurrency>("COP");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [step, setStep] = useState<Step>("resumen");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<CartaStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);

  const plan = useMemo(() => plans.find((p) => p.id === planId) ?? plans[0], [plans, planId]);
  const recipient = draft.recipientName || "tu persona especial";
  const photoCount = Array.isArray(draft.photos) ? draft.photos.length : 0;
  const tooManyPhotos = photoCount > plan.photoLimit;

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const ids = getServerIds(template.id);
        if (!ids) return;
        const res = await fetch(`/api/payments/status?cartaId=${encodeURIComponent(ids.cartaId)}`, {
          headers: { Authorization: `Bearer ${ids.editToken}` },
          cache: "no-store",
        });
        const data = (await res.json()) as CartaStatus;
        if (active && res.ok) setStatus(data);
      } catch {
        // ignore: fallback to normal flow
      } finally {
        if (active) setLoadingStatus(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [template.id]);

  const isPaid = status?.carta?.estado === "pagada";
  const publicUrl =
    typeof window !== "undefined" && status?.carta?.slug
      ? `${window.location.origin}/c/${status.carta.slug}`
      : "";

  async function handleSaveChanges() {
    setError(null);
    setStep("procesando");
    try {
      const sync = await syncDraftToServer(template.id, draft);
      if (!sync.ok) throw new Error(sync.error || "No pudimos guardar los cambios.");
      setStep("guardado");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ocurrió un error.");
      setStep("error");
    }
  }

  async function handlePay() {
    setError(null);
    if (tooManyPhotos) {
      setError(`Tu carta tiene ${photoCount} fotos y el plan ${plan.name} permite máximo ${plan.photoLimit}. Quita fotos o elige el plan Especial.`);
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Ingresa un correo válido para enviarte el enlace.");
      return;
    }
    if (!accepted) {
      setError("Debes aceptar los términos y la política de privacidad.");
      return;
    }
    setStep("procesando");
    try {
      const sync = await syncDraftToServer(template.id, draft);
      if (!sync.ok || !sync.ids) {
        throw new Error(sync.error || "No pudimos guardar tu carta en el servidor. Revisa la configuración de Supabase.");
      }
      const ids = getServerIds(template.id);
      if (!ids) throw new Error("No se encontró la carta guardada.");

      const res = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ids.editToken}`,
        },
        body: JSON.stringify({ cartaId: ids.cartaId, planId, email, currency }),
      });
      const data = (await res.json()) as { checkoutUrl?: string; error?: string };
      if (!res.ok || !data.checkoutUrl) {
        throw new Error(data.error || "No pudimos iniciar el pago.");
      }
      setStep("redirigiendo");
      window.location.href = data.checkoutUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ocurrió un error.");
      setStep("error");
    }
  }

  return (
    <div className="fixed inset-0 z-[90]">
      <div className="absolute inset-0 overflow-hidden bg-[#2A1520]/35">
        <div className="absolute inset-0 scale-[1.02] bg-[#FFF8EF] p-6 blur-[10px]" aria-hidden="true">
          <div className="mx-auto max-w-2xl rounded-[2rem] bg-white p-8 opacity-90">
            <p className="font-hand text-2xl text-[#C81443]">Para: {recipient}</p>
            <h2 className="mt-4 font-display text-4xl text-[#451328]">{draft.title || "Tu carta"}</h2>
            <p className="mt-5 whitespace-pre-line text-lg leading-8 text-[#3A252C]">{draft.message?.slice(0, 240) || ""}</p>
          </div>
        </div>
        <div className="absolute inset-x-0 top-0 mx-auto max-w-2xl px-6 pt-8" aria-hidden="true">
          <div className="rounded-[1.5rem] bg-white/70 p-5 backdrop-blur-[2px]">
            <p className="font-hand text-2xl text-[#C81443]">Para: {recipient}</p>
            <h2 className="mt-2 font-display text-3xl text-[#451328]">{draft.title || "Tu carta"}</h2>
            <p className="mt-3 line-clamp-2 whitespace-pre-line text-base leading-7 text-[#3A252C]">{draft.message?.slice(0, 160) || "Tu mensaje está listo."}</p>
          </div>
        </div>
        <button type="button" className="absolute inset-0" aria-label="Cerrar" onClick={onClose} />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] border border-[#EADCDD] bg-white p-5 shadow-[0_-10px_40px_rgba(42,21,32,0.18)] sm:bottom-6 sm:rounded-[2rem] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-[#C81443] uppercase">
              {isPaid ? "Tu carta ya está publicada" : "Sellar tu carta"}
            </p>
            <h3 className="mt-2 font-display text-3xl tracking-[-0.02em] text-[#451328]">
              {isPaid ? `Los cambios de ${recipient} se pueden guardar sin volver a pagar.` : `La página para ${recipient} está lista para sellar.`}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="min-h-10 rounded-full px-3 text-sm font-semibold text-[#67414B] hover:bg-[#FFF8EF]">Cerrar</button>
        </div>

        {loadingStatus ? (
          <p className="mt-6 text-sm text-[#67414B]">Cargando...</p>
        ) : isPaid ? (
          <div className="mt-6">
            <div className="rounded-2xl bg-[#FFF9FA] p-4 ring-1 ring-[#EADCDD]">
              <p className="text-sm font-semibold text-[#451328]">Esta carta ya fue pagada.</p>
              <p className="mt-2 text-sm leading-6 text-[#67414B]">
                Puedes editarla y guardar los cambios. No necesitas pagar otra vez.
              </p>
              {publicUrl && (
                <p className="mt-3 break-all text-sm text-[#5A0F24]">
                  Enlace público: <a href={publicUrl} className="font-semibold underline decoration-[#E7C4CC] underline-offset-4" target="_blank" rel="noreferrer">{publicUrl}</a>
                </p>
              )}
            </div>

            {error && <p className="mt-4 rounded-xl bg-[#FFF1F3] px-4 py-3 text-sm text-[#B42318]">{error}</p>}
            {step === "guardado" && <p className="mt-4 rounded-xl bg-[#F3FAF5] px-4 py-3 text-sm text-[#2F6B45]">Cambios guardados.</p>}

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={handleSaveChanges}
                disabled={step === "procesando"}
                className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-[#C81443] px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_24px_rgba(179,23,58,0.20)] hover:bg-[#A10E35] disabled:opacity-60"
              >
                {step === "procesando" ? "Guardando..." : "Guardar cambios"}
              </button>
              {publicUrl && (
                <a href={publicUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D8B7C0] px-6 py-3 text-base font-bold text-[#451328] hover:bg-[#FFF9FA]">
                  Ver enlace público
                </a>
              )}
              <button type="button" onClick={onClose} className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D8B7C0] px-6 py-3 text-base font-bold text-[#451328] hover:bg-[#FFF9FA]">
                Seguir editando
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-5">
              <p className="text-sm font-semibold text-[#451328]">¿Desde dónde vas a pagar?</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <button type="button" onClick={() => setCurrency("COP")} className={["rounded-2xl border p-3 text-left transition-all", currency === "COP" ? "border-[#C81443] bg-[#FFF9FA] ring-2 ring-[#C81443]/15" : "border-[#EADCDD] bg-white"].join(" ")}>
                  <span className="block text-sm font-bold text-[#451328]">Colombia · pesos</span>
                  <span className="mt-0.5 block text-xs leading-5 text-[#67414B]">Nequi, Daviplata, PSE, Bancolombia y tarjeta.</span>
                </button>
                <button type="button" onClick={() => setCurrency("USD")} className={["rounded-2xl border p-3 text-left transition-all", currency === "USD" ? "border-[#C81443] bg-[#FFF9FA] ring-2 ring-[#C81443]/15" : "border-[#EADCDD] bg-white"].join(" ")}>
                  <span className="block text-sm font-bold text-[#451328]">Internacional · dólares</span>
                  <span className="mt-0.5 block text-xs leading-5 text-[#67414B]">Tarjeta de crédito o débito en USD.</span>
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {plans.map((p) => (
                <button key={p.id} type="button" onClick={() => setPlanId(p.id)} className={["rounded-2xl border p-4 text-left transition-all", planId === p.id ? "border-[#C81443] ring-2 ring-[#C81443]/15 bg-[#FFF9FA]" : "border-[#EADCDD] bg-white"].join(" ")}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xl text-[#451328]">{p.name}</span>
                    {p.highlighted && <span className="rounded-full bg-[#C9A45C] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.08em] text-[#3D2A0A] uppercase">La más elegida</span>}
                    {p.testOnly && <span className="rounded-full bg-[#EDE7E8] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.08em] text-[#5A0F24] uppercase">Solo prueba</span>}
                  </div>
                  <p className="mt-2 text-2xl font-semibold text-[#451328]">{p.testOnly ? "$0" : formatPrice(getPlanAmount(p, currency), currency)}</p>
                  <p className="mt-2 text-sm leading-6 text-[#67414B]">{p.features.join(" · ")}</p>
                </button>
              ))}
            </div>

            {tooManyPhotos && (
              <p className="mt-4 rounded-xl bg-[#FFF1F3] px-4 py-3 text-sm text-[#B42318]">
                Tu carta tiene {photoCount} fotos y el plan {plan.name} permite máximo {plan.photoLimit}. Quita fotos o elige el plan Especial.
              </p>
            )}

            <p className="mt-5 text-sm text-[#67414B]">
              {plan.testOnly
                ? "Modo prueba: activa la carta sin cobro real para verificar enlace y correo. El enlace de prueba queda activo por 7 días."
                : `El enlace queda activo por ${plan.linkDurationLabel}. Precio total, sin cargos ocultos.`}
            </p>

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-[#451328]">Tu correo</span>
                <span className="mt-1 block text-sm text-[#67414B]">Te enviaremos el enlace y el acceso privado de edición. Guárdalo también al finalizar.</span>
                <input type="email" className="mt-2 min-h-12 w-full rounded-xl border border-[#E2CBCD] bg-white px-4 py-3 text-base text-[#2A1520] outline-none focus:border-[#C98A98]" placeholder="tu@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              <label className="flex items-start gap-3 text-sm leading-6 text-[#67414B]">
                <input type="checkbox" className="mt-1 accent-[#C81443]" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
                <span>
                  Acepto los <Link href="/terminos" className="font-semibold text-[#C81443] underline decoration-[#F0C9D3] underline-offset-4">Términos</Link> y la <Link href="/privacidad" className="font-semibold text-[#C81443] underline decoration-[#F0C9D3] underline-offset-4">Política de privacidad</Link>.
                </span>
              </label>
            </div>

            {error && <p className="mt-4 rounded-xl bg-[#FFF1F3] px-4 py-3 text-sm text-[#B42318]">{error}</p>}

            <div className="mt-5 space-y-3">
              <button type="button" onClick={handlePay} disabled={tooManyPhotos || step === "procesando" || step === "redirigiendo"} className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-[#C81443] px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_24px_rgba(179,23,58,0.20)] hover:bg-[#A10E35] disabled:opacity-60">
                {step === "procesando" ? "Preparando..." : step === "redirigiendo" ? "Redirigiendo..." : plan.testOnly ? "Activar prueba gratis y publicar mi página" : `Pagar ${formatPrice(getPlanAmount(plan, currency), currency)} y publicar mi página`}
              </button>
              <button type="button" onClick={onClose} className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D8B7C0] px-6 py-3 text-base font-bold text-[#451328] hover:bg-[#FFF9FA]">
                Seguir editando
              </button>
            </div>

            <div className="mt-5 border-t border-[#EADCDD] pt-4 text-xs leading-5 text-[#7A6168]">
              <p>{currency === "COP" ? "Pago procesado por Wompi (Bancolombia). Elige Nequi, Daviplata, PSE, Bancolombia o tarjeta en el pago seguro." : "Pago procesado por Paddle (vendedor oficial / merchant of record). Los métodos con tarjeta disponibles dependen de tu país y se muestran en el pago seguro."}</p>
              <p className="mt-2">Paga quien crea la página. Quien la recibe la abre gratis. El enlace se activa solo cuando el pago se confirma.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
