"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserIcon } from "@hugeicons/core-free-icons";
import { motion } from "framer-motion";
import { PecktousLogo } from "./pecktous-logo";

const links = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
];

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-forest/10 bg-mist/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2" aria-label="Pecktous home">
            <PecktousLogo className="size-7" />
            <span className="font-display text-sm font-semibold tracking-tight text-forest-deep">
              Pecktous
            </span>
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group flex items-center gap-1.5 text-[13px] font-medium text-ink/80 transition-colors hover:text-forest-deep"
              >
                <span className="text-[10px] text-forest/40 transition-colors group-hover:text-forest">
                  +
                </span>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="rounded-full bg-forest/5 px-3.5 py-2 text-[13px] font-medium text-forest-deep/80 transition-colors hover:bg-forest/10 hover:text-forest-deep"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-forest-deep shadow-[0_1px_0_rgba(0,0,0,0.04)] ring-1 ring-forest/10 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Sign up
          </Link>
          <Link
            href="/login"
            aria-label="Account"
            className="grid size-9 place-items-center rounded-full bg-white/70 text-forest-deep ring-1 ring-forest/10"
          >
            <HugeiconsIcon icon={UserIcon} size={16} strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
