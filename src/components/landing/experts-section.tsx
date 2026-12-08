"use client";

import { motion } from "framer-motion";
import { XprosCard } from "./xpros-card";
import { WireGlobe } from "./wire-globe";

export function ExpertsSection() {
  return (
    <section
      id="experts"
      className="relative overflow-hidden border-y border-black/5 bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,15,15,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,15,15,0.14) 1px, transparent 1px)",
          backgroundSize: "min(18vw, 210px) min(18vw, 210px)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-[240px] text-[13px] leading-6 text-pros-mute lg:col-span-3"
          >
            Easily manage their finances with access to transaction history,
            cashback rewards, credit management and other essential banking
            features.
          </motion.p>

          <div className="relative flex min-h-[120px] items-start justify-center gap-4 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="font-display text-6xl font-semibold text-pros-ink"
            >
              &
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="mt-2 size-16 text-pros-ink sm:size-[4.5rem]"
            >
              <WireGlobe />
            </motion.div>
          </div>

          <div className="lg:col-span-3 lg:justify-self-end">
            <a
              href="#products"
              className="inline-block border border-pros-ink/70 px-3 py-2 text-[10px] font-semibold uppercase leading-4 tracking-[0.18em] text-pros-ink"
            >
              Bank that
              <br />
              makes life
              <br />
              easy
            </a>
          </div>
        </div>

        <div className="relative mt-10 grid items-center gap-8 lg:mt-6 lg:grid-cols-[0.9fr_1.2fr_0.9fr]">
          <div className="relative mx-auto h-[220px] w-full max-w-[280px]">
            <div className="absolute left-0 top-4 -rotate-8">
              <XprosCard tone="black" compact showMeta={false} />
            </div>
            <div className="absolute left-10 top-14 rotate-6">
              <XprosCard compact showMeta={false} />
            </div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="text-center font-display text-[clamp(1.7rem,4vw,3.3rem)] font-semibold uppercase tracking-[-0.03em] text-pros-ink"
          >
            We are experts
            <br />
            in banking
          </motion.h2>

          <div className="relative">
            <motion.div
              animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="mb-6 ml-auto size-14 text-pros-ink sm:size-16"
            >
              <WireGlobe />
            </motion.div>
            <p className="max-w-xs text-[13px] leading-6 text-pros-mute lg:ml-auto lg:text-right">
              Transfer money to other cards, including friends from their mobile
              contacts, top up their cards, utilize template payments and access
              a list of recent payments for streamlined financial transactions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
