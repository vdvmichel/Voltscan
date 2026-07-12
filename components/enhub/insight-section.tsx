import { SectionLabel } from "./section-label"

// 24-hour representative day profile (kW / % SOC)
const consumption = [22, 20, 19, 18, 18, 20, 30, 48, 72, 88, 96, 104, 100, 92, 80, 70, 66, 74, 82, 70, 54, 42, 32, 26]
const solar = [0, 0, 0, 0, 0, 2, 10, 24, 40, 54, 62, 66, 64, 58, 48, 36, 22, 10, 3, 0, 0, 0, 0, 0]
const soc = [30, 26, 22, 20, 18, 18, 22, 30, 44, 58, 70, 80, 83, 78, 70, 60, 52, 46, 40, 34, 32, 31, 30, 30]

const CONTRACTED = 80
const KW_MAX = 120
const W = 720
const H = 260
const PAD_L = 4
const PAD_R = 4

function x(i: number) {
  return PAD_L + (i / (consumption.length - 1)) * (W - PAD_L - PAD_R)
}
function yKw(v: number) {
  return H - (v / KW_MAX) * H
}
function ySoc(v: number) {
  return H - (v / 100) * H
}
function linePath(data: number[], yfn: (v: number) => number) {
  return data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${yfn(v).toFixed(1)}`).join(" ")
}
function areaPath(data: number[], yfn: (v: number) => number) {
  return `${linePath(data, yfn)} L${x(data.length - 1).toFixed(1)},${H} L${x(0).toFixed(1)},${H} Z`
}

const highlights = [
  { title: "Piek 104 kW", desc: "24 kW boven de contractwaarde." },
  { title: "Opwek 66 kW", desc: "Zonne-energie dekt de dagvraag." },
  { title: "SOC tot 83%", desc: "Opslag verschuift energie naar de piek." },
]

export function InsightSection() {
  return (
    <section className="bg-muted/40 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionLabel>Inzicht uit één energiescan</SectionLabel>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Zie waar vermogen, opwek en opslag samenkomen
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Enhub vertaalt kwartierdata naar een helder energieprofiel. Zo zie je direct waar pieken
          ontstaan en welk scenario bij het bedrijf past.
        </p>

        <div className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Vermogensprofiel</h3>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                Verbruik, zonneopwek en batterijlaadniveau gedurende een representatieve werkdag.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm">
              <span className="text-muted-foreground">Gecontracteerd</span>{" "}
              <span className="font-semibold">80 kW</span>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <div className="hidden flex-col justify-between py-1 text-xs text-muted-foreground sm:flex">
              <span>120 kW</span>
              <span>80 kW</span>
              <span>40 kW</span>
              <span>0 kW</span>
            </div>
            <div className="relative min-w-0 flex-1">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
                className="h-56 w-full sm:h-64"
                role="img"
                aria-label="Vermogensprofiel grafiek"
              >
                <defs>
                  <linearGradient id="fillConsumption" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-3)" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="var(--chart-3)" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="fillSolar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-2)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="var(--chart-2)" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[0.25, 0.5, 0.75].map((g) => (
                  <line
                    key={g}
                    x1={0}
                    x2={W}
                    y1={H * g}
                    y2={H * g}
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                ))}

                {/* Contracted line */}
                <line
                  x1={0}
                  x2={W}
                  y1={yKw(CONTRACTED)}
                  y2={yKw(CONTRACTED)}
                  stroke="var(--foreground)"
                  strokeWidth="1.5"
                  strokeDasharray="6 5"
                  opacity="0.5"
                />

                <path d={areaPath(solar, yKw)} fill="url(#fillSolar)" />
                <path d={areaPath(consumption, yKw)} fill="url(#fillConsumption)" />

                <path d={linePath(consumption, yKw)} fill="none" stroke="var(--chart-3)" strokeWidth="2.5" />
                <path d={linePath(solar, yKw)} fill="none" stroke="var(--chart-2)" strokeWidth="2.5" />
                <path
                  d={linePath(soc, ySoc)}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  strokeDasharray="2 4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                {["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Legend color="var(--chart-3)" label="Verbruik" />
            <Legend color="var(--chart-2)" label="Zonneopwek" />
            <Legend color="var(--primary)" label="Batterij SOC" dashed />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-xl border border-border bg-background p-4">
                <p className="font-semibold">{h.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{h.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-primary/20 bg-accent/40 p-4 text-sm leading-relaxed">
            <span className="font-semibold text-accent-foreground">Kans uit deze scan: </span>
            <span className="text-muted-foreground">
              een batterij kan de middagpiek afvlakken, meer zonnestroom lokaal benutten en uitbreiding
              binnen de bestaande aansluiting mogelijk maken.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Legend({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <span className="flex items-center gap-2 text-muted-foreground">
      <span
        className="inline-block h-0.5 w-5 rounded-full"
        style={{
          backgroundColor: dashed ? "transparent" : color,
          backgroundImage: dashed ? `repeating-linear-gradient(to right, ${color} 0 4px, transparent 4px 7px)` : undefined,
        }}
      />
      {label}
    </span>
  )
}
