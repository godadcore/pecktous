import { AppSection } from "@/components/landing/app-section";
import { ExpertsSection } from "@/components/landing/experts-section";
import { HeroSection } from "@/components/landing/hero-section";
import { Marquee } from "@/components/landing/marquee";
import { PaymentsSection } from "@/components/landing/payments-section";
import { ProductsSection } from "@/components/landing/products-section";

export default function Home() {
  return (
    <main className="flex-1 overflow-x-hidden bg-[#fcfbfa]">
      <HeroSection />
      <Marquee />
      <PaymentsSection />
      <ExpertsSection />
      <AppSection />
      <ProductsSection />
    </main>
  );
}
