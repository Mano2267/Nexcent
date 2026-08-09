"use client";

import { services } from "@/data/content";
import { Icon } from "@/components/ui";
import { useScrollReveal } from "@/hooks";
import { cn } from "@/lib/utils";
import type { IconName } from "@/types";

export function Services() {
  const heading = useScrollReveal<HTMLDivElement>();
  const grid = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="services" className="bg-white py-12">
      <div className="container-page text-center">
        <div ref={heading.ref} className={cn("reveal", heading.visible && "visible")}>
          <h2 className="section-title mx-auto max-w-[650px]">
            {services.title[0]}
            <br />
            {services.title[1]}
          </h2>
          <p className="muted mt-3 text-[16px]">{services.subtitle}</p>
        </div>

        <div ref={grid.ref} className="stagger mt-8 grid gap-6 md:grid-cols-3">
          {services.cards.map((card) => (
            <article
              key={card.title.join("-")}
              className={cn(
                "reveal group min-h-[250px] cursor-default border border-[#f0f0f0] px-8 py-7",
                "shadow-[0_2px_8px_rgba(0,0,0,.02)] transition-all duration-300",
                "hover:-translate-y-2 hover:border-brand/20 hover:shadow-[0_16px_40px_rgba(76,175,80,.12)]",
                grid.visible && "visible"
              )}
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#e8f5e9] text-[#1b5e20] transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                <Icon name={card.icon as IconName} size={27} strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-[28px] font-bold leading-[1.05] text-[#4d4d4d]">
                {card.title[0]}
                <br />
                {card.title[1]}
              </h3>
              <p className="muted mx-auto mt-4 max-w-[285px] text-[14px] leading-5">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
