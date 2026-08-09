"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { blog } from "@/data/content";
import { useScrollReveal } from "@/hooks";
import { cn } from "@/lib/utils";

export function Blog() {
  const heading = useScrollReveal<HTMLDivElement>();
  const grid = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="faq" className="bg-white py-12 sm:py-16">
      <div className="container-page text-center">
        <div ref={heading.ref} className={cn("reveal", heading.visible && "visible")}>
          <h2 className="section-title">{blog.title}</h2>
          <p className="muted mx-auto mt-3 max-w-[690px] text-[16px] leading-6">
            {blog.description}
          </p>
        </div>

        <div ref={grid.ref} className="stagger mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
          {blog.posts.map((post) => (
            <article
              key={post.title}
              className={cn(
                "reveal group relative cursor-pointer pb-10",
                grid.visible && "visible"
              )}
            >
              <div className="overflow-hidden rounded-lg">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={370}
                  height={287}
                  className="h-[287px] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-6 top-[190px] min-h-[177px] rounded-lg bg-soft px-4 py-5 shadow-card transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_32px_rgba(0,0,0,.12)]">
                <h3 className="text-[20px] font-semibold leading-7 text-[#717171]">
                  {post.title}
                </h3>
                <a
                  href="#blog"
                  className="group/link mt-7 inline-flex items-center gap-3 text-[18px] font-semibold text-brand"
                >
                  Readmore
                  <ArrowRight
                    size={19}
                    className="transition-transform duration-200 group-hover/link:translate-x-1"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
