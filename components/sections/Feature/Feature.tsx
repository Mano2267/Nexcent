"use client";

import Image from "next/image";
import { features } from "@/data/content";
import { useScrollReveal } from "@/hooks";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { FeatureItem } from "@/types";

interface FeatureProps {
  /** Index into the features array: 0 = first, 1 = second */
  index: 0 | 1;
}

function FeatureRow({ feature, index }: { feature: FeatureItem; index: number }) {
  const isOdd = index % 2 !== 0;
  const img = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });
  const text = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-[420px_1fr] lg:gap-16 lg:py-16">
      <div
        ref={img.ref}
        className={cn(
          "relative h-[330px]",
          isOdd ? "lg:order-2 reveal-right" : "reveal-left",
          img.visible && "visible"
        )}
      >
        <Image
          src={feature.image}
          alt="Feature illustration"
          fill
          sizes="420px"
          className="object-contain transition-transform duration-700 hover:scale-105"
        />
      </div>

      <div
        ref={text.ref}
        className={cn(
          isOdd ? "lg:order-1 reveal-left" : "reveal-right",
          text.visible && "visible"
        )}
      >
        <h2 className="section-title max-w-[620px]">{feature.title}</h2>
        <p className="muted mt-5 max-w-[690px] text-[15px] leading-[1.5]">
          {feature.body}
        </p>
        <Button className="mt-8">{feature.button}</Button>
      </div>
    </div>
  );
}

export function Feature({ index }: FeatureProps) {
  const feature = features[index];
  return (
    <section id={feature.id} className="bg-white">
      <FeatureRow feature={feature} index={index} />
    </section>
  );
}
