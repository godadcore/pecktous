import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";

const plans = [
  {
    name: "Starter",
    price: "Free",
    points: ["Virtual card", "Local transfers", "Basic cashback"],
  },
  {
    name: "Plus",
    price: "$9/mo",
    points: ["Everyday physical card", "Higher limits", "Priority support"],
    featured: true,
  },
  {
    name: "Black",
    price: "$29/mo",
    points: ["Premium Black card", "Travel perks", "Dedicated concierge"],
  },
];

export const metadata = {
  title: "Pricing — Pecktous",
  description: "Simple Pecktous plans with no surprise fees.",
};

export default function PricingPage() {
  return (
    <main className="flex-1 bg-white">
      <PageHero
        eyebrow="Pricing"
        title="Plans that stay honest."
        description="Start free, upgrade when you need more room. Every Pecktous plan keeps fees readable and rewards visible."
      />
      <section className="mx-auto grid max-w-[1080px] gap-5 px-4 pb-20 sm:px-6 lg:grid-cols-3 lg:px-8">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`rounded-[28px] p-6 ring-1 ${
              plan.featured
                ? "bg-forest text-white ring-forest"
                : "bg-mist text-ink ring-forest/10"
            }`}
          >
            <p className="text-sm font-medium opacity-80">{plan.name}</p>
            <p className="mt-3 font-display text-4xl font-semibold">
              {plan.price}
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-6 opacity-90">
              {plan.points.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
            <Link
              href="/signup"
              className={`mt-8 inline-flex rounded-full px-4 py-2.5 text-sm font-semibold ${
                plan.featured
                  ? "bg-lilac text-forest-deep"
                  : "bg-forest-deep text-white"
              }`}
            >
              Choose {plan.name}
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
