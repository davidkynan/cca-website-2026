import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logo from "@/assets/logoAtwater_big.asset.json";
import { onScrollFrame } from "@/components/site/motion";
import { clinic, type Content } from "@/lib/clinic";

const sectionIds = ["services", "testimonials", "about", "pricing", "contact", "faq"] as const;

export function Header({ c }: { c: Content }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const links = sectionIds.map((id) => ({ id, href: `#${id}`, label: c.nav[id] }));

  // Highlight the section being read and fill the progress line.
  useEffect(() => {
    return onScrollFrame(() => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 lg:px-8 py-3">
        <a href="#top" className="shrink-0" onClick={() => setOpen(false)}>
          <img src={logo.url} alt={clinic.name} width={697} height={277} className="h-11 w-auto" />
        </a>

        <nav
          aria-label={c.nav.label}
          className="hidden items-center gap-1 text-sm font-medium min-[900px]:flex"
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={l.href}
              aria-current={active === l.id ? "location" : undefined}
              className={`rounded-full px-3 py-2 transition-colors ${
                active === l.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary hover:text-brand"
              }`}
            >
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 lg:px-5"
          >
            <Phone className="size-4" aria-hidden />
            <span className="max-lg:sr-only">{c.nav.callNow}</span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? c.nav.closeMenu : c.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-secondary min-[900px]:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label={c.nav.label}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background px-5 py-3 shadow-soft min-[900px]:hidden"
        >
          <ul className="mx-auto grid max-w-7xl gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.id ? "location" : undefined}
                  className={`block rounded-xl px-4 py-3 font-display text-xl font-semibold ${
                    active === l.id ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div
        ref={progressRef}
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand"
      />
    </header>
  );
}
