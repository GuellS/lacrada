import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 py-16 md:py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-hand text-3xl text-seal">Ups...</p>
          <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] text-wine">
            Esta página no existe
          </h1>
          <p className="mt-4 text-lg leading-8 text-ink-muted">
            El enlace puede estar incompleto o la página ya no está aquí.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-seal px-7 py-3 text-base font-bold text-white transition-colors hover:bg-seal-dark"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
