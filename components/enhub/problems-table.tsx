import { Check, Minus, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionLabel } from "./section-label"

const rows = [
  {
    problem: "Mijn klant heeft geen complete of bruikbare verbruiksdata",
    insight:
      "Start met P1-data, jaarverbruik of een onderbouwd profiel en houd zichtbaar waarop de berekening is gebaseerd.",
    supported: true,
  },
  {
    problem: "Mijn klant weet niet wat een warmtepomp of EV later verandert",
    insight:
      "Neem warmtepomp, EV, laadmomenten en andere grote verbruikers mee voordat je zonnepanelen of opslag adviseert.",
    supported: true,
  },
  {
    problem: "Mijn klant kan verschillende oplossingen en offertes niet eerlijk vergelijken",
    insight:
      "Zet zonnepanelen, batterij, laadinfra en tarieven naast elkaar met dezelfde klantdata en uitgangspunten.",
    supported: true,
  },
  {
    problem: "Mijn klant vertrouwt de beloofde besparing en terugverdientijd niet",
    insight:
      "Maak eigen verbruik, teruglevering, jaarlijkse besparing en terugverdientijd zichtbaar in een uitlegbare simulatie.",
    supported: true,
  },
  {
    problem: "Niet alle beslissers van mijn klant zitten bij het adviesgesprek",
    insight:
      "Deel een klantlink of PDF met inkoper, directie, partner of mede-eigenaar zonder de onderbouwing opnieuw te maken.",
    supported: true,
  },
  {
    problem: "Projecten raken versnipperd over spreadsheets, offertes en mailboxen",
    insight:
      "Bundel profielen, scans en scenario's per klant of project, zodat opvolging overdraagbaar blijft binnen de keten.",
    supported: true,
  },
  {
    problem: "Mijn klant verwacht direct een definitief technisch ontwerp",
    insight:
      "Enhub ondersteunt vooradvies en scenariovergelijking, maar vervangt geen schouw, constructieberekening of definitieve engineering.",
    supported: false,
  },
  {
    problem: "Mijn klant vraagt om gegarandeerd rendement of gegarandeerde besparing",
    insight:
      "De uitkomst blijft afhankelijk van invoer, tarieven, gebruik en toekomstige omstandigheden; Enhub geeft een onderbouwde prognose, geen garantie.",
    supported: false,
  },
]

export function ProblemsTable() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
      <SectionLabel>Klantgesprekken</SectionLabel>
      <h2 className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        Waar jij en je klant op vastlopen
      </h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Los knelpunten op in je eigen verkoopproces én twijfels bij de zakelijke of particuliere
        eindklant. Van intake en scenariovergelijking tot een onderbouwd voorstel dat intern en bij de
        klant overeind blijft.
      </p>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border">
        <div className="hidden grid-cols-[1.2fr_1.6fr_auto] gap-4 bg-muted/60 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground md:grid">
          <span>Probleem</span>
          <span>Wat je inzichtelijk krijgt</span>
          <span>Ondersteund</span>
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
              {r.supported ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                  <Check className="h-3.5 w-3.5 text-primary" /> Ja
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  <Minus className="h-3.5 w-3.5" /> Nee
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-lg font-semibold">Klaar om partneradvies schaalbaar te maken?</p>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Werk met één rekenbasis voor je team, partners en eindklanten, inclusief dossiers,
            scenario&apos;s en deelbare rapportages.
          </p>
        </div>
        <Button className="shrink-0 rounded-lg bg-foreground text-background hover:bg-foreground/90">
          Start met Enhub
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </section>
  )
}
