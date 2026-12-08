"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import { PeckCard } from "./peck-card";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-x-clip bg-mist px-3 pb-0 pt-3 sm:px-5 sm:pt-4 lg:px-6">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-forest via-[#356f55] to-forest-deep px-5 pb-20 pt-7 sm:rounded-[32px] sm:px-10 sm:pt-10 lg:min-h-[480px] lg:overflow-visible lg:px-14 lg:pb-28 lg:pt-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(201,177,255,0.28),transparent_38%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-sand/50 to-transparent" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="max-w-[34rem]">
              <div className="mb-4 flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] text-white/75 sm:mb-5">
                <span>01</span>
                <span className="tracking-[0.42em]">••••••••</span>
              </div>
              <p className="mb-4 max-w-[260px] text-[12px] leading-5 text-white/75 sm:mb-5">
                Move money, pay people, and keep every balance clear with one
                Pecktous card.
              </p>
              <h1 className="font-display text-[clamp(2rem,8vw,3.6rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-white">
                Banking
                <br />
                built for
                <br />
                calm money
              </h1>

              <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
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
                <p className="max-w-[220px] text-[11px] leading-4 text-lilac-soft/90">
                  A quieter way to spend, save, and stay in control.
                </p>
              </div>
            </div>

            <div className="relative mx-auto h-[220px] w-full max-w-[420px] sm:h-[300px] sm:max-w-[560px] lg:h-[360px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="absolute right-[18%] top-4 h-[160px] w-[170px] border border-lilac/80 sm:right-[28%] sm:top-8 sm:h-[240px] sm:w-[250px]"
              >
                <span className="absolute -left-[3px] -top-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute -right-[3px] -top-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute -bottom-[3px] -left-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute -bottom-[3px] -right-[3px] size-[6px] rounded-full bg-lilac" />
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-lilac/40" />
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-lilac/40" />
                <p className="absolute bottom-3 left-3 text-[9px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-lilac-soft sm:bottom-5 sm:left-5 sm:text-[10px]">
                  Simple
                  <br />
                  Shielded
                  <br />
                  Flexible
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 60, rotate: 28 }}
                animate={{ opacity: 1, x: 0, rotate: -18 }}
                transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-10 sm:-right-6 sm:top-20 lg:-right-16 lg:top-24"
              >
                <div className="float-med origin-center scale-[0.62] sm:scale-90 lg:scale-100">
                  <PeckCard
                    className="shadow-[0_28px_70px_rgba(0,0,0,0.28)]"
                    showMeta={false}
                  />
                </div>
              </motion.div>

              <div className="absolute bottom-2 right-4 flex gap-2 sm:bottom-3 sm:right-16">
                <span className="size-2 rounded-full bg-lilac" />
                <span className="size-2 rounded-full border border-lilac/80" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-20 -mt-12 overflow-hidden rounded-b-[24px] bg-[linear-gradient(180deg,#d9d1e8_0%,#e7dfd8_55%,#efe8e2_100%)] px-3 pb-4 pt-7 sm:-mt-16 sm:rounded-b-[28px] sm:px-8 sm:pb-5 sm:pt-8">
          <div className="flex items-end gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.65 }}
              className="float-slow relative h-24 w-24 shrink-0 overflow-hidden rounded-[20px] bg-[#5d675f] sm:h-[7.25rem] sm:w-[7.25rem] sm:rounded-[22px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#9aa89d,transparent_55%),repeating-linear-gradient(115deg,rgba(255,255,255,0.08)_0_2px,transparent_2px_8px)]" />
            </motion.div>

            <motion.div
              initial={{ y: 42, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.62, duration: 0.65 }}
              className="float-med relative h-28 w-32 shrink-0 overflow-hidden rounded-[22px] sm:h-32 sm:w-36 sm:rounded-[24px]"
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
                className="absolute left-3 top-3 size-9 rounded-full object-cover ring-2 ring-white/75 sm:size-10"
              />
            </motion.div>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.65 }}
              className="float-fast grid h-24 w-24 shrink-0 place-items-center rounded-[20px] bg-lilac text-forest-deep sm:h-[7.25rem] sm:w-[7.25rem] sm:rounded-[22px]"
            >
              <HugeiconsIcon icon={CreditCardIcon} size={30} strokeWidth={1.6} />
            </motion.div>

            {[
              { label: "High-yield pockets", avatar: "/images/avatar-1.jpg" },
              { label: "Zero hidden fees", icon: true },
              { label: "Real cashback", avatar: "/images/avatar-2.jpg" },
            ].map((pill, index) => (
              <motion.div
                key={pill.label}
                initial={{ y: 34, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.78 + index * 0.08, duration: 0.6 }}
                className="float-med flex h-11 shrink-0 items-center gap-2 rounded-full bg-white/92 px-3 text-[11px] font-medium text-ink shadow-[0_10px_28px_rgba(0,0,0,0.08)] sm:h-12 sm:text-[12px]"
              >
                {pill.avatar ? (
                  <Image
                    src={pill.avatar}
                    alt=""
                    width={28}
                    height={28}
                    className="size-6 rounded-full object-cover sm:size-7"
                  />
                ) : (
                  <span className="grid size-6 place-items-center rounded-full bg-forest-deep text-white sm:size-7">
                    <HugeiconsIcon
                      icon={CreditCardIcon}
                      size={12}
                      strokeWidth={1.8}
                    />
                  </span>
                )}
                {pill.label}
              </motion.div>
            ))}

            <motion.div
              initial={{ y: 38, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.02, duration: 0.65 }}
              className="float-slow relative h-24 w-32 shrink-0 overflow-hidden rounded-[20px] sm:h-[7.25rem] sm:w-36 sm:rounded-[22px]"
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
