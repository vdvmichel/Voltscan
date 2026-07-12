"use client"

import { useEffect, useState } from "react"
import { Zap, CircleCheck, Sun, ArrowRight, BatteryCharging } from "lucide-react"
import { Button } from "@/components/ui/button"

const rotating = ["zonnepanelen passen bij jouw woning", "een thuisbatterij zich terugverdient", "je zelf meer zonnestroom gebruikt"]

export function ParticulierenHero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % rotating.length), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 lg:grid-cols-2 lg:items-center lg:gap-8 lg:pb-24 lg:pt-16">
        {/* Left: report preview */}
        <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:col-span-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-0.5 w-6 rounded-full bg-primary" />
              Doel van dit rapport
            </div>
            <h3 className="mt-3 text-xl font-semibold">Meer eigen zonnestroom</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Zie welke capaciteit bij je verbruik past en of de investering rendabel is.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {["18 zonnepanelen", "10 kWh batterij", "3 kW aansluiting"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Terugverdientijd</p>
            <p className="mt-2 text-3xl font-bold text-primary">
              6.2 <span className="text-base font-medium text-muted-foreground">jaar</span>
            </p>
            <div className="mt-3 rounded-lg bg-accent/60 p-2.5 text-xs leading-relaxed text-accent-foreground">
              <BatteryCharging className="mb-1 h-4 w-4" />
              Batterij + panelen samen doorgerekend.
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Extra eigen gebruik</p>
            <p className="mt-2 text-3xl font-bold">
              +1.420 <span className="text-base font-medium text-muted-foreground">kWh</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Zonnestroom die je zelf gebruikt in plaats van teruglevert.
            </p>
          </div>
        </div>

        {/* Right: copy */}
        <div className="order-1 lg:order-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-0.5 w-6 rounded-full bg-primary" />
            Onafhankelijk energieadvies voor thuis
          </div>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Bereken hoeveel{" "}
            <span key={index} className="inline-block text-primary">
              {rotating[index]}
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Ontdek hoeveel panelen logisch zijn, wat ze jaarlijks opleveren en hoe snel je investering
            zich terugverdient — op basis van je eigen verbruik.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
              <Zap className="mr-1 h-4 w-4 fill-current" />
              Start gratis woningscan
            </Button>
            <Button size="lg" variant="outline" className="rounded-lg bg-transparent">
              Bekijk voorbeeldrapport
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Probeer gratis", "Gratis preview · rapport te ontgrendelen", "Direct resultaat"].map((b) => (
              <span key={b} className="flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 text-primary" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
