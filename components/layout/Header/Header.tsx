"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { site } from "@/data/content";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Glassmorphism on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = site.navigation.map((n) => n.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/20 bg-white/80 shadow-lg shadow-black/5 backdrop-blur-md"
            : "bg-[#f5f7f9]"
        )}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-8">
          {/* Logo */}
          <a href="#home" aria-label={site.brand} className="shrink-0">
            <Image
              src="/assets/logo-light.png"
              alt={site.brand}
              width={158}
              height={36}
              className="h-9 w-auto object-contain"
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary navigation">
            {site.navigation.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "relative text-[15px] font-medium transition-colors duration-200",
                    "after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full",
                    "after:origin-left after:scale-x-0 after:rounded-full after:bg-brand",
                    "after:transition-transform after:duration-300 hover:text-brand hover:after:scale-x-100",
                    isActive ? "text-brand after:scale-x-100" : "text-[#181818]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA actions */}
          <div className="hidden items-center gap-6 sm:flex">
            {site.actions.map((action) => (
              <Button
                key={action.label}
                href={action.href}
                variant={action.variant}
                size="sm"
              >
                {action.label}
              </Button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="rounded-md p-2 text-[#181818] transition-colors hover:bg-black/5 lg:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 lg:hidden",
            mobileOpen ? "max-h-[400px] border-t border-black/10" : "max-h-0"
          )}
        >
          <nav className="flex flex-col gap-1 bg-white/95 px-6 py-4 backdrop-blur-md">
            {site.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-[15px] text-[#181818] transition-colors hover:bg-[#f0f0f0] hover:text-brand"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex gap-4 border-t border-black/10 pt-3">
              {site.actions.map((action) => (
                <Button
                  key={action.label}
                  href={action.href}
                  variant={action.variant}
                  size="sm"
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {/* Spacer beneath fixed header */}
      <div className="h-[72px]" />
    </>
  );
}
