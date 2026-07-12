import { Check, Download, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionLabel } from "./section-label"

const bullets = [
  "Gebruik de scan als intakeversneller bij nieuwe leads.",
  "Stuur een PDF of klantlink mee met elk voorstel.",
  "Laat de klant rustig scenario's herlezen zonder extra call.",
]

export function SalesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionLabel>Offerteproces</SectionLabel>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Verkoop geen rekentool, verkoop een overtuigender klantgesprek
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Voor installateurs draait de propositie om minder twijfel, snellere opvolging en een
            professionelere uitstraling richting de eindklant.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            De commerciële waarde van Enhub zit in de combinatie van snelheid en geloofwaardigheid. Je
            laat de klant een uniforme analyse zien die ook later nog te delen is — voor de offerte,
            tijdens het adviesgesprek en als onderbouwing erna.
          </p>
          <ul className="mt-6 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Check className="h-3 w-3 text-primary" />
                </span>
                <span className="text-sm leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>
          <Button variant="outline" className="mt-8 rounded-lg border-border bg-transparent">
            <Download className="mr-1 h-4 w-4" />
            Download voorbeeldrapport
          </Button>
        </div>

        <ReportCard />
      </div>
    </section>
  )
}

function ReportCard() {
  return (
    <div className="rounded-3xl border border-border bg-card p-2 shadow-lg">
      <div className="rounded-2xl bg-muted/40 p-5">
        <div className="flex items-center justify-between">
          <SectionLabel>Rapportintroductie</SectionLabel>
          <span className="text-[11px] text-muted-foreground">Enhub.nl</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold">Energiescan rapport</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Concrete inzichten over locatie, doel, investering en verwachte impact.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Aanbieder van dit rapport
            </p>
            <p className="mt-2 font-medium">Enhub.nl</p>
            <p className="text-xs text-muted-foreground">Objectieve energiescans en heldere rapporten.</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Rapportinfo
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium">
              <MapPin className="h-3.5 w-3.5 text-primary" /> 3044 CH Rotterdam
            </p>
            <p className="text-xs text-muted-foreground">Aanvrager: contact@enhub.nl</p>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-border bg-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Doel van dit rapport
          </p>
          <h4 className="mt-1 font-semibold">Gecontracteerd vermogen</h4>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {["300 zonnepanelen", "250 kWh batterij", "535 kW gecontracteerd vermogen"].map((t) => (
              <span key={t} className="rounded-full bg-accent px-2.5 py-1 text-accent-foreground">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[11px] text-muted-foreground">Netafname (voor simulatie)</p>
            <p className="mt-1 text-lg font-semibold">300.000 kWh</p>
          </div>
          <div className="rounded-xl border border-primary/30 bg-accent/40 p-4">
            <p className="text-[11px] text-muted-foreground">Netafname (na simulatie)</p>
            <p className="mt-1 text-lg font-semibold text-primary">210.500 kWh</p>
          </div>
        </div>
      </div>
    </div>
  )
}
