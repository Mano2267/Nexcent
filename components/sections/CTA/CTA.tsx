"use client";

import { cta } from "@/data/content";
import { useScrollReveal } from "@/hooks";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export function CTA() {
  const section = useScrollReveal<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section className="bg-soft py-12 sm:py-10">
      <div
        ref={section.ref}
        className={cn("container-page text-center reveal-scale", section.visible && "visible")}
      >
        <h2 className="mx-auto max-w-[720px] text-[48px] font-bold leading-[1.05] tracking-[-1.4px] text-navy sm:text-[62px]">
          {cta.title[0]}
          <br />
          {cta.title[1]}
        </h2>
        <Button className="mt-10">
          {cta.button}
          <span className="ml-2">→</span>
        </Button>
      </div>
    </section>
  );
}
