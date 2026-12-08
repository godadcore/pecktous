"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import { XprosCard } from "./xpros-card";

const pills = [
  { label: "Profitable deposits", avatar: "/images/avatar-1.jpg", delay: 0.1 },
  { label: "No commission", icon: true, delay: 0.25 },
  { label: "Good cashback", avatar: "/images/avatar-2.jpg", delay: 0.4 },
];

export function HeroSection() {
  return (
    <section id="top" className="relative bg-pros-mist px-3 pb-0 pt-4 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-pros-sky via-[#a4bbc4] to-pros-sky-deep px-5 pb-28 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pb-32 lg:pt-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(255,255,255,0.28),transparent_42%)]" />

          <div className="relative z-10 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-xl">
              <div className="mb-8 flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] text-white/80">
                <span>01</span>
                <span className="tracking-[0.35em] text-white/55">••••••••</span>
              </div>
              <p className="mb-6 max-w-[240px] text-[12px] leading-5 text-white/75">
                Send, receive and pay your all financial needs with your
                convenient card.
              </p>
              <h1 className="font-display text-[clamp(2.6rem,7vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-white">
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
                  <span className="flex items-center gap-0.5 text-[11px] tracking-widest">
                    <span>&gt;</span>
                    <span>&gt;</span>
                    <span>&gt;</span>
                  </span>
                </a>
                <p className="max-w-[180px] text-[11px] leading-4 text-white/70">
                  Banking solution that works for you in easy way.
                </p>
              </div>
            </div>

            <div className="relative mx-auto min-h-[280px] w-full max-w-[520px] lg:min-h-[360px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35, duration: 0.8 }}
                className="absolute right-2 top-2 h-[220px] w-[250px] rounded-[18px] border border-white/70 sm:right-8 sm:top-4 sm:h-[260px] sm:w-[280px]"
              >
                <div className="absolute -left-1 -top-1 size-2 rounded-full bg-white" />
                <div className="absolute -right-1 -top-1 size-2 rounded-full bg-white" />
                <div className="absolute -bottom-1 -left-1 size-2 rounded-full bg-white" />
                <div className="absolute -bottom-1 -right-1 size-2 rounded-full bg-white" />
                <p className="absolute bottom-4 left-4 max-w-[90px] text-[10px] font-medium uppercase leading-3 tracking-[0.16em] text-white/85">
                  Easy
                  <br />
                  Protected
                  <br />
                  Flexible
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 80, rotate: 18 }}
                animate={{ opacity: 1, x: 0, rotate: -18 }}
                transition={{ delay: 0.45, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-10 sm:right-4 sm:top-16"
              >
                <XprosCard className="float-med origin-center shadow-[0_30px_70px_rgba(0,0,0,0.25)]" />
              </motion.div>

              <div className="absolute bottom-2 right-8 flex gap-2">
                <span className="size-2 rounded-full bg-white" />
                <span className="size-2 rounded-full border border-white/80" />
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-pros-sand/80 to-transparent" />
        </motion.div>

        <div className="relative z-20 -mt-16 overflow-hidden rounded-b-[28px] bg-[linear-gradient(180deg,#d7cdc7_0%,#e8dbd5_45%,#efe6e1_100%)] px-4 pb-5 pt-10 sm:-mt-20 sm:px-8">
          <div className="flex items-end gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="float-slow relative h-28 w-28 shrink-0 overflow-hidden rounded-[22px] bg-[#5d5a57]"
            >
              <Image
                src="/images/avatar-3.jpg"
                alt=""
                fill
                className="object-cover opacity-70 grayscale"
              />
            </motion.div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.62, duration: 0.7 }}
              className="float-med relative h-32 w-36 shrink-0 overflow-hidden rounded-[24px] bg-[#d45d5d]"
            >
              <Image
                src="/images/avatar-1.jpg"
                alt=""
                width={56}
                height={56}
                className="absolute left-3 top-3 size-10 rounded-full object-cover ring-2 ring-white/70"
              />
            </motion.div>

            <motion.div
              initial={{ y: 45, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="float-fast grid h-28 w-28 shrink-0 place-items-center rounded-[22px] bg-pros-lime text-pros-ink"
            >
              <HugeiconsIcon icon={CreditCardIcon} size={34} strokeWidth={1.6} />
            </motion.div>

            {pills.map((pill) => (
              <motion.div
                key={pill.label}
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.75 + pill.delay, duration: 0.65 }}
                className="float-med flex h-12 shrink-0 items-center gap-2 rounded-full bg-white/90 px-3 text-[12px] font-medium text-pros-ink shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur"
              >
                {pill.avatar ? (
                  <Image
                    src={pill.avatar}
                    alt=""
                    width={28}
                    height={28}
                    className="size-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid size-7 place-items-center rounded-full bg-pros-ink text-white">
                    <HugeiconsIcon
                      icon={CreditCardIcon}
                      size={14}
                      strokeWidth={1.8}
                    />
                  </span>
                )}
                {pill.label}
              </motion.div>
            ))}

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.7 }}
              className="float-slow h-28 w-36 shrink-0 overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_30%_20%,#dce9ef,#7ea0ad_70%)]"
            >
              <div className="h-full w-full bg-[linear-gradient(135deg,transparent_30%,rgba(255,255,255,0.35)_50%,transparent_70%)]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
