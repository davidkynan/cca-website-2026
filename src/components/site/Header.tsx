import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import logo from "@/assets/logoAtwater_big.asset.json";
import { clinic, type Content } from "@/lib/clinic";

export function Header({ c }: { c: Content }) {
  const links = [
    { href: "#services", label: c.nav.services },
    { href: "#testimonials", label: c.nav.testimonials },
    { href: "#about", label: c.nav.about },
    { href: "#pricing", label: c.nav.pricing },
    { href: "#faq", label: c.nav.faq },
    { href: "#contact", label: c.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="shrink-0">
          <img src={logo.url} alt={clinic.name} width={697} height={277} className="h-11 w-auto" />
        </a>
        <nav aria-label={c.nav.label} className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to={c.otherPath}
            aria-label={c.switchAria}
            className="rounded-full border border-border px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            {c.switchLabel}
          </Link>
          <a
            href={clinic.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-3.5 py-2.5 sm:px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Phone className="size-4" aria-hidden />
            <span className="max-sm:sr-only">{c.nav.callNow}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
