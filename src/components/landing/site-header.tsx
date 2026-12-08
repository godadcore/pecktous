"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { UserIcon } from "@hugeicons/core-free-icons";
import { motion } from "framer-motion";
import { ProsLogo } from "./pros-logo";

const links = [
  { label: "Home", href: "#top" },
  { label: "About us", href: "#experts" },
  { label: "Products", href: "#products" },
  { label: "Pricing", href: "#app" },
];

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-black/5 bg-pros-mist/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <a href="#top" className="flex items-center gap-2" aria-label="PROS home">
            <ProsLogo className="size-7" />
          </a>
          <nav className="hidden items-center gap-5 md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center gap-1.5 text-[13px] font-medium text-pros-ink/80 transition-colors hover:text-pros-ink"
              >
                <span className="text-[10px] text-pros-ink/35 transition-colors group-hover:text-pros-ink/70">
                  +
                </span>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#login"
            className="rounded-full bg-black/[0.04] px-3.5 py-2 text-[13px] font-medium text-pros-ink/75 transition-colors hover:bg-black/[0.07] hover:text-pros-ink"
          >
            Log in
          </a>
          <a
            href="#signup"
            className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-pros-ink shadow-[0_1px_0_rgba(0,0,0,0.04)] ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Sign up
          </a>
          <button
            type="button"
            aria-label="Account"
            className="grid size-9 place-items-center rounded-full bg-white/70 text-pros-ink ring-1 ring-black/5"
          >
            <HugeiconsIcon icon={UserIcon} size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
