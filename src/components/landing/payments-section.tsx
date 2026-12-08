"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";

export function PaymentsSection() {
  return (
    <section
      id="payments"
      className="overflow-x-clip bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="relative pl-5 sm:pl-6"
        >
          <span className="absolute bottom-16 left-0 top-2 w-px bg-forest/25 sm:bottom-20" />
          <h2 className="font-display text-[clamp(2rem,7vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
            Pay
            <br />
            anywhere
            <br />
            without
            <br />
            the noise
          </h2>
          <p className="mt-5 max-w-md text-[13px] leading-6 text-mute sm:mt-6">
            Pecktous keeps everyday spending light — balances, transfers, and
            bill pay live in one place so you stop hopping between apps just to
            move money.
          </p>
          <div className="mt-8 flex items-center gap-6 text-ink sm:mt-10 sm:gap-8">
            <button
              type="button"
              aria-label="Previous slide"
              className="text-forest/30 transition hover:text-forest-deep"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={30} strokeWidth={1.4} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="transition hover:translate-x-0.5"
            >
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={30}
                strokeWidth={1.7}
              />
            </button>
          </div>
        </motion.div>

        <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-start lg:gap-6">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="relative w-full max-w-[360px] rounded-[28px] bg-lilac p-4 sm:rounded-[34px] sm:p-5"
          >
            <div className="relative mx-auto aspect-[3/4] w-[82%] overflow-hidden rounded-[20px] bg-lilac-soft sm:w-[78%] sm:rounded-[22px]">
              <Image
                src="/images/payments-portrait.jpg"
                alt="Person paying with Pecktous"
                fill
                sizes="(max-width: 640px) 80vw, 280px"
                className="object-cover"
              />
              <div className="plastic-sheen absolute inset-0 mix-blend-soft-light" />
            </div>

            <motion.div
              animate={{ rotate: [0, 8, -5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-2 top-6 grid size-14 place-items-center bg-white text-forest-deep shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:right-3 sm:top-8 sm:size-[4.25rem]"
              style={{
                clipPath:
                  "polygon(50% 0%, 61% 14%, 78% 10%, 86% 26%, 100% 35%, 90% 50%, 100% 65%, 86% 74%, 78% 90%, 61% 86%, 50% 100%, 39% 86%, 22% 90%, 14% 74%, 0% 65%, 10% 50%, 0% 35%, 14% 26%, 22% 10%, 39% 14%)",
              }}
            >
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={22}
                strokeWidth={2}
              />
            </motion.div>

            <div className="absolute bottom-8 left-5 flex flex-col gap-2 sm:bottom-10 sm:left-8">
              <span className="inline-flex w-fit rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-ink shadow-sm sm:px-3.5 sm:text-xs">
                Instant transfers
              </span>
              <span className="inline-flex w-fit rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-ink shadow-sm sm:px-3.5 sm:text-xs">
                Spend rewards, not stress
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="relative w-full max-w-[280px] overflow-hidden rounded-[24px] sm:mb-4 sm:w-[240px] sm:rounded-[28px] lg:mb-8 lg:w-[260px]"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src="/images/cafe-payment.jpg"
                alt="Cafe payment with Pecktous"
                fill
                sizes="(max-width: 640px) 80vw, 260px"
                className="object-cover"
              />
            </div>
            <div className="absolute left-3 top-3 rounded-xl bg-white px-3 py-2 text-[11px] font-medium text-ink shadow-sm">
              Cashback on every tap
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
