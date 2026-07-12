import { Check, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  "Professionele energiescans",
  "PDF rapporten",
  "Dossiers",
  "Team samenwerking",
  "Gratis klantaanpassingen",
  "EV-laadsimulaties",
  "Batterij dimensionering",
  "Kostenverlaging",
]

export function BenefitsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <div className="grid gap-10 p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" /> Voordelen van Enhub
            </span>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Voordelen van Enhub
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Maak professionele energiescans voor je klanten, deel overzichtelijke rapporten en
              onderbouw elke zonnepanelen-, thuisbatterij- of laadinfra-businesscase met scenarioanalyse
              en API-koppelingen.
            </p>
            <Button className="mt-8 rounded-lg bg-foreground text-background hover:bg-foreground/90">
              Ontdek Enhub voor professionals
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {benefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Check className="h-3.5 w-3.5 text-primary" />
                </span>
                <span className="text-sm font-medium">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
