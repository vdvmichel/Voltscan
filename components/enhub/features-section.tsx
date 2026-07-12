import { FolderOpen, FileText, Share2, Pencil, ArrowRight } from "lucide-react"
import { SectionLabel } from "./section-label"

const features = [
  {
    icon: FolderOpen,
    tag: "Dossiers",
    title: "Klantdossiers",
    desc: "Groepeer scans per klant. Bewaar notities en scan-historie op één plek.",
  },
  {
    icon: FileText,
    tag: "Export",
    title: "PDF Rapport",
    desc: "Download een professioneel rapport en deel het met je klant.",
  },
  {
    icon: Share2,
    tag: "Delen",
    title: "Scan Delen via URL",
    desc: "Deel resultaten via een unieke link — zonder account.",
  },
  {
    icon: Pencil,
    tag: "Aanpassingen",
    title: "Gratis aanpassingen",
    desc: "Fout gemaakt? Pas je scan gratis aan — tot 2 keer per scan inbegrepen bij MKB+.",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-muted/40 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionLabel>Gebouwd voor professionals</SectionLabel>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Gebouwd voor professionals
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.tag}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent">
                <f.icon className="h-5 w-5 text-primary" />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {f.tag}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}

          <div className="flex flex-col justify-between rounded-2xl border border-primary/30 bg-accent/40 p-6 shadow-sm md:col-span-2 lg:col-span-2">
            <div>
              <h3 className="text-lg font-semibold">Bekijk alle features</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Dossiers, PDF-rapporten, deellinks en gratis aanpassingen — alles inbegrepen.
              </p>
            </div>
            <a
              href="#"
              className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Bekijk prijzen <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
