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
            "linear-gradient(to right, rgba(15,15,15,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,15,15,0.12) 1px, transparent 1px)",
          backgroundSize: "min(18vw, 210px) min(18vw, 210px)",
        }}
      />

      <div className="relative mx-auto grid min-h-[560px] max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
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

        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="absolute left-[8%] top-0 font-display text-6xl font-semibold text-pros-ink"
          >
            &
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[34%] top-2 size-16 text-pros-ink sm:size-[4.5rem]"
          >
            <WireGlobe />
          </motion.div>

          <div className="absolute left-0 top-[34%] z-20 -rotate-8 sm:left-[2%]">
            <XprosCard tone="black" compact showMeta={false} />
          </div>
          <div className="absolute left-12 top-[44%] z-30 rotate-6 sm:left-16">
            <XprosCard compact showMeta={false} />
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="absolute inset-x-0 top-[18%] z-10 text-center font-display text-[clamp(1.55rem,3.8vw,3.15rem)] font-semibold uppercase tracking-[-0.03em] text-pros-ink"
          >
            We are experts
            <br />
            in banking
          </motion.h2>

          <motion.div
            animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-[12%] size-14 text-pros-ink sm:size-16"
          >
            <WireGlobe />
          </motion.div>
        </div>

        <div className="flex flex-col justify-between gap-10 lg:col-span-3 lg:items-end lg:text-right">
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
          <p className="max-w-xs text-[13px] leading-6 text-pros-mute lg:ml-auto">
            Transfer money to other cards, including friends from their mobile
            contacts, top up their cards, utilize template payments and access a
            list of recent payments for streamlined financial transactions.
          </p>
        </div>
      </div>
    </section>
  );
}
