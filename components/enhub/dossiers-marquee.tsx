import { MapPin, FileText } from "lucide-react"

const dossiers = [
  { name: "Familie De Vries", count: 4, desc: "6 panelen + batterij, offerte fase", date: "14 mrt 2026" },
  { name: "Kantoor Zwolle", count: 2, desc: "Plat dak, 3-fase aansluiting", date: "10 mrt 2026" },
  { name: "Villa Amsterdam", count: 7, desc: "Warmtepomp + zonnepanelen", date: "3 mrt 2026" },
  { name: "Woning Utrecht", count: 3, desc: "Schuindak oost-west, 10 panelen", date: "22 feb 2026" },
  { name: "Bedrijfspand Breda", count: 5, desc: "Grote installatie, SDE++ subsidie", date: "18 feb 2026" },
  { name: "Appartement Den Haag", count: 1, desc: "Balkon panelen, beperkt vermogen", date: "12 feb 2026" },
]

export function DossiersMarquee() {
  const items = [...dossiers, ...dossiers]
  return (
    <section className="overflow-hidden py-8">
      <div className="marquee-mask">
        <div className="flex w-max animate-marquee gap-4">
          {items.map((d, i) => (
            <article
              key={`${d.name}-${i}`}
              className="flex w-72 shrink-0 flex-col rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  <MapPin className="h-4 w-4 text-primary" />
                  {d.name}
                </span>
                <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  <FileText className="h-3 w-3" />
                  {d.count}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{d.desc}</p>
              <p className="mt-4 text-xs text-muted-foreground">{d.date}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
