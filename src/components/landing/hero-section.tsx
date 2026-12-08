"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import { PeckCard } from "./xpros-card";

export function HeroSection() {
  return (
    <section id="top" className="relative bg-mist px-3 pb-0 pt-4 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-forest via-[#356f55] to-forest-deep px-6 pb-24 pt-8 sm:px-10 sm:pt-10 lg:min-h-[480px] lg:overflow-visible lg:px-14 lg:pb-28 lg:pt-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(201,177,255,0.28),transparent_38%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-sand/50 to-transparent" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="max-w-[34rem]">
              <div className="mb-5 flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] text-white/75">
                <span>01</span>
                <span className="tracking-[0.42em]">••••••••</span>
              </div>
              <p className="mb-5 max-w-[240px] text-[12px] leading-5 text-white/75">
                Move money, pay people, and keep every balance clear with one
                Pecktous card.
              </p>
              <h1 className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-white">
                Banking
                <br />
                built for
                <br />
                calm money
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/signup"
                  className="chevron-pulse inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
                >
                  Open a card
                  <span className="flex items-center gap-[1px] text-[11px] tracking-[0.2em]">
                    <span>&gt;</span>
                    <span>&gt;</span>
                    <span>&gt;</span>
                  </span>
                </Link>
                <p className="max-w-[180px] text-[11px] leading-4 text-lilac-soft/90">
                  A quieter way to spend, save, and stay in control.
                </p>
              </div>
            </div>

            <div className="relative mx-auto h-[280px] w-full max-w-[560px] overflow-visible sm:h-[320px] lg:h-[360px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="absolute right-[28%] top-8 h-[210px] w-[220px] border border-lilac/80 sm:right-[30%] sm:h-[240px] sm:w-[250px]"
              >
                <span className="absolute -left-[3px] -top-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute -right-[3px] -top-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute -bottom-[3px] -left-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute -bottom-[3px] -right-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-lilac/40" />
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-lilac/40" />
                <p className="absolute bottom-5 left-5 text-[10px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-lilac-soft">
                  Simple
                  <br />
                  Shielded
                  <br />
                  Flexible
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 90, rotate: 28 }}
                animate={{ opacity: 1, x: 0, rotate: -22 }}
                transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -right-16 top-20 sm:-right-20 sm:top-24 lg:-right-24"
              >
                <div className="float-med">
                  <PeckCard
                    className="shadow-[0_28px_70px_rgba(0,0,0,0.28)]"
                    showMeta={false}
                  />
                </div>
              </motion.div>

              <div className="absolute bottom-3 right-16 flex gap-2">
                <span className="size-2 rounded-full bg-lilac" />
                <span className="size-2 rounded-full border border-lilac/80" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-20 -mt-14 overflow-hidden rounded-b-[28px] bg-[linear-gradient(180deg,#d9d1e8_0%,#e7dfd8_55%,#efe8e2_100%)] px-4 pb-5 pt-8 sm:-mt-16 sm:px-8">
          <div className="flex items-end gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.65 }}
              className="float-slow relative h-[7.25rem] w-[7.25rem] shrink-0 overflow-hidden rounded-[22px] bg-[#5d675f]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#9aa89d,transparent_55%),repeating-linear-gradient(115deg,rgba(255,255,255,0.08)_0_2px,transparent_2px_8px)]" />
            </motion.div>

            <motion.div
              initial={{ y: 42, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.62, duration: 0.65 }}
              className="float-med relative h-32 w-36 shrink-0 overflow-hidden rounded-[24px]"
            >
              <Image
                src="/images/pecktous-tile-purple.jpg"
                alt=""
                fill
                sizes="144px"
                className="object-cover"
              />
              <Image
                src="/images/avatar-1.jpg"
                alt=""
                width={56}
                height={56}
                className="absolute left-3 top-3 size-10 rounded-full object-cover ring-2 ring-white/75"
              />
            </motion.div>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.65 }}
              className="float-fast grid h-[7.25rem] w-[7.25rem] shrink-0 place-items-center rounded-[22px] bg-lilac text-forest-deep"
            >
              <HugeiconsIcon icon={CreditCardIcon} size={34} strokeWidth={1.6} />
            </motion.div>

            <motion.div
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.78, duration: 0.6 }}
              className="float-med flex h-12 shrink-0 items-center gap-2 rounded-full bg-white/92 px-3 text-[12px] font-medium text-ink shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <Image
                src="/images/avatar-1.jpg"
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full object-cover"
              />
              High-yield pockets
            </motion.div>

            <motion.div
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.86, duration: 0.6 }}
              className="float-slow flex h-12 shrink-0 items-center gap-2 rounded-full bg-white/92 px-3 text-[12px] font-medium text-ink shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <span className="grid size-7 place-items-center rounded-full bg-forest-deep text-white">
                <HugeiconsIcon icon={CreditCardIcon} size={13} strokeWidth={1.8} />
              </span>
              Zero hidden fees
            </motion.div>

            <motion.div
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.94, duration: 0.6 }}
              className="float-fast flex h-12 shrink-0 items-center gap-2 rounded-full bg-white/92 px-3 text-[12px] font-medium text-ink shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <Image
                src="/images/avatar-2.jpg"
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full object-cover"
              />
              Real cashback
            </motion.div>

            <motion.div
              initial={{ y: 38, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.02, duration: 0.65 }}
              className="float-slow relative h-[7.25rem] w-36 shrink-0 overflow-hidden rounded-[22px]"
            >
              <Image
                src="/images/pecktous-tile-purple.jpg"
                alt=""
                fill
                sizes="144px"
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_28%,rgba(255,255,255,0.35)_48%,transparent_68%)]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
