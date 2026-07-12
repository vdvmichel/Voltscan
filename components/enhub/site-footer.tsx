import { Zap } from "lucide-react"

const links = [
  "Algemene Voorwaarden",
  "Privacybeleid",
  "Cookiebeleid",
  "Prijzen",
  "Enhub Studio",
  "FAQ",
  "Over ons",
  "Blogs",
  "API",
  "Contact",
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
              <Zap className="h-4 w-4 fill-current" />
            </span>
            <span className="text-lg tracking-tight">Enhub</span>
          </a>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((l) => (
              <a
                key={l}
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l}
              </a>
            ))}
          </nav>

          <p className="max-w-md text-sm text-muted-foreground">
            Onafhankelijke energiesimulaties voor een slimmere energietoekomst.
          </p>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; 2026 enhub.nl. Alle rechten voorbehouden.
          </p>
        </div>
      </div>
    </footer>
  )
}
