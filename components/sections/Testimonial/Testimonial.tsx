"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { testimonial, clients } from "@/data/content";
import { useScrollReveal } from "@/hooks";
import { cn } from "@/lib/utils";

export function Testimonial() {
  const img = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });
  const content = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="testimonial" className="bg-[#f5f7fa] py-14 sm:py-20">
      <div className="container-page">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
          {/* Image */}
          <div
            ref={img.ref}
            className={cn("reveal-left flex-shrink-0", img.visible && "visible")}
          >
            <div className="relative h-[280px] w-[280px] overflow-hidden rounded-2xl shadow-xl sm:h-[320px] sm:w-[320px]">
              <Image
                src={testimonial.image}
                alt="Customer testimonial"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Content */}
          <div
            ref={content.ref}
            className={cn("reveal-right flex flex-col justify-between", content.visible && "visible")}
          >
            <p className="text-[15px] leading-[1.75] text-[#717171]">{testimonial.quote}</p>

            <div className="mt-6">
              <h3 className="text-[20px] font-bold text-[#4caf7d]">{testimonial.name}</h3>
              <p className="mt-1 text-[14px] text-[#8995a5]">{testimonial.company}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              {clients.logos.map((logo) => (
                <Image
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  width={50}
                  height={32}
                  className="h-7 w-auto object-contain grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
                />
              ))}
              <div className="hidden h-6 w-px bg-gray-300 sm:block" />
              <a
                href="#customers"
                className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#4caf7d]"
              >
                {testimonial.linkLabel}
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
