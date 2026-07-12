import { Quote } from "lucide-react"
import { SectionLabel } from "../section-label"

const quotes = [
  {
    text: "Je kunt de precieze batterijconfiguratie opgeven: merk, type, capaciteit, vermogen, RTE, SOC en prijs.",
    name: "KeesJan Deelstra",
    role: 'Auteur van het boek "De Thuisbatterij gids"',
  },
  {
    text: "Ik zag niet alleen hoeveel mijn zonnepanelen konden opwekken, maar ook hoeveel ik daarvan zelf gebruik en of een batterij in mijn situatie logisch is.",
    name: "Voorbeeld gebruikerservaring",
    role: "Illustratieve review van een particuliere woningscan",
  },
]

const stats = [
  { value: "400+", label: "Scans per week" },
  { value: "4,6/5", label: "Gemiddelde waardering" },
  { value: "2 min", label: "Voor een eerste inzicht" },
  { value: "€0", label: "Voor particulieren" },
]

export function ParticulierenReviews() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
      <SectionLabel>Reviews</SectionLabel>
      <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        Gebruikers waarderen de heldere onderbouwing
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Geen verkooppraat, maar inzicht in capaciteit, kosten en rendement op basis van je eigen
        situatie.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {quotes.map((q) => (
          <figure
            key={q.name}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
          >
            <Quote className="h-7 w-7 text-primary/40" />
            <blockquote className="mt-4 text-lg leading-relaxed text-pretty">
              {`\u201C${q.text}\u201D`}
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4">
              <p className="font-medium">{q.name}</p>
              <p className="text-sm text-muted-foreground">{q.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card p-6 text-center">
            <dd className="text-3xl font-semibold text-primary">{s.value}</dd>
            <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
