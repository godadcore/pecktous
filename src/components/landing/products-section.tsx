"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";

const products = [
  { code: "[00-0]", name: "Virtual card" },
  { code: "[00-1]", name: "Basic card" },
  { code: "[00-2]", name: "Youth card" },
  { code: "[00-3]", name: "Premium Black" },
  { code: "[00-4]", name: "Credit card" },
  { code: "[00-5]", name: "AI game card" },
];

export function ProductsSection() {
  return (
    <section id="products" className="bg-white px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-pros-ink">
              Convenience,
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
            className="max-w-xl text-sm leading-6 text-pros-mute lg:justify-self-end"
          >
            The PROS app is built as a safe and trusted ecosystem with
            industry-standard security measures, biometric unlock, spend
            controls, and instant freeze — so every payment stays yours.
          </motion.p>
        </div>

        <div className="relative mt-14 min-h-[220px]">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-pros-ink underline decoration-black/25 underline-offset-4">
            Products
          </p>

          <div className="relative grid gap-3 sm:max-w-md">
            {products.map((product, index) => (
              <motion.a
                key={product.code}
                href="#signup"
                initial={{ opacity: 0, x: -12 + (index % 3) * 8, y: 8 }}
                whileInView={{ opacity: 1, x: (index % 4) * 10, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                className="group flex items-center gap-3 text-sm font-medium text-pros-ink transition hover:translate-x-1"
              >
                <span className="font-mono text-[11px] text-pros-mute">
                  {product.code}
                </span>
                <span>{product.name}</span>
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={14}
                  className="opacity-0 transition group-hover:opacity-100"
                />
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="absolute bottom-2 right-2 text-pros-ink sm:right-8"
          >
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={84} strokeWidth={1.4} />
          </motion.div>

          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0], opacity: [0.25, 0.8, 0.25] }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.4,
              }}
              className="absolute text-pros-ink/40"
              style={{
                top: `${20 + i * 18}%`,
                right: `${18 + (i % 3) * 10}%`,
              }}
            >
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
