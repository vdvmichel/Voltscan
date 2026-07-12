import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionLabel } from "../section-label"

const rows = [
  {
    problem: "Zijn zonnepanelen na het stoppen van salderen nog rendabel voor mij?",
    insight:
      "Zie wat je panelen opleveren op basis van eigen verbruik, teruglevering en de situatie zonder salderen.",
  },
  {
    problem: "Verdient een thuisbatterij zich in mijn situatie echt terug?",
    insight:
      "Vergelijk batterijgroottes op investering, jaarlijkse besparing en terugverdientijd voor jouw woning.",
  },
  {
    problem: "Hoeveel zonnepanelen of batterijcapaciteit heb ik werkelijk nodig?",
    insight:
      "Ontdek vanaf welk punt extra panelen of batterijcapaciteit nauwelijks nog financieel voordeel geven.",
  },
  {
    problem: "Hoe vergelijk ik offertes zonder appels met peren te vergelijken?",
    insight:
      "Vergelijk scenario's met dezelfde woningdata, tarieven en uitgangspunten, zodat je geen appels met peren vergelijkt.",
  },
  {
    problem: "Wat gebeurt er met mijn voordeel als tarieven of vergoedingen veranderen?",
    insight:
      "Zie hoe eigen verbruik, terugleververgoeding en energietarieven doorwerken in de uitkomst.",
  },
]

export function ParticulierenQuestions() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
      <SectionLabel>De 5 belangrijkste vragen</SectionLabel>
      <h2 className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        Waar huiseigenaren vóór een investering antwoord op willen
      </h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Enhub rekent jouw woning door en maakt zichtbaar welke investering logisch is, waar risico zit
        en wanneer mooie verkoopbeloftes niet uitkomen.
      </p>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border">
        <div className="hidden grid-cols-[1.2fr_1.6fr_auto] gap-4 bg-muted/60 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground md:grid">
          <span>Probleem</span>
          <span>Wat je inzichtelijk krijgt</span>
          <span>Enhub</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.problem}
            className={`grid grid-cols-1 gap-2 px-6 py-4 md:grid-cols-[1.2fr_1.6fr_auto] md:items-center md:gap-4 ${
              i % 2 === 1 ? "bg-muted/30" : "bg-card"
            }`}
          >
            <p className="font-medium">{r.problem}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{r.insight}</p>
            <div className="md:justify-self-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                <Check className="h-3.5 w-3.5 text-primary" /> Ja
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-lg font-semibold">Klaar om je woning door te rekenen?</p>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Ga van een Studio-profiel naar een gratis Enhub-scan met concrete opbrengst, kosten en
            terugverdientijd.
          </p>
        </div>
        <Button className="shrink-0 rounded-lg bg-foreground text-background hover:bg-foreground/90">
          Bereken mijn situatie
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </section>
  )
}
