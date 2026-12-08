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
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative pl-5"
        >
          <span className="absolute bottom-16 left-0 top-1 w-px bg-black/15" />
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-pros-ink">
            Make
            <br />
            payments
            <br />
            the easy
            <br />
            way
          </h2>
          <p className="mt-6 max-w-md text-sm leading-6 text-pros-mute">
            Your one-stop solution for all your banking needs. Managing your
            finances has never been easier. Whether you want to check your
            account balance, transfer funds, pay bills, or access a wide range
            of banking services.
          </p>
          <div className="mt-8 flex items-center gap-5 text-pros-ink">
            <button
              type="button"
              aria-label="Previous slide"
              className="text-black/30 transition hover:text-black"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={28} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="transition hover:translate-x-0.5"
            >
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={28}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </motion.div>

        <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75 }}
            className="relative w-full max-w-[360px] rounded-[32px] bg-pros-lime p-4 sm:p-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
              <Image
                src="/images/payments-portrait.jpg"
                alt="Person using PROS for everyday payments"
                fill
                className="object-cover"
              />
              <div className="plastic-sheen absolute inset-0 mix-blend-soft-light" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_0%,transparent_8%,transparent_92%,rgba(255,255,255,0.08)_100%)]" />
            </div>

            <motion.div
              animate={{ rotate: [0, 6, -4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 top-8 grid size-14 place-items-center rounded-[40%] bg-white shadow-lg sm:size-16"
              style={{
                clipPath:
                  "polygon(50% 0%, 63% 12%, 80% 8%, 88% 24%, 100% 35%, 92% 50%, 100% 65%, 88% 76%, 80% 92%, 63% 88%, 50% 100%, 37% 88%, 20% 92%, 12% 76%, 0% 65%, 8% 50%, 0% 35%, 12% 24%, 20% 8%, 37% 12%)",
              }}
            >
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={22}
                strokeWidth={2}
              />
            </motion.div>

            <div className="absolute bottom-8 left-7 space-y-2">
              <span className="inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-medium text-pros-ink shadow-sm">
                Online payments
              </span>
              <span className="inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-medium text-pros-ink shadow-sm">
                Spend bonuses, not money
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative w-full max-w-[280px] overflow-hidden rounded-[28px] sm:-ml-8 sm:mb-6"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src="/images/cafe-payment.jpg"
                alt="Card payment at a cafe"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute left-3 top-3 rounded-xl bg-white/95 px-3 py-2 text-[11px] font-medium text-pros-ink shadow-sm">
              Cashback on every purchase
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
