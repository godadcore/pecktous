import { AppSection } from "@/components/landing/app-section";
import { ExpertsSection } from "@/components/landing/experts-section";
import { HeroSection } from "@/components/landing/hero-section";
import { Marquee } from "@/components/landing/marquee";
import { PaymentsSection } from "@/components/landing/payments-section";
import { ProductsSection } from "@/components/landing/products-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col overflow-x-hidden bg-[#fffffc]">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <Marquee />
        <PaymentsSection />
        <ExpertsSection />
        <AppSection />
        <ProductsSection />
      </main>
      <SiteFooter />
    </div>
  );
}
