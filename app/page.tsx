import { SiteHeader } from "@/components/enhub/site-header"
import { Hero } from "@/components/enhub/hero"
import { Testimonials } from "@/components/enhub/testimonials"
import { SalesSection } from "@/components/enhub/sales-section"
import { InsightSection } from "@/components/enhub/insight-section"
import { PriceCalculator } from "@/components/enhub/price-calculator"
import { FeaturesSection } from "@/components/enhub/features-section"
import { ProblemsTable } from "@/components/enhub/problems-table"
import { DossiersMarquee } from "@/components/enhub/dossiers-marquee"
import { BenefitsSection } from "@/components/enhub/benefits-section"
import { SiteFooter } from "@/components/enhub/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Testimonials />
        <SalesSection />
        <InsightSection />
        <PriceCalculator />
        <FeaturesSection />
        <ProblemsTable />
        <DossiersMarquee />
        <BenefitsSection />
      </main>
      <SiteFooter />
    </div>
  )
}
