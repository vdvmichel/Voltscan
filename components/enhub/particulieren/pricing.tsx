import { Check, X, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionLabel } from "../section-label"

const plans = [
  {
    name: "Zonder registratie",
    price: "Gratis",
    desc: "Probeer Enhub direct, zonder account aan te maken.",
    cta: "Start zonder account",
    featured: false,
    features: [
      { label: "2 scans per 24 uur", ok: true },
      { label: "4 scans per maand", ok: true },
      { label: "7 dagen resultaatopslag", ok: true },
      { label: "Community support", ok: true },
      { label: "Studio profielen", ok: false },
      { label: "Team leden", ok: false },
      { label: "PDF export", ok: false },
    ],
  },
  {
    name: "Met registratie",
    price: "Gratis",
    desc: "Ideaal voor particulieren die hun situatie willen verkennen.",
    cta: "Maak een account",
    featured: true,
    features: [
      { label: "2 scans per 24 uur", ok: true },
      { label: "6 scans per maand", ok: true },
      { label: "3 Studio profielen", ok: true },
      { label: "90 dagen resultaatopslag", ok: true },
      { label: "Community support", ok: true },
      { label: "Team leden", ok: false },
      { label: "Aanpassingen", ok: true },
    ],
  },
]

const dashboardStats = [
  { value: "72%", label: "Zelfverz." },
  { value: "€1.240", label: "Besparing" },
  { value: "10 kWh", label: "Batterij" },
  { value: "6.2", label: "ROI jaar" },
]

export function ParticulierenPricing() {
  return (
    <section className="bg-muted/40 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionLabel>Prijzen</SectionLabel>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Wat het kost? Niks
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Aan jou de keuze om je wel of niet te registreren. Zie hieronder wat registratie toevoegt.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${
                plan.featured ? "border-primary ring-1 ring-primary" : "border-border"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                    Aanbevolen
                  </span>
                )}
              </div>
              <p className="mt-3 text-3xl font-bold">{plan.price}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{plan.desc}</p>
              <Button
                className={`mt-5 rounded-lg ${
                  plan.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                {plan.cta}
              </Button>
              <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                {plan.features.map((f) => (
                  <li
                    key={f.label}
                    className={`flex items-center gap-2 ${f.ok ? "" : "text-muted-foreground/60"}`}
                  >
                    {f.ok ? (
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                    ) : (
                      <X className="h-4 w-4 shrink-0 text-muted-foreground/50" />
                    )}
                    {f.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-lg font-semibold">Start met je eigen woning</p>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Maak gratis een eerste scan en gebruik het resultaat als vertrekpunt voor je eigen keuze
              of een gesprek met een professional.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
                <Zap className="mr-1 h-4 w-4 fill-current" />
                Start gratis woningscan
              </Button>
              <Button variant="outline" className="rounded-lg bg-transparent">
                Voor installateurs
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-background p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Thuisdashboard
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {dashboardStats.map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
                  <p className="text-2xl font-bold text-primary">{s.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
