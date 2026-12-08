"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import { XprosCard } from "./xpros-card";

export function HeroSection() {
  return (
    <section id="top" className="relative bg-pros-mist px-3 pb-0 pt-4 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] bg-[#9bb2bd] px-6 pb-24 pt-8 sm:px-10 sm:pt-10 lg:min-h-[480px] lg:overflow-visible lg:px-14 lg:pb-28 lg:pt-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(255,255,255,0.22),transparent_38%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#c3b2aa]/55 to-transparent" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="max-w-[34rem]">
              <div className="mb-5 flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] text-white/75">
                <span>01</span>
                <span className="tracking-[0.42em]">••••••••</span>
              </div>
              <p className="mb-5 max-w-[220px] text-[12px] leading-5 text-white/70">
                Send, receive and pay your all financial needs with your
                convenient card.
              </p>
              <h1 className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-white">
                Smart
                <br />
                financial
                <br />
                service
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#app"
                  className="chevron-pulse inline-flex items-center gap-3 rounded-full bg-pros-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
                >
                  Open a card
                  <span className="flex items-center gap-[1px] text-[11px] tracking-[0.2em]">
                    <span>&gt;</span>
                    <span>&gt;</span>
                    <span>&gt;</span>
                  </span>
                </a>
                <p className="max-w-[170px] text-[11px] leading-4 text-white/65">
                  Banking solution that works for you in easy way.
                </p>
              </div>
            </div>

            <div className="relative mx-auto h-[280px] w-full max-w-[560px] overflow-visible sm:h-[320px] lg:h-[360px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="absolute right-[28%] top-8 h-[210px] w-[220px] border border-white/85 sm:right-[30%] sm:h-[240px] sm:w-[250px]"
              >
                <span className="absolute -left-[3px] -top-[3px] size-[6px] rounded-full bg-white" />
                <span className="absolute -right-[3px] -top-[3px] size-[6px] rounded-full bg-white" />
                <span className="absolute -bottom-[3px] -left-[3px] size-[6px] rounded-full bg-white" />
                <span className="absolute -bottom-[3px] -right-[3px] size-[6px] rounded-full bg-white" />
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/35" />
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/35" />
                <p className="absolute bottom-5 left-5 text-[10px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-white/90">
                  Easy
                  <br />
                  Protected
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
                  <XprosCard
                    className="shadow-[0_28px_70px_rgba(0,0,0,0.28)]"
                    showMeta={false}
                  />
                </div>
              </motion.div>

              <div className="absolute bottom-3 right-16 flex gap-2">
                <span className="size-2 rounded-full bg-white" />
                <span className="size-2 rounded-full border border-white/80" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-20 -mt-14 overflow-hidden rounded-b-[28px] bg-[linear-gradient(180deg,#d9cfc8_0%,#e8dbd5_55%,#efe6e1_100%)] px-4 pb-5 pt-8 sm:-mt-16 sm:px-8">
          <div className="flex items-end gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.65 }}
              className="float-slow relative h-[7.25rem] w-[7.25rem] shrink-0 overflow-hidden rounded-[22px] bg-[#6a6763]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#9a9690,transparent_55%),repeating-linear-gradient(115deg,rgba(255,255,255,0.08)_0_2px,transparent_2px_8px)]" />
            </motion.div>

            <motion.div
              initial={{ y: 42, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.62, duration: 0.65 }}
              className="float-med relative h-32 w-36 shrink-0 overflow-hidden rounded-[24px] bg-[#d85f5f]"
            >
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_70%_30%,#fff,transparent_45%)]" />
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
              className="float-fast grid h-[7.25rem] w-[7.25rem] shrink-0 place-items-center rounded-[22px] bg-pros-lime text-pros-ink"
            >
              <HugeiconsIcon icon={CreditCardIcon} size={34} strokeWidth={1.6} />
            </motion.div>

            <motion.div
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.78, duration: 0.6 }}
              className="float-med flex h-12 shrink-0 items-center gap-2 rounded-full bg-white/92 px-3 text-[12px] font-medium text-pros-ink shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <Image
                src="/images/avatar-1.jpg"
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full object-cover"
              />
              Profitable deposits
            </motion.div>

            <motion.div
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.86, duration: 0.6 }}
              className="float-slow flex h-12 shrink-0 items-center gap-2 rounded-full bg-white/92 px-3 text-[12px] font-medium text-pros-ink shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <span className="grid size-7 place-items-center rounded-full bg-pros-ink text-white">
                <HugeiconsIcon icon={CreditCardIcon} size={13} strokeWidth={1.8} />
              </span>
              No commission
            </motion.div>

            <motion.div
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.94, duration: 0.6 }}
              className="float-fast flex h-12 shrink-0 items-center gap-2 rounded-full bg-white/92 px-3 text-[12px] font-medium text-pros-ink shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <Image
                src="/images/avatar-2.jpg"
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full object-cover"
              />
              Good cashback
            </motion.div>

            <motion.div
              initial={{ y: 38, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.02, duration: 0.65 }}
              className="float-slow h-[7.25rem] w-36 shrink-0 overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_30%_20%,#e4eef2,#7ea0ad_72%)]"
            >
              <div className="h-full w-full bg-[linear-gradient(135deg,transparent_28%,rgba(255,255,255,0.4)_48%,transparent_68%)]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
