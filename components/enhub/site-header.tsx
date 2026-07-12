"use client"

import { useState } from "react"
import { Zap, ChevronDown, Sun, Moon, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const toepassingItems = [
  {
    title: "Netcongestie",
    desc: "Scenario's voor piekbelasting, aansluitdruk en peakshaving.",
  },
  {
    title: "Batterij berekening",
    desc: "Bereken capaciteit, vermogen en rendement van opslag.",
  },
  {
    title: "Laadplein",
    desc: "Configureer voertuigen, laders en slim laden op locatie.",
  },
]

const navLinks = [
  { label: "Bedrijven", href: "/doelgroep/mkb" },
  { label: "Particulieren", href: "/doelgroep/particulieren" },
  { label: "API", href: "#" },
  { label: "Enhub Studio", href: "#" },
  { label: "Over ons", href: "#" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    document.documentElement.classList.toggle("light", !next)
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-border bg-background/80 px-4 py-2.5 shadow-sm backdrop-blur-md">
        <a href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
            <Zap className="h-4 w-4 fill-current" />
          </span>
          <span className="text-lg tracking-tight">Enhub</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Toepassing
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {dropdownOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-xl border border-border bg-popover p-2 shadow-lg">
                  {toepassingItems.map((item) => (
                    <a
                      key={item.title}
                      href="#"
                      className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                    >
                      <span className="text-sm font-medium text-foreground">{item.title}</span>
                      <span className="text-xs text-muted-foreground">{item.desc}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <a
            href="#"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary sm:block"
          >
            Inloggen/registreren
          </a>
          <Button className="hidden rounded-lg bg-foreground text-background hover:bg-foreground/90 sm:inline-flex">
            Start gratis scan
          </Button>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-background p-3 shadow-lg lg:hidden">
          <div className="flex flex-col">
            <span className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Toepassing
            </span>
            {toepassingItems.map((item) => (
              <a key={item.title} href="#" className="rounded-lg px-3 py-2 text-sm hover:bg-muted">
                {item.title}
              </a>
            ))}
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="rounded-lg px-3 py-2 text-sm hover:bg-muted">
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <a href="#" className="rounded-lg px-3 py-2 text-sm font-medium">
                Inloggen/registreren
              </a>
              <Button className="rounded-lg bg-foreground text-background hover:bg-foreground/90">
                Start gratis scan
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
