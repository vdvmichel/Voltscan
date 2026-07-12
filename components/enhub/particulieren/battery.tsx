import { SectionLabel } from "../section-label"

// 24h battery SOC (%) — charges midday on solar, discharges evening
const soc = [30, 26, 22, 20, 18, 18, 22, 34, 48, 62, 74, 84, 90, 88, 80, 70, 62, 56, 48, 42, 38, 35, 32, 30]
const W = 720
const H = 220

function x(i: number) {
  return (i / (soc.length - 1)) * W
}
function y(v: number) {
  return H - (v / 100) * H
}
function linePath(data: number[]) {
  return data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")
}
function areaPath(data: number[]) {
  return `${linePath(data)} L${W},${H} L0,${H} Z`
}

const stats = [
  {
    eyebrow: "Passende batterijcapaciteit",
    value: "10 kWh",
    desc: "Een capaciteit die aansluit op het dagelijkse overschot van je zonnepanelen en je avondverbruik.",
  },
  {
    eyebrow: "Extra eigen gebruik",
    value: "+1.420 kWh",
    unit: "per jaar",
    desc: "Zonnestroom die je dankzij de batterij later zelf gebruikt in plaats van teruglevert.",
  },
  {
    eyebrow: "Geschatte besparing",
    value: "€612",
    unit: "per jaar",
    desc: "Het financiële effect van laden en ontladen, berekend met jouw tarieven en terugleververgoeding.",
  },
]

export function ParticulierenBattery() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
      <SectionLabel>Inzicht in thuisbatterijen</SectionLabel>
      <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        Zie wat een batterij opslaat én wat dat je oplevert
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Enhub koppelt de batterij aan je zonneopwek en verbruik. Zo zie je welke capaciteit past, hoeveel
        extra zonnestroom je zelf gebruikt en of de investering financieel logisch is.
      </p>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {stats.map((s) => (
          <div key={s.eyebrow} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {s.eyebrow}
            </p>
            <p className="mt-3 text-3xl font-bold text-primary">
              {s.value}
              {s.unit && <span className="ml-1 text-sm font-medium text-muted-foreground">{s.unit}</span>}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">Voorbeeld dag · batterijniveau</h3>
          <span className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground">
            Laden met zonnestroom
          </span>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="mt-6 h-52 w-full"
          role="img"
          aria-label="Batterijniveau gedurende de dag"
        >
          <defs>
            <linearGradient id="fillSoc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} stroke="var(--border)" strokeWidth="1" />
          ))}
          <path d={areaPath(soc)} fill="url(#fillSoc)" />
          <path d={linePath(soc)} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          {["0", "4", "8", "12", "16", "20", "24"].map((t) => (
            <span key={t}>{t}:00</span>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Voorbeeldwaarden. Je eigen scan gebruikt jouw verbruik, zonneopwek, energietarieven en gekozen
          batterij.
        </p>
      </div>
    </section>
  )
}
