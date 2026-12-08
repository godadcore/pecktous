import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";

export const metadata = {
  title: "About us — Pecktous",
  description: "Why Pecktous exists and how we design calmer money tools.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <PageHero
        eyebrow="About Pecktous"
        title="We design money tools that feel quieter."
        description="Pecktous started from a simple belief: banking should feel calm, readable, and human. We blend forest-green clarity with soft purple energy so every product decision feels intentional."
      />
      <section className="mx-auto grid max-w-[1080px] gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-3 lg:px-8">
        {[
          {
            title: "Clear by default",
            body: "Balances, fees, and rewards stay visible. No maze of screens just to understand your money.",
          },
          {
            title: "Secure without friction",
            body: "Biometrics, freeze controls, and spend limits sit close to the actions you already take.",
          },
          {
            title: "Built for real life",
            body: "From cafe taps to friend transfers, Pecktous keeps everyday money moving without the noise.",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="rounded-[24px] bg-mist p-6 ring-1 ring-forest/10"
          >
            <h2 className="font-display text-xl font-semibold text-forest-deep">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-mute">{item.body}</p>
          </article>
        ))}
      </section>
      <section className="border-t border-forest/10 bg-mist px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[880px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Ready to open a Pecktous card?
            </h2>
            <p className="mt-2 text-sm text-mute">
              Create an account in minutes and explore the full product set.
            </p>
          </div>
          <Link
            href="/signup"
            className="inline-flex rounded-full bg-forest-deep px-5 py-3 text-sm font-semibold text-white"
          >
            Sign up
          </Link>
        </div>
      </section>
    </main>
  );
}
