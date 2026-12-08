"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";

const products = [
  { code: "[00-0]", name: "Virtual card" },
  { code: "[00-1]", name: "Everyday card" },
  { code: "[00-2]", name: "Youth card" },
  { code: "[00-3]", name: "Premium Black" },
  { code: "[00-4]", name: "Credit line" },
  { code: "[00-5]", name: "Creator card" },
];

export function ProductsSection() {
  return (
    <section
      id="products"
      className="overflow-x-clip bg-white px-4 pb-12 pt-4 sm:px-6 sm:pb-10 lg:px-8"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-[clamp(2rem,7vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink">
              Clarity,
              <br />
              security, trust,
              <br />
              reliability
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="max-w-xl text-sm leading-6 text-mute lg:justify-self-end"
          >
            The Pecktous app is a trusted money home — biometric unlock, spend
            controls, and one-tap freeze so every payment stays yours.
          </motion.p>
        </div>

        <div className="relative mt-10 min-h-[200px] sm:mt-14 sm:min-h-[220px]">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep underline decoration-forest/30 underline-offset-4 sm:mb-6">
            Products
          </p>

          <div className="relative grid max-w-md gap-3">
            {products.map((product, index) => (
              <motion.div
                key={product.code}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                className="sm:pl-[calc(var(--i)*0.35rem)]"
                style={{ ["--i" as string]: index % 4 }}
              >
                <Link
                  href="/products"
                  className="group flex items-center gap-3 text-sm font-medium text-ink transition hover:translate-x-1"
                >
                  <span className="font-mono text-[11px] text-mute">
                    {product.code}
                  </span>
                  <span>{product.name}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={14}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="pointer-events-none absolute -right-1 bottom-0 text-forest-deep sm:right-8"
          >
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={56}
              strokeWidth={1.4}
              className="sm:hidden"
            />
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={84}
              strokeWidth={1.4}
              className="hidden sm:block"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
