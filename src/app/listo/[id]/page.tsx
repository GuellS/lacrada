import type { Metadata } from "next";
import { Suspense } from "react";
import { ListoClient } from "@/components/payments/listo-client";

export const metadata: Metadata = {
  title: "Tu carta está lista",
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ref?: string }>;
};

export default function ListoPage({ params, searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <main className="flex-1 py-20">
          <div className="section-shell text-center">
            <p className="font-hand text-2xl text-[#8A5A67]">Cargando...</p>
          </div>
        </main>
      }
    >
      <ListoContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ListoContent({ params, searchParams }: Props) {
  const { id } = await params;
  const sp = await searchParams;
  return <ListoClient cartaId={id} referencia={sp.ref ?? null} />;
}
