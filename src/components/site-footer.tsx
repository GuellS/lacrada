import Link from "next/link";
import { Logo } from "@/components/logo";
import { copy } from "@/content/es";

const legalLinks = [
  { href: "/terminos", label: copy.footer.links.terms },
  { href: "/privacidad", label: copy.footer.links.privacy },
  { href: "/reembolsos", label: copy.footer.links.refunds },
  { href: "/reportar", label: copy.footer.links.report },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#EADCDD] bg-[#FFF9FA]">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr] md:items-end">
        <div>
          <Logo />
          <p className="mt-5 max-w-md font-hand text-3xl leading-9 text-[#891339]/85">
            {copy.footer.madeWith}
          </p>
          <p className="mt-4 max-w-md text-base leading-7 text-[#67414B]">
            Hecho con cariño para decir lo que importa.
          </p>
          <Link
            href="/plantillas"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#C81443] px-6 py-3 text-base font-bold text-white transition-colors hover:bg-[#A10E35]"
          >
            Crear mi carta
          </Link>
        </div>

        <div className="md:justify-self-end">
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#67414B] underline decoration-[#E7C4CC] underline-offset-4 transition-colors hover:text-[#451328]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="mt-5 text-sm text-[#67414B] md:text-right">
            {copy.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
