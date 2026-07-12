import type { Metadata } from "next"
import { SiteHeader } from "@/components/enhub/site-header"
import { SiteFooter } from "@/components/enhub/site-footer"
import { ParticulierenHero } from "@/components/enhub/particulieren/hero"
import { ParticulierenReviews } from "@/components/enhub/particulieren/reviews"
import { ParticulierenDashboard } from "@/components/enhub/particulieren/dashboard"
import { ParticulierenQuestions } from "@/components/enhub/particulieren/questions"
import { ParticulierenBattery } from "@/components/enhub/particulieren/battery"
import { ParticulierenPricing } from "@/components/enhub/particulieren/pricing"

export const metadata: Metadata = {
  title: "Enhub voor particulieren | Terugverdientijd in 2 minuten",
  description:
    "Onafhankelijk energieadvies voor thuis. Bereken hoeveel zonnepanelen bij je woning passen, of een thuisbatterij rendabel is en wat je jaarlijks bespaart.",
}

export default function ParticulierenPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <ParticulierenHero />
        <ParticulierenReviews />
        <ParticulierenDashboard />
        <ParticulierenQuestions />
        <ParticulierenBattery />
        <ParticulierenPricing />
      </main>
      <SiteFooter />
    </div>
  )
}
