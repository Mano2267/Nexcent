"use client";

import Image from "next/image";
import { Dribbble, Instagram, Send, Twitter, Youtube } from "lucide-react";
import { footer } from "@/data/content";
import { SOCIAL_LINKS } from "@/lib/constants";

const socialIcons = [
  { Icon: Instagram, href: SOCIAL_LINKS.instagram, label: "Instagram" },
  { Icon: Dribbble, href: SOCIAL_LINKS.dribbble, label: "Dribbble" },
  { Icon: Twitter, href: SOCIAL_LINKS.twitter, label: "Twitter" },
  { Icon: Youtube, href: SOCIAL_LINKS.youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-navy py-12 text-white">
      <div className="container-page grid gap-12 md:grid-cols-[1.55fr_.7fr_.7fr_1fr]">
        {/* Brand column */}
        <div>
          <Image
            src="/assets/logo-dark.png"
            alt="Nexcent"
            width={205}
            height={45}
            className="h-[45px] w-auto object-contain"
          />
          <p className="mt-9 text-[14px] leading-7 text-[#f5f7f9]">
            {footer.copyright[0]}
            <br />
            {footer.copyright[1]}
          </p>
          <div className="mt-8 flex gap-4">
            {socialIcons.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#39464d] transition-colors hover:bg-brand"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Company links */}
        <div>
          <h3 className="text-[18px] font-semibold">Company</h3>
          <ul className="mt-5 space-y-3 text-[14px] text-[#f5f7f9]">
            {footer.company.map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-brand">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support links */}
        <div>
          <h3 className="text-[18px] font-semibold">Support</h3>
          <ul className="mt-5 space-y-3 text-[14px] text-[#f5f7f9]">
            {footer.support.map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-brand">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-[18px] font-semibold">{footer.newsletter}</h3>
          <form
            className="mt-5 flex h-10 overflow-hidden rounded-lg bg-[#4d5b62]"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              aria-label="Email address"
              type="email"
              placeholder={footer.placeholder}
              className="min-w-0 flex-1 bg-transparent px-3 text-[14px] text-white outline-none placeholder:text-[#d9dfe2]"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="w-12 transition-colors hover:bg-brand"
            >
              <Send size={17} className="mx-auto" />
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
