"use client";

import Image from "next/image";
import { clients } from "@/data/content";
import { useScrollReveal } from "@/hooks";

export function Clients() {
  const heading = useScrollReveal<HTMLDivElement>();
  const ticker = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });

  const logos = [...clients.logos, ...clients.logos];

  return (
    <section className="bg-white py-7 sm:py-10 overflow-hidden">
      <div
        ref={heading.ref}
        className={`container-page text-center reveal ${heading.visible ? "visible" : ""}`}
      >
        <h2 className="section-title">{clients.title}</h2>
        <p className="muted mt-3 text-[16px]">{clients.description}</p>
      </div>

      <div
        ref={ticker.ref}
        className={`mt-10 relative w-full overflow-hidden reveal ${ticker.visible ? "visible" : ""}`}
      >
        {/* Edge fade masks */}
        <div
          className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16"
          style={{ background: "linear-gradient(to right, white, transparent)" }}
        />
        <div
          className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16"
          style={{ background: "linear-gradient(to left, white, transparent)" }}
        />

        <div className="flex clients-track">
          {logos.map((logo, i) => (
            <div key={i} className="flex-shrink-0 flex items-center justify-center px-8">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={90}
                height={48}
                className="h-10 w-auto object-contain grayscale transition-all duration-300 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
