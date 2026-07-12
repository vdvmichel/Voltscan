"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, Check, ArrowRight, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const headlines = [
  [
    "Maak ruimte voor groei binnen je ",
    "gecontracteerd vermogen",
  ],
  ["Integreer laadinfra, verbruik en opwek in ", "één klantadvies"],
  ["Onderbouw elke businesscase met een ", "heldere energiescan"],
]

export function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % headlines.length), 4000)
    return () => clearInterval(t)
  }, [])

  const [lead, highlight] = headlines[index]

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_70%_0%,var(--accent),transparent)] opacity-60" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:py-24">
        <ReportPreview />

        <div className="order-1 lg:order-2">
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <span key={index} className="animate-in fade-in slide-in-from-bottom-2 duration-700">
              {lead}
              <span className="text-primary">{highlight}</span>
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Simuleer verbruik, zonnepanelen en batterij samen. Zie direct welke configuratie pieken
            verlaagt en uitbreiding mogelijk maakt zonder een zwaardere aansluiting.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" className="rounded-lg bg-foreground text-background hover:bg-foreground/90">
              Bereken beschikbare ruimte
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-lg border-border bg-transparent"
            >
              <PlayCircle className="mr-1 h-4 w-4" />
              Bekijk klantdemo
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-primary" /> Probeer gratis
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-primary" /> Gratis preview · rapport te ontgrendelen
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-primary" /> Direct resultaat
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ReportPreview() {
  return (
    <div className="relative order-2 lg:order-1">
      <div className="grid grid-cols-2 gap-4">
        {/* Doel card */}
        <div className="col-span-2 rounded-2xl border border-border bg-card p-5 shadow-sm sm:col-span-1">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1 w-6 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Doel van dit rapport
            </span>
          </div>
          <p className="text-lg font-semibold leading-tight">Gecontracteerd vermogen</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Verlaag piekbelasting en creëer ruimte voor nieuwe installaties binnen de beschikbare
            netcapaciteit.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {["300 zonnepanelen", "10.8 kWh batterij", "280 kW aansluiting"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Piekvraag card */}
        <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Piekvraag na simulatie
                </p>
                <p className="mt-1 text-3xl font-semibold text-primary">280 kW</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </span>
            </div>
            <div className="mt-4 rounded-xl border border-primary/20 bg-accent/50 p-3">
              <p className="text-sm font-medium text-accent-foreground">Past binnen het contract</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                De combinatie van opwek en opslag houdt de nieuwe piekvraag binnen de afgesproken grens.
              </p>
            </div>
          </div>

          {/* Contractgrens */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-sm font-semibold">Contractgrens</p>
            <p className="mt-1">
              <span className="text-3xl font-semibold">280</span>
              <span className="ml-1 text-sm text-muted-foreground">kW</span>
            </p>
          </div>
        </div>

        {/* Verwachte piekvraag - full width */}
        <div className="col-span-2 rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Zonder slimme configuratie · Verwachte piekvraag
              </p>
              <p className="mt-1 text-2xl font-semibold">316 kW</p>
              <p className="text-xs text-destructive">Ruim boven de contractgrens</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Piek verlaagd
              </p>
              <p className="mt-1 text-2xl font-semibold text-primary">−36 kW</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: "88.6%" }} />
              <div className="absolute inset-y-0 w-0.5 bg-foreground" style={{ left: "88.6%" }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>0 kW</span>
              <span>Aansluiting: 280 kW</span>
              <span>316 kW</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
