import { Sun, Plus, ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionLabel } from "../section-label"

// Monthly production stacked (direct / battery / delivered / wasted) in kWh
const months = [
  { m: "Jan", d: 120, b: 40, t: 30, w: 10 },
  { m: "Feb", d: 180, b: 60, t: 50, w: 12 },
  { m: "Mrt", d: 320, b: 120, t: 140, w: 30 },
  { m: "Apr", d: 460, b: 180, t: 240, w: 50 },
  { m: "Mei", d: 520, b: 220, t: 300, w: 70 },
  { m: "Jun", d: 540, b: 230, t: 320, w: 90 },
  { m: "Jul", d: 520, b: 220, t: 300, w: 85 },
  { m: "Aug", d: 470, b: 190, t: 260, w: 60 },
  { m: "Sep", d: 360, b: 140, t: 170, w: 35 },
  { m: "Okt", d: 240, b: 90, t: 90, w: 18 },
  { m: "Nov", d: 130, b: 45, t: 35, w: 10 },
  { m: "Dec", d: 90, b: 30, t: 20, w: 6 },
]
const MAX = 1200

const segments = [
  { key: "d", label: "Direct verbruikt", color: "var(--chart-2)" },
  { key: "b", label: "Naar batterij", color: "var(--chart-3)" },
  { key: "t", label: "Teruggeleverd", color: "var(--primary)" },
  { key: "w", label: "Verspild", color: "var(--muted-foreground)" },
] as const

// Donut distribution
const donut = [
  { label: "Eigen verbruik", value: 46, color: "var(--primary)" },
  { label: "Batterij", value: 22, color: "var(--chart-3)" },
  { label: "Teruggeleverd", value: 26, color: "var(--chart-2)" },
  { label: "Verspild", value: 6, color: "var(--muted-foreground)" },
]

function DonutChart() {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  let offset = 0
  return (
    <div className="relative mx-auto h-44 w-44">
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        {donut.map((seg) => {
          const dash = (seg.value / 100) * circumference
          const el = (
            <circle
              key={seg.label}
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="16"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
            />
          )
          offset += dash
          return el
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold">8.990</span>
        <span className="text-xs text-muted-foreground">kWh/jaar</span>
      </div>
    </div>
  )
}

function Gauge() {
  const pct = 0.62 // 15.4 years mapped visually
  const radius = 52
  const circ = 2 * Math.PI * radius
  return (
    <div className="relative mx-auto h-44 w-44">
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--muted)" strokeWidth="10" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="var(--chart-3)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${pct * circ} ${circ}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs uppercase tracking-wider text-muted-foreground">Terugverdientijd</span>
        <span className="text-3xl font-bold">15.4</span>
        <span className="text-xs text-muted-foreground">jaar</span>
      </div>
    </div>
  )
}

function Card({
  eyebrow,
  title,
  desc,
  children,
}: {
  eyebrow: string
  title: string
  desc: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{eyebrow}</p>
      <h3 className="mt-2 text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
      <div className="mt-6">{children}</div>
    </div>
  )
}

export function ParticulierenDashboard() {
  return (
    <section className="bg-muted/40 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionLabel>Dashboard</SectionLabel>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Dezelfde modules, schaal voor thuis
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Gebruik dezelfde scenarioanalyse voor opwek, opslag, verbruik en rendement, maar dan
          afgestemd op jouw woning.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Card
            eyebrow="Productie"
            title="Jaarlijkse opwek en verbruik"
            desc="Maandelijkse zonnepanelen productie — totaal 8.990 kWh/jaar. Piekmomenten in mei door meer zonuren."
          >
            <div className="flex h-52 items-end justify-between gap-1.5">
              {months.map((mo) => {
                const total = mo.d + mo.b + mo.t + mo.w
                return (
                  <div key={mo.m} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                    <div
                      className="flex w-full flex-col-reverse overflow-hidden rounded-t-sm"
                      style={{ height: `${(total / MAX) * 100}%` }}
                    >
                      {segments.map((s) => (
                        <div
                          key={s.key}
                          style={{ height: `${(mo[s.key] / total) * 100}%`, backgroundColor: s.color }}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-muted-foreground">{mo.m}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
              {segments.map((s) => (
                <span key={s.key} className="flex items-center gap-1.5 text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                  {s.label}
                </span>
              ))}
            </div>
          </Card>

          <Card
            eyebrow="Verdeling"
            title="Waar gaat je stroom naartoe"
            desc="Verhouding tussen eigen verbruik, opslag, teruglevering en overschot."
          >
            <DonutChart />
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {donut.map((d) => (
                <span key={d.label} className="flex items-center gap-1.5 text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  {d.label}
                </span>
              ))}
            </div>
          </Card>

          <Card
            eyebrow="Batterij"
            title="Terugverdientijd"
            desc="Op basis van je verbruiksprofiel en energietarieven."
          >
            <Gauge />
          </Card>

          <Card
            eyebrow="Zonnepanelen"
            title="Slimme uitbreiding"
            desc="Bekijk hoeveel panelen je kunt bijplaatsen en wat het totale vermogen wordt."
          >
            <div className="flex items-center justify-center gap-3">
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-background p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Sun className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Huidig</p>
                  <p className="font-semibold">18 panelen</p>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Plus className="h-4 w-4" />
              </span>
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-background p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Sun className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Huidig + nieuw</p>
                  <p className="font-semibold">28 panelen</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-semibold">Zakelijke gebruiker?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Ontdek de voordelen van Enhub Studio voor jouw bedrijf.
            </p>
          </div>
          <Button className="shrink-0 rounded-lg bg-foreground text-background hover:bg-foreground/90">
            <Zap className="mr-1 h-4 w-4 fill-current" />
            Start gratis woningscan
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
