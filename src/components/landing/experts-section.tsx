"use client";

import { motion } from "framer-motion";
import { XprosCard } from "./xpros-card";
import { WireGlobe } from "./wire-globe";

export function ExpertsSection() {
  return (
    <section
      id="experts"
      className="relative overflow-hidden border-y border-black/5 bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="pros-grid absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.2fr_0.9fr]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xs text-sm leading-6 text-pros-mute"
          >
            Easily manage their finances with access to transaction history,
            cashback rewards, credit management and other essential banking
            features.
          </motion.p>

          <div className="relative min-h-[320px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="absolute left-[8%] top-2 font-display text-5xl font-semibold text-pros-ink sm:text-6xl"
            >
              &
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[28%] top-4 size-16 text-pros-ink sm:size-20"
            >
              <WireGlobe />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="absolute left-0 top-[42%] -rotate-6 sm:left-[4%]"
            >
              <XprosCard tone="black" compact className="opacity-95" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 12 }}
              whileInView={{ opacity: 1, y: 0, rotate: 8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.18 }}
              className="absolute left-10 top-[52%] sm:left-16"
            >
              <XprosCard compact />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="absolute inset-x-0 top-[34%] text-center font-display text-[clamp(1.7rem,4.5vw,3.6rem)] font-semibold uppercase tracking-[-0.03em] text-pros-ink"
            >
              We are experts
              <br />
              in banking
            </motion.h2>

            <motion.div
              animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-4 right-[18%] size-14 text-pros-ink sm:size-16"
            >
              <WireGlobe />
            </motion.div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:items-end lg:text-right">
            <a
              href="#products"
              className="text-[11px] font-semibold uppercase leading-4 tracking-[0.18em] text-pros-ink underline decoration-black/30 underline-offset-4"
            >
              Bank that
              <br />
              makes life
              <br />
              easy
            </a>
            <p className="max-w-sm text-sm leading-6 text-pros-mute lg:ml-auto">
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
