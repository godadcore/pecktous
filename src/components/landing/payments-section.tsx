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
    <section id="payments" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative pl-6"
        >
          <span className="absolute bottom-20 left-0 top-2 w-px bg-black/20" />
          <h2 className="font-display text-[clamp(2.3rem,4.8vw,4.1rem)] font-medium leading-[0.98] tracking-[-0.035em] text-pros-ink">
            Make
            <br />
            payments
            <br />
            the easy
            <br />
            way
          </h2>
          <p className="mt-6 max-w-md text-[13px] leading-6 text-pros-mute">
            Your one-stop solution for all your banking needs. Managing your
            finances has never been easier. Whether you want to check your
            account balance, transfer funds, pay bills, or access a wide range
            of banking services.
          </p>
          <div className="mt-10 flex items-center gap-8 text-pros-ink">
            <button
              type="button"
              aria-label="Previous slide"
              className="text-black/25 transition hover:text-black"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={34} strokeWidth={1.4} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="transition hover:translate-x-0.5"
            >
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={34}
                strokeWidth={1.7}
              />
            </button>
          </div>
        </motion.div>

        <div className="relative flex items-end justify-center gap-4 sm:justify-start lg:gap-6">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75 }}
            className="relative w-[min(100%,360px)] rounded-[34px] bg-pros-lime p-5"
          >
            <div className="relative mx-auto aspect-[3/4] w-[78%] overflow-hidden rounded-[22px] bg-[#dfe8df]">
              <Image
                src="/images/payments-portrait.jpg"
                alt="Person using PROS for everyday payments"
                fill
                className="object-cover"
              />
              <div className="plastic-sheen absolute inset-0 mix-blend-soft-light" />
              <div className="absolute inset-y-0 left-0 w-[10%] bg-gradient-to-r from-white/35 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-white/35 to-transparent" />
            </div>

            <motion.div
              animate={{ rotate: [0, 8, -5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-3 top-8 grid size-[4.25rem] place-items-center bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
              style={{
                clipPath:
                  "polygon(50% 0%, 61% 14%, 78% 10%, 86% 26%, 100% 35%, 90% 50%, 100% 65%, 86% 74%, 78% 90%, 61% 86%, 50% 100%, 39% 86%, 22% 90%, 14% 74%, 0% 65%, 10% 50%, 0% 35%, 14% 26%, 22% 10%, 39% 14%)",
              }}
            >
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={24}
                strokeWidth={2}
              />
            </motion.div>

            <div className="absolute bottom-10 left-8 flex flex-col gap-2">
              <span className="inline-flex w-fit rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-pros-ink shadow-sm">
                Online payments
              </span>
              <span className="inline-flex w-fit rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-pros-ink shadow-sm">
                Spend bonuses, not money
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="relative mb-4 hidden w-[240px] overflow-hidden rounded-[28px] sm:block lg:mb-8 lg:w-[260px]"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src="/images/cafe-payment.jpg"
                alt="Card payment at a cafe"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute left-3 top-3 rounded-xl bg-white px-3 py-2 text-[11px] font-medium text-pros-ink shadow-sm">
              Cashback on every purchase
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
