"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PeckCard } from "./peck-card";
import { WireGlobe } from "./wire-globe";

export function ExpertsSection() {
  return (
    <section
      id="experts"
      className="relative overflow-hidden border-y border-forest/10 bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(27,67,50,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,67,50,0.12) 1px, transparent 1px)",
          backgroundSize: "min(18vw, 210px) min(18vw, 210px)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px]">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-[13px] leading-6 text-mute lg:col-span-3 lg:max-w-[240px]"
          >
            Track spend history, cashback, credit limits, and everyday banking
            tools without digging through menus.
          </motion.p>

          <div className="relative flex min-h-[72px] items-center justify-start gap-4 sm:min-h-[120px] sm:justify-center lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="font-display text-5xl font-semibold text-forest-deep sm:text-6xl"
            >
              &
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="size-14 text-forest-deep sm:size-[4.5rem]"
            >
              <WireGlobe />
            </motion.div>
          </div>

          <div className="lg:col-span-3 lg:justify-self-end">
            <Link
              href="/about"
              className="inline-block border border-forest-deep/70 px-3 py-2 text-[10px] font-semibold uppercase leading-4 tracking-[0.18em] text-forest-deep"
            >
              Money that
              <br />
              stays
              <br />
              clear
            </Link>
          </div>
        </div>

        <div className="relative mt-10 grid items-center gap-10 lg:mt-6 lg:grid-cols-[0.9fr_1.2fr_0.9fr] lg:gap-8">
          <div className="relative mx-auto h-[180px] w-full max-w-[260px] sm:h-[220px] sm:max-w-[280px]">
            <div className="absolute left-0 top-2 -rotate-8 scale-90 sm:top-4 sm:scale-100">
              <PeckCard tone="black" compact showMeta={false} />
            </div>
            <div className="absolute left-8 top-12 rotate-6 scale-90 sm:left-10 sm:top-14 sm:scale-100">
              <PeckCard compact showMeta={false} />
            </div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="text-left font-display text-[clamp(1.55rem,6vw,3.3rem)] font-semibold uppercase tracking-[-0.03em] text-ink sm:text-center"
          >
            We are experts
            <br />
            in modern money
          </motion.h2>

          <div className="relative">
            <motion.div
              animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="mb-4 size-12 text-forest-deep sm:mb-6 sm:ml-auto sm:size-16"
            >
              <WireGlobe />
            </motion.div>
            <p className="max-w-md text-[13px] leading-6 text-mute lg:ml-auto lg:max-w-xs lg:text-right">
              Send to friends, top up in seconds, reuse payment templates, and
              revisit recent activity with a timeline that actually makes sense.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
