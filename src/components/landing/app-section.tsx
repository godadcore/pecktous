"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { ProsLogo } from "./pros-logo";
import { WireGlobe } from "./wire-globe";

function PhoneShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111] shadow-[0_30px_60px_rgba(0,0,0,0.28)] ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-20 h-4 w-24 -translate-x-1/2 rounded-full bg-black/80" />
      <div className="relative h-full px-3 pb-4 pt-8">{children}</div>
    </div>
  );
}

export function AppSection() {
  return (
    <section id="app" className="bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[36px] bg-pros-lime px-5 py-10 sm:px-8 lg:px-12 lg:py-14"
        >
          <div className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 opacity-90">
            <ProsLogo tone="white" className="size-12 drop-shadow-[0_0_24px_rgba(255,255,255,0.85)]" />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative mx-auto flex h-[360px] w-full max-w-[460px] items-end justify-center sm:h-[420px]">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-2 top-8 z-10 h-[300px] w-[168px] sm:left-8 sm:h-[340px] sm:w-[190px]"
              >
                <PhoneShell className="h-full w-full text-white">
                  <p className="text-[11px] text-white/55">Home</p>
                  <h3 className="mt-2 text-lg font-semibold">Hello, Hanna</h3>
                  <div className="mt-3 flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-[11px] text-white/60">
                    <HugeiconsIcon icon={Search01Icon} size={12} />
                    Search payments
                  </div>
                  <div className="mt-4 rounded-2xl bg-[#5aa4c4] p-3">
                    <p className="text-[10px] uppercase tracking-wider text-white/70">
                      Wallet
                    </p>
                    <p className="mt-1 text-2xl font-semibold">$1200.20</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-[10px] uppercase tracking-wider text-white/45">
                      Transaction History
                    </p>
                    {["Coffee Lab", "Transfer · Alex", "Cashback"].map((row) => (
                      <div
                        key={row}
                        className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-[11px]"
                      >
                        <span>{row}</span>
                        <span className="text-white/55">-$12.40</span>
                      </div>
                    ))}
                  </div>
                </PhoneShell>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-0 top-16 z-20 h-[300px] w-[168px] sm:right-6 sm:h-[340px] sm:w-[190px]"
              >
                <PhoneShell className="h-full w-full text-white">
                  <p className="text-[11px] text-white/55">Wallet</p>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-2xl bg-[#1c1c1c] p-3 ring-1 ring-white/10">
                      <p className="text-xs font-semibold">XPROS</p>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-[10px] text-white/50">•••• 0194</span>
                        <div className="size-10 text-white">
                          <svg viewBox="0 0 64 64" fill="none" className="size-full">
                            <path
                              d="M32 12c8 8 14 14 14 22a14 14 0 1 1-28 0c0-8 6-14 14-22Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M22 28c4 3 12 3 16 0"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-pros-lime p-3 text-pros-ink">
                      <p className="text-xs font-semibold">XPROS</p>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-[10px] text-black/50">•••• 4829</span>
                        <div className="size-10">
                          <WireGlobe stroke="#0b0b0b" />
                        </div>
                      </div>
                    </div>
                  </div>
                </PhoneShell>
              </motion.div>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end lg:pt-10">
              <a
                href="#signup"
                className="chevron-pulse inline-flex items-center gap-3 rounded-full bg-pros-ink px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
              >
                Open a card
                <span className="flex items-center gap-0.5 text-[11px] tracking-widest">
                  <span>&gt;</span>
                  <span>&gt;</span>
                  <span>&gt;</span>
                </span>
              </a>
              <a
                href="#app"
                className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-pros-ink shadow-sm transition hover:scale-[1.02]"
              >
                Get the App
                <span className="grid size-6 place-items-center rounded-md bg-pros-ink text-white">
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={14}
                    strokeWidth={2}
                  />
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
