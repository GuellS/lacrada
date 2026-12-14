import Link from "next/link";
import { HeroScrollIntro } from "@/components/home/hero-scroll-intro";
import { HeroMobile } from "@/components/home/hero-mobile";
import { TemplateGallery } from "@/components/home/template-gallery";
import { HowItWorks } from "@/components/home/how-it-works";
import { Pricing } from "@/components/home/pricing";
import { Faq } from "@/components/home/faq";
import { copy } from "@/content/es";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroScrollIntro />
      <HeroMobile />

      <section id="crear" className="scroll-mt-24 border-y border-[#EADCDD] bg-[#FFFDF9] py-14 md:py-20">
        <div className="section-shell text-center">
          <p className="font-hand text-3xl text-[#891339]">Ahora te toca a ti</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl leading-tight tracking-[-0.02em] text-[#451328] sm:text-4xl">
            Crea una carta que también se abra así.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-[#67414B]">
            Elige una plantilla, escribe a tu ritmo y compártela cuando se sienta lista.
          </p>
          <Link
            href="/plantillas"
            className="mt-8 inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#C81443] px-8 py-3.5 text-base font-bold text-white shadow-[0_10px_24px_rgba(200,20,67,0.20)] transition-colors hover:bg-[#A10E35]"
          >
            Crear mi carta
          </Link>
          <p className="mt-4 text-sm text-[#67414B]">{copy.hero.note}</p>
        </div>
      </section>

      <TemplateGallery />
      <HowItWorks />
      <Pricing />
      <Faq />
    </main>
  );
}
