"use client";

import { useState } from "react";

type Carta = {
  id: string;
  slug: string;
  plantilla: string;
  plan: string;
  estado: string;
  email: string | null;
  creada_en: string;
  actualizada_en: string;
  expira_en: string | null;
};

type Pago = {
  id: string;
  referencia: string;
  pasarela: string;
  transaccion_id: string | null;
  monto: number;
  moneda: string;
  estado: string;
  fecha: string;
};

export function AdminClient() {
  const [secret, setSecret] = useState("");
  const [q, setQ] = useState("");
  const [cartas, setCartas] = useState<Carta[]>([]);
  const [selected, setSelected] = useState<{ carta: Carta; pagos: Pago[] } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function search(e?: React.FormEvent) {
    e?.preventDefault();
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/letters?q=${encodeURIComponent(q)}`, {
        headers: { "x-admin-secret": secret },
        cache: "no-store",
      });
      const data = (await res.json()) as { cartas?: Carta[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Error");
      setCartas(data.cartas || []);
      setSelected(null);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  async function openCarta(id: string) {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/letters/${id}`, {
        headers: { "x-admin-secret": secret },
        cache: "no-store",
      });
      const data = (await res.json()) as { carta?: Carta; pagos?: Pago[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Error");
      setSelected({ carta: data.carta as Carta, pagos: (data.pagos || []) as Pago[] });
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  async function resend(id: string) {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/letters/${id}/resend`, {
        method: "POST",
        headers: { "x-admin-secret": secret },
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error || "Error");
      setMsg("Correo reenviado.");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex-1 py-10">
      <div className="section-shell max-w-5xl">
        <h1 className="font-display text-4xl tracking-[-0.02em] text-[#5A0F24]">Admin</h1>
        <p className="mt-2 text-sm text-[#6A4F58]">Herramienta interna. Requiere <code>ADMIN_SECRET</code>.</p>

        <form onSubmit={search} className="mt-6 grid gap-3 rounded-2xl border border-[#ECDADF] bg-white p-4 sm:grid-cols-[1fr_1fr_auto]">
          <label className="block">
            <span className="text-xs font-semibold text-[#5A0F24]">Secret</span>
            <input type="password" value={secret} onChange={(e) => setSecret(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-[#E2CBCD] px-3" />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5A0F24]">Buscar (correo, slug o id)</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-[#E2CBCD] px-3" placeholder="correo@ejemplo.com" />
          </label>
          <div className="flex items-end">
            <button type="submit" disabled={loading} className="min-h-11 rounded-full bg-[#B3173A] px-5 text-sm font-bold text-white disabled:opacity-60">
              {loading ? "Buscando..." : "Buscar"}
            </button>
          </div>
        </form>

        {msg && <p className="mt-4 rounded-xl bg-[#FFF8F9] px-4 py-3 text-sm text-[#5A0F24] ring-1 ring-[#F0DEE2]">{msg}</p>}

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-[#ECDADF] bg-white p-4">
            <h2 className="font-semibold text-[#5A0F24]">Cartas</h2>
            <div className="mt-3 space-y-2">
              {cartas.map((c) => (
                <button key={c.id} type="button" onClick={() => openCarta(c.id)} className="w-full rounded-xl border border-[#F0DEE2] p-3 text-left hover:bg-[#FFF8F9]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#5A0F24]">{c.email || "(sin correo)"}</span>
                    <span className="text-xs text-[#6A4F58]">{c.estado}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#6A4F58]">{c.plantilla} · {c.plan} · {c.slug}</p>
                </button>
              ))}
              {cartas.length === 0 && <p className="text-sm text-[#6A4F58]">Sin resultados.</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-[#ECDADF] bg-white p-4">
            <h2 className="font-semibold text-[#5A0F24]">Detalle</h2>
            {selected ? (
              <div className="mt-3 space-y-3 text-sm text-[#3A252C]">
                <p><span className="font-semibold">ID:</span> {selected.carta.id}</p>
                <p><span className="font-semibold">Slug:</span> {selected.carta.slug}</p>
                <p><span className="font-semibold">Estado:</span> {selected.carta.estado}</p>
                <p><span className="font-semibold">Plan:</span> {selected.carta.plan}</p>
                <p><span className="font-semibold">Email:</span> {selected.carta.email || "-"}</p>
                <p><span className="font-semibold">Expira:</span> {selected.carta.expira_en || "-"}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <a href={`/c/${selected.carta.slug}`} target="_blank" rel="noreferrer" className="rounded-full border border-[#D8B7C0] px-4 py-2 text-xs font-bold text-[#5A0F24]">Ver pública</a>
                  <button type="button" onClick={() => resend(selected.carta.id)} className="rounded-full bg-[#B3173A] px-4 py-2 text-xs font-bold text-white">Reenviar correo</button>
                </div>
                <div className="pt-3">
                  <p className="font-semibold text-[#5A0F24]">Pagos</p>
                  <div className="mt-2 space-y-2">
                    {selected.pagos.map((p) => (
                      <div key={p.id} className="rounded-xl bg-[#FFF8F9] p-3 text-xs ring-1 ring-[#F0DEE2]">
                        <p>{p.estado} · {p.moneda} {(p.monto / 100).toFixed(2)} · {p.pasarela}</p>
                        <p className="mt-1 break-all text-[#6A4F58]">ref: {p.referencia}</p>
                        <p className="break-all text-[#6A4F58]">tx: {p.transaccion_id || "-"}</p>
                      </div>
                    ))}
                    {selected.pagos.length === 0 && <p className="text-xs text-[#6A4F58]">Sin pagos.</p>}
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-[#6A4F58]">Selecciona una carta.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
