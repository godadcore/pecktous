"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  Menu01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { motion, AnimatePresence } from "framer-motion";
import { PecktousLogo } from "./pecktous-logo";

const links = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-forest/10 bg-mist/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-3 px-4 sm:h-[68px] sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6 lg:gap-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2"
            aria-label="Pecktous home"
            onClick={() => setOpen(false)}
          >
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

        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link
            href="/login"
            className="hidden rounded-full bg-forest/5 px-3.5 py-2 text-[13px] font-medium text-forest-deep/80 transition-colors hover:bg-forest/10 hover:text-forest-deep sm:inline-flex"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-white px-3 py-2 text-[12px] font-semibold text-forest-deep shadow-[0_1px_0_rgba(0,0,0,0.04)] ring-1 ring-forest/10 transition hover:-translate-y-0.5 hover:shadow-md sm:px-4 sm:text-[13px]"
          >
            Sign up
          </Link>
          <Link
            href="/login"
            aria-label="Account"
            className="hidden size-9 place-items-center rounded-full bg-white/70 text-forest-deep ring-1 ring-forest/10 sm:grid"
          >
            <HugeiconsIcon icon={UserIcon} size={16} strokeWidth={1.8} />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-full bg-white text-forest-deep ring-1 ring-forest/10 md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            <HugeiconsIcon
              icon={open ? Cancel01Icon : Menu01Icon}
              size={18}
              strokeWidth={1.8}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-forest/10 bg-mist md:hidden"
          >
            <div className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-3 text-sm font-medium text-ink hover:bg-white"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-sm font-medium text-forest-deep hover:bg-white"
              >
                Log in
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
