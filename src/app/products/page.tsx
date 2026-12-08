import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";

const products = [
  {
    name: "Virtual card",
    detail: "Instant card numbers for online spend with one-tap freeze.",
  },
  {
    name: "Everyday card",
    detail: "Physical Pecktous card for shops, transit, and daily cashback.",
  },
  {
    name: "Youth card",
    detail: "Guided spending for younger members with parent controls.",
  },
  {
    name: "Premium Black",
    detail: "Higher limits, lounge-ready perks, and priority support.",
  },
  {
    name: "Credit line",
    detail: "Flexible credit that sits next to your debit balances.",
  },
  {
    name: "Creator card",
    detail: "Split tools and payout routing for freelancers and makers.",
  },
];

export const metadata = {
  title: "Products — Pecktous",
  description: "Explore Pecktous cards and money products.",
};

export default function ProductsPage() {
  return (
    <main className="flex-1 bg-white">
      <PageHero
        eyebrow="Products"
        title="Cards and tools for every kind of money day."
        description="Pick the Pecktous product that matches how you spend — virtual, everyday, youth, premium, credit, or creator."
      />
      <section className="mx-auto grid max-w-[1080px] gap-4 px-4 pb-20 sm:px-6 md:grid-cols-2 lg:px-8">
        {products.map((product, index) => (
          <article
            key={product.name}
            className="rounded-[24px] border border-forest/10 bg-white p-6 transition hover:border-lilac hover:bg-lilac-soft/40"
          >
            <p className="font-mono text-[11px] text-mute">
              [00-{index}]
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              {product.name}
            </h2>
            <p className="mt-3 text-sm leading-6 text-mute">{product.detail}</p>
            <Link
              href="/signup"
              className="mt-5 inline-flex text-sm font-semibold text-forest-deep underline underline-offset-4"
            >
              Open this card
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
