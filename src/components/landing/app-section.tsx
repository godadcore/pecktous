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
      className={`relative overflow-hidden rounded-[1.6rem] border-[4px] border-ink bg-[#0b0f0d] shadow-[0_24px_50px_rgba(0,0,0,0.28)] sm:rounded-[2rem] sm:border-[5px] ${className}`}
    >
      <div className="absolute left-1/2 top-1.5 z-20 h-3 w-16 -translate-x-1/2 rounded-full bg-black/90 sm:h-3.5 sm:w-20" />
      <div className="relative aspect-[9/19] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 42vw, 200px"
          className="object-contain object-top"
        />
      </div>
    </div>
  );
}

export function AppSection() {
  return (
    <section
      id="app"
      className="overflow-x-clip bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-hidden rounded-[28px] bg-forest px-4 pb-8 pt-8 sm:overflow-visible sm:rounded-[36px] sm:px-8 sm:pb-10 sm:pt-10 lg:px-12 lg:pt-12"
        >
          <div className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 sm:top-5">
            <PecktousLogo
              tone="lilac"
              className="size-9 drop-shadow-[0_0_18px_rgba(201,177,255,0.9)] sm:size-10"
            />
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative mx-auto mt-6 flex w-full max-w-[480px] items-end justify-center gap-2 sm:mt-4 sm:min-h-[380px] sm:gap-5">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-[47%] max-w-[170px] self-end sm:max-w-[190px]"
              >
                <PhoneFrame
                  src="/images/pecktous-phone-home.jpg"
                  alt="Pecktous home screen"
                />
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20 mb-3 w-[47%] max-w-[170px] self-end sm:mb-4 sm:max-w-[190px]"
              >
                <PhoneFrame
                  src="/images/pecktous-phone-wallet.jpg"
                  alt="Pecktous wallet screen"
                />
              </motion.div>
            </div>

            <div className="flex flex-col items-stretch gap-3 sm:items-start lg:items-end lg:pb-6">
              <Link
                href="/signup"
                className="chevron-pulse inline-flex items-center justify-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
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
                className="inline-flex items-center justify-center gap-3 rounded-full bg-lilac px-5 py-3 text-sm font-semibold text-forest-deep shadow-sm transition hover:scale-[1.02]"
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
