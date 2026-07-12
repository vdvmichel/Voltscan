"use client"

import { useState } from "react"
import { Info, ArrowRight } from "lucide-react"
import { SectionLabel } from "./section-label"

function euro(n: number) {
  return `\u20AC${n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function PriceCalculator() {
  const [scans, setScans] = useState(20)
  const [adjust, setAdjust] = useState(0)
  const [action, setAction] = useState(true)

  const adjustFee = adjust * 4 * scans
  const mkbBase = 99
  const mkbTotal = mkbBase + adjustFee + Math.max(0, scans - 20) * 4.5
  const mkbPer = mkbTotal / scans

  const plusMonthly = action ? 30 : 199
  const plusTotal = plusMonthly + adjustFee
  const plusPer = plusTotal / scans

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="flex justify-center">
          <SectionLabel>Prijscalculator</SectionLabel>
        </div>
        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Bereken je prijs per scan
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Verschuif de sliders om te zien welk abonnement bij jouw gebruik past en wat je gemiddeld per
          scan betaalt.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
        {/* Controls */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
          <div className="inline-flex rounded-lg border border-border bg-muted p-1 text-sm">
            <button
              onClick={() => setAction(true)}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                action ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              Actieprijs MKB+
            </button>
            <button
              onClick={() => setAction(false)}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                !action ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              Normale prijs
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">MKB+</span> kost de eerste 6 maanden{" "}
            <span className="font-medium text-foreground">€30/maand</span> en daarna €199/maand.
          </p>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Scans per maand</label>
              <span className="rounded-md bg-accent px-2 py-0.5 text-sm font-semibold text-accent-foreground">
                {scans}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={200}
              value={scans}
              onChange={(e) => setScans(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--primary)]"
            />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              {[1, 50, 100, 150, 200].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-sm font-medium">
                Gratis aanpassingen per scan
                <Info className="h-3.5 w-3.5 text-muted-foreground" />
              </label>
              <span className="rounded-md bg-accent px-2 py-0.5 text-sm font-semibold text-accent-foreground">
                {adjust}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={2}
              value={adjust}
              onChange={(e) => setAdjust(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--primary)]"
            />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>1</span>
              <span>2</span>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="grid gap-4 sm:grid-cols-2">
          <PlanCard
            name="Enhub MKB"
            scans={20}
            sub={euro(mkbBase)}
            subLabel="Abonnement"
            total={euro(mkbTotal)}
            per={euro(mkbPer)}
          />
          <PlanCard
            name="Enhub MKB+"
            scans={60}
            sub={euro(plusMonthly)}
            subLabel="Abonnement"
            after={action ? euro(199) : undefined}
            total={euro(plusTotal)}
            per={euro(plusPer)}
            recommended
          />
        </div>
      </div>

      <div className="mt-8 text-center">
        <a
          href="#"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Bekijk alle voordelen <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}

function PlanCard({
  name,
  scans,
  sub,
  subLabel,
  after,
  total,
  per,
  recommended,
}: {
  name: string
  scans: number
  sub: string
  subLabel: string
  after?: string
  total: string
  per: string
  recommended?: boolean
}) {
  return (
    <div
      className={`flex flex-col rounded-2xl border p-5 shadow-sm ${
        recommended ? "border-primary bg-card ring-1 ring-primary/20" : "border-border bg-card"
      }`}
    >
      {recommended && (
        <span className="mb-2 inline-flex w-fit rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
          Aanbevolen
        </span>
      )}
      <h4 className="text-lg font-semibold">{name}</h4>
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{scans}</span> scans inclusief
      </p>

      <div className="mt-4 space-y-1 border-t border-border pt-4 text-sm">
        <div className="flex items-baseline justify-between">
          <span className="text-muted-foreground">{subLabel}</span>
          <span className="text-lg font-semibold">{sub}</span>
        </div>
        {after && (
          <div className="flex items-baseline justify-between text-xs text-muted-foreground">
            <span>Daarna</span>
            <span>{after}</span>
          </div>
        )}
        <div className="flex items-baseline justify-between">
          <span className="text-muted-foreground">Totaal / maand</span>
          <span className="text-lg font-semibold text-primary">{total}</span>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-muted/60 p-3 text-center">
        <p className="text-xs text-muted-foreground">Gem. prijs per scan</p>
        <p className="text-2xl font-semibold">{per}</p>
      </div>
    </div>
  )
}
