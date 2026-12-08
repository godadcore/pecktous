"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { PecktousLogo } from "./pecktous-logo";

function PhoneFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink shadow-[0_30px_60px_rgba(0,0,0,0.28)] ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-20 h-4 w-24 -translate-x-1/2 rounded-full bg-black" />
      <div className="relative aspect-[9/19.5] w-full">
        <Image src={src} alt={alt} fill sizes="180px" className="object-cover" />
      </div>
    </div>
  );
}

export function AppSection() {
  return (
    <section id="app" className="bg-white px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-visible rounded-[36px] bg-forest px-5 pb-6 pt-4 sm:px-8 lg:px-12 lg:pb-7 lg:pt-5"
        >
          <div className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2">
            <PecktousLogo
              tone="lilac"
              className="size-10 drop-shadow-[0_0_18px_rgba(201,177,255,0.9)]"
            />
          </div>

          <div className="grid items-end gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative mx-auto flex h-[250px] w-full max-w-[480px] items-end justify-center sm:h-[280px]">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-4 -top-10 z-10 w-[150px] sm:left-10 sm:w-[168px]"
              >
                <PhoneFrame
                  src="/images/pecktous-phone-home.jpg"
                  alt="Pecktous home screen"
                />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-2 -top-2 z-20 w-[150px] sm:right-8 sm:w-[168px]"
              >
                <PhoneFrame
                  src="/images/pecktous-phone-wallet.jpg"
                  alt="Pecktous wallet screen"
                />
              </motion.div>
            </div>

            <div className="flex flex-col items-start gap-3 pb-4 lg:items-end lg:pb-8">
              <Link
                href="/signup"
                className="chevron-pulse inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
              >
                Open a card
                <span className="flex items-center gap-[1px] text-[11px] tracking-[0.2em]">
                  <span>&gt;</span>
                  <span>&gt;</span>
                  <span>&gt;</span>
                </span>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-3 rounded-full bg-lilac px-5 py-3 text-sm font-semibold text-forest-deep shadow-sm transition hover:scale-[1.02]"
              >
                Get the App
                <span className="grid size-6 place-items-center rounded-md bg-forest-deep text-white">
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={14}
                    strokeWidth={2}
                  />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
