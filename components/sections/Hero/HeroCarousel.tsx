"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Slide } from "@/types";

interface HeroCarouselProps {
  slides: Slide[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((c) => (c + 1) % slides.length),
      4500
    );
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative mx-auto flex h-[350px] w-full max-w-[560px] items-center justify-center lg:h-[430px]">
      {slides.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="(max-width: 1024px) 90vw, 560px"
          className={`object-contain transition-opacity duration-500 ${
            index === active ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
      ))}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setActive(index)}
            className={`h-2.5 w-2.5 rounded-full border transition-colors ${
              index === active ? "bg-brand border-brand" : "bg-white border-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
