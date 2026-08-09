import { hero } from "@/data/content";
import { HeroCarousel } from "./HeroCarousel";
import { Button } from "@/components/ui";

export function Hero() {
  return (
    <section id="home" className="bg-soft">
      <div className="container-page grid min-h-[555px] items-center gap-4 py-12 lg:grid-cols-[1fr_1.02fr] lg:py-8">
        <div className="max-w-[650px]">
          <h1 className="hero-title text-[48px] font-bold leading-[1.1] tracking-[-1.2px] text-[#4d4d4d] sm:text-[58px] lg:text-[64px]">
            <span className="block">{hero.title[0]}</span>
            <span className="block text-brand">{hero.title[1]}</span>
          </h1>
          <p className="hero-desc mt-6 max-w-[610px] text-[15px] leading-6 text-[#717171]">
            {hero.description}
          </p>
          <Button href={hero.button.href} className="hero-cta mt-8">
            {hero.button.label}
          </Button>
        </div>
        <div className="hero-visual">
          <HeroCarousel slides={hero.slides} />
        </div>
      </div>
    </section>
  );
}
