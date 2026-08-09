import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-soft text-center px-6">
      <p className="text-[120px] font-black leading-none text-brand opacity-20 select-none">
        404
      </p>
      <h1 className="mt-4 text-[36px] font-bold text-[#4d4d4d]">
        Page not found
      </h1>
      <p className="mt-3 max-w-[420px] text-[15px] leading-relaxed text-[#717171]">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
        have moved or never existed.
      </p>
      <Link
        href="/"
        className="brand-btn mt-8"
      >
        ← Back to {SITE_NAME}
      </Link>
    </main>
  );
}
