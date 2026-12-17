import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import assessment from "@/assets/clinic-assessment.asset.json";
import back from "@/assets/clinic-back.asset.json";
import smiling from "@/assets/clinic-doctor.asset.json";
import heroPhoto from "@/assets/clinic-hero.asset.json";
import neck from "@/assets/clinic-neck.asset.json";
import shoulders from "@/assets/clinic-shoulders.asset.json";
import portrait from "@/assets/simon-portrait.asset.json";
import { BookingForm } from "@/components/site/BookingForm";
import { Testimonials } from "@/components/site/Testimonials";
import { Header } from "@/components/site/Header";
import { CountUp, ParallaxImage, ParallaxLayer, Reveal, Tilt } from "@/components/site/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { clinic, type Content } from "@/lib/clinic";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand">{children}</p>
  );
}

function RevealHeading({ children, className }: { children: ReactNode; className: string }) {
  return (
    <Reveal>
      <h2 className={className}>{children}</h2>
    </Reveal>
  );
}

const cta =
  "inline-flex min-h-13 h-auto text-center items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-brand-foreground transition-colors hover:bg-brand/90";

export function ClinicPage({ c }: { c: Content }) {
  const {
    ui,
    stats,
    conditions,
    factors,
    services,
    steps,
    bio,
    credentials,
    firstVisit,
    initialVisits,
    followUps,
    insurers,
    faqs,
  } = c;
  return (
    <div id="top" className="min-h-screen">
      <Header c={c} />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-secondary">
          <ParallaxLayer
            className="-top-24 -left-24 size-96"
            paint="bg-accent opacity-70 blur-3xl"
            strength={120}
          />
          <ParallaxLayer
            className="right-[8%] bottom-[-6rem] size-72"
            paint="bg-background blur-2xl"
            strength={-90}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
            <div className="hero-enter min-w-0">
              <Eyebrow>{ui.tagline}</Eyebrow>
              <h1 className="text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-7xl">
                {ui.heroTitle}
              </h1>
              <p className="mt-4 font-display text-3xl sm:text-4xl">
                {ui.heroSubA}
                <em className="text-brand">{ui.heroSubEm}</em>
                {ui.heroSubB}
              </p>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                {ui.heroText}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="#contact" className={cta}>
                  {ui.bookCta}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
                >
                  <Phone className="size-4" aria-hidden />
                  {clinic.phone}
                </a>
              </div>
            </div>
            <Tilt max={3}>
            <ParallaxImage
              src={heroPhoto.url}
              alt={ui.heroAlt}
              width={1600}
              height={1067}
              priority
              strength={100}
              scale={1.4}
              className="aspect-[3/2] w-full rounded-[2.5rem] shadow-soft lg:aspect-[4/5]"
              imgClassName="object-[60%_center]"
            />
            </Tilt>
          </div>
        </section>

        {/* Stats */}
        <section
          aria-label={ui.statsLabel}
          className="relative overflow-hidden bg-ink text-ink-foreground"
        >
          <ParallaxImage
            src={shoulders.url}
            alt=""
            width={1600}
            height={900}
            strength={70}
            className="absolute inset-0 opacity-25"
          />
          <dl className="relative mx-auto grid max-w-6xl box-grid grid-cols-2 px-5 py-14 lg:grid-cols-4 lg:py-20">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse gap-2 rounded-3xl border border-ink-foreground/20 bg-ink/60 p-5 text-center backdrop-blur-md sm:p-7"
              >
                <dt className="text-sm text-ink-muted">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tabular-nums sm:text-4xl">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Conditions */}
        <section className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Eyebrow>{ui.condEyebrow}</Eyebrow>
              <RevealHeading className="text-4xl font-semibold sm:text-5xl">{ui.condTitle}</RevealHeading>
              <ParallaxImage
                src={assessment.url}
                alt={ui.assessAlt}
                width={1600}
                height={900}
                className="mt-8 aspect-[4/3] w-full rounded-3xl"
              />
            </div>
            <Reveal>
            <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
              {conditions.map((c, i) => (
                <li key={c.title} className="bg-card p-7">
                  <span className="font-display text-sm text-brand">0{i + 1}</span>
                  <h3 className="mt-2 text-2xl font-semibold">{c.title}</h3>
                  <p className="mt-2 text-muted-foreground">{c.text}</p>
                </li>
              ))}
            </ul>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <Eyebrow>{ui.svcEyebrow}</Eyebrow>
                <RevealHeading className="text-4xl font-semibold text-balance sm:text-5xl">
                  {ui.svcTitle}
                </RevealHeading>
              </div>
              <div>
                <p className="text-lg text-muted-foreground">
                  {ui.svcIntro}
                </p>
                <ul className="mt-6 grid gap-4">
                  {factors.map((f) => (
                    <li key={f.title} className="flex gap-3">
                      <Check className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                      <span>
                        <strong>{f.title}</strong> — {f.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mt-16 text-2xl font-semibold">{ui.svcHeading}</h3>
            <div className="mt-6 box-grid grid md:grid-cols-2">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={(i % 2) * 120} className="flex">
                <Tilt className="flex w-full">
                <article className="flex w-full flex-col rounded-3xl bg-card p-7 transition-shadow duration-300 hover:shadow-soft sm:p-8">
                  <h4 className="font-display text-2xl font-semibold">{s.title}</h4>
                  <p className="mt-3 text-muted-foreground">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2 pt-2">
                    {s.benefits.map((b) => (
                      <li
                        key={b}
                        className="rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
                </Tilt>
                </Reveal>
              ))}
            </div>

            <div className="mt-5 box-grid grid sm:grid-cols-3">
              {[back, neck, smiling].map((photo, i) => (
                <Tilt key={photo.url}>
                <ParallaxImage
                  src={photo.url}
                  alt={ui.galleryAlts[i] ?? ""}
                  width={1600}
                  height={1067}
                  strength={i === 1 ? 34 : 18}
                  className="aspect-[4/3] w-full rounded-3xl sm:aspect-square"
                  imgClassName={i === 2 ? "object-[72%_center]" : ""}
                />
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        {/* Moving photo band */}
        <section aria-hidden className="relative h-[55vh] min-h-80 overflow-hidden bg-ink text-ink-foreground">
          <ParallaxImage
            src={neck.url}
            alt=""
            width={1600}
            height={1067}
            strength={90}
            scale={1.45}
            className="absolute inset-0 opacity-60"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-6xl items-end px-5 pb-12">
            <Reveal>
              <p className="font-display text-4xl font-semibold text-balance sm:text-6xl">
                {ui.heroSubA}
                <em className="text-ink-muted">{ui.heroSubEm}</em>
                {ui.heroSubB}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="max-w-3xl">
            <Eyebrow>{ui.stepsEyebrow}</Eyebrow>
            <RevealHeading className="text-4xl font-semibold text-balance sm:text-5xl">
              {ui.stepsTitle}
            </RevealHeading>
            <p className="mt-5 text-lg text-muted-foreground">
              {ui.stepsText}
            </p>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-primary pt-6">
                <Reveal delay={i * 140}>
                <span className="font-display text-6xl font-semibold text-primary/25">{i + 1}</span>
                <h3 className="mt-3 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <p className="font-display text-2xl">{ui.ready}</p>
            <a href="#contact" className={cta}>
              {ui.bookTreatment}
            </a>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="relative overflow-hidden bg-ink text-ink-foreground">
          <ParallaxLayer
            className="-top-40 right-[-10rem] size-[32rem]"
            paint="bg-primary opacity-50 blur-3xl"
            strength={160}
          />
          <div className="relative mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <div className="max-w-3xl">
              <RevealHeading className="text-4xl font-semibold sm:text-5xl">{ui.testTitle}</RevealHeading>
              <p className="mt-5 text-lg text-ink-muted">
                {ui.testText}
              </p>
            </div>
            <Testimonials c={c} />
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Eyebrow>{ui.aboutEyebrow}</Eyebrow>
          <RevealHeading className="text-4xl font-semibold sm:text-5xl">{ui.aboutTitle}</RevealHeading>
          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-12 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Tilt className="max-w-[16rem] md:max-w-none">
              <ParallaxImage
                src={portrait.url}
                alt={ui.portraitAlt}
                width={1600}
                height={1600}
                strength={16}
                className="aspect-square w-full rounded-[2rem] shadow-soft"
                imgClassName="object-top"
              />
              </Tilt>
              <p className="mt-5 font-display text-xl font-semibold">{ui.doctorName}</p>
              <p className="mt-1 text-muted-foreground">{ui.doctorRole}</p>
              <h3 className="mt-8 text-xl font-semibold">{ui.trusted}</h3>
              <ul className="mt-4 grid gap-3 text-sm">
                {credentials.map((c) => (
                  <li key={c.code} className="flex gap-3">
                    <span className="w-12 shrink-0 font-semibold text-brand">{c.code}</span>
                    <span className="text-muted-foreground">{c.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="grid gap-4 text-lg text-muted-foreground">
                {bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <blockquote className="mt-8 border-l-2 border-brand pl-5 font-display text-2xl italic">
                {ui.quote}
              </blockquote>
            </div>
          </div>

          <Reveal className="mt-14 rounded-3xl bg-secondary p-7 text-center sm:p-10">
            <h3 className="text-2xl font-semibold text-balance">{ui.firstVisitTitle}</h3>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {firstVisit.map((item, i) => (
                <li key={item} className="flex flex-col items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-primary font-display text-xl font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="max-w-xs text-balance">{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <Eyebrow>{ui.priceEyebrow}</Eyebrow>
            <RevealHeading className="text-4xl font-semibold sm:text-5xl">{ui.priceTitle}</RevealHeading>

            <h3 className="mt-12 text-2xl font-semibold">{ui.initialTitle}</h3>
            <div className="mt-5 box-grid grid md:grid-cols-2">
              {initialVisits.map((v) => (
                <Reveal key={v.title} className="flex">
                <Tilt className="flex w-full">
                <article
                  className={
                    v.recommended
                      ? "w-full rounded-3xl bg-primary p-7 text-primary-foreground sm:p-8"
                      : "w-full rounded-3xl bg-card p-7 sm:p-8"
                  }
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display text-2xl font-semibold">{v.title}</h4>
                      <p className="mt-1 text-sm opacity-75">{v.duration}</p>
                    </div>
                    {v.recommended ? (
                      <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                        {ui.recommended}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-6 font-display text-5xl font-semibold">{v.price}</p>
                  <ul className="mt-6 grid gap-3 border-t border-current/15 pt-6">
                    {v.items.map((item) => (
                      <li key={item.label} className="flex justify-between gap-4">
                        <span>{item.label}</span>
                        <span className="shrink-0 font-semibold">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </article>
                </Tilt>
                </Reveal>
              ))}
            </div>

            <div className="mt-5 box-grid grid md:grid-cols-2">
              <article className="rounded-3xl bg-card p-7 sm:p-8">
                <h3 className="text-2xl font-semibold">{ui.followTitle}</h3>
                <ul className="mt-5 grid gap-4">
                  {followUps.map((f) => (
                    <li key={f.label} className="flex items-baseline justify-between gap-4">
                      <span>
                        <span className="font-semibold">{f.label}</span>
                        <span className="text-muted-foreground"> — {f.duration}</span>
                      </span>
                      <span className="shrink-0 font-display text-2xl font-semibold">
                        {f.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-muted-foreground">
                  {ui.extraCharges}
                </p>
              </article>

              <article className="rounded-3xl bg-card p-7 sm:p-8">
                <h3 className="text-2xl font-semibold">{ui.insTitle}</h3>
                <p className="mt-3 text-muted-foreground">
                  {ui.insText}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {[...insurers, ui.manyMore].map((name) => (
                    <li key={name} className="rounded-full border border-border px-3.5 py-1.5 text-sm">
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="mt-5 box-grid grid md:grid-cols-2">
              <article className="rounded-3xl border border-border p-7 sm:p-8">
                <h3 className="text-2xl font-semibold">{ui.formsTitle}</h3>
                <p className="mt-3 text-muted-foreground">
                  {ui.formsText}
                </p>
                <a
                  href={`mailto:${clinic.email}?subject=${encodeURIComponent(ui.formsSubject)}`}
                  className="mt-5 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
                >
                  <Mail className="size-4" aria-hidden />
                  {ui.formsLink}
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Visit the clinic */}
        <section id="visit" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <RevealHeading className="text-4xl font-semibold sm:text-5xl">{ui.visitTitle}</RevealHeading>
              <p className="mt-5 text-lg text-muted-foreground">{ui.visitText}</p>
              <p className="mt-6 flex items-center gap-3"><MapPin className="size-5 shrink-0 text-brand" aria-hidden />{c.address}</p>
              <a href={clinic.mapUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand underline underline-offset-4">{ui.mapLink}<ArrowRight className="size-4" aria-hidden /></a>
            </div>
            <iframe title={ui.mapTitle} src="https://www.google.com/maps?q=2228+St-Antoine+Ouest+Montreal+QC+H3J+1A7&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-3xl border border-border sm:h-96" />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative overflow-hidden bg-primary text-primary-foreground">
          <ParallaxLayer
            className="bottom-[-12rem] left-[-8rem] size-[30rem]"
            paint="bg-brand opacity-70 blur-3xl"
            strength={140}
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
            <div className="min-w-0">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] opacity-75">
                {ui.contactEyebrow}
              </p>
              <RevealHeading className="text-4xl font-semibold text-balance sm:text-5xl">
                {ui.contactTitle}
              </RevealHeading>
              <p className="mt-5 text-lg opacity-85">
                {ui.contactText}
              </p>
              <ul className="mt-10 grid gap-5 text-lg">
                <li>
                  <a href={clinic.phoneHref} className="flex items-center gap-3 hover:underline">
                    <Phone className="size-5 shrink-0" aria-hidden />
                    {clinic.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${clinic.email}`}
                    className="flex items-center gap-3 break-all hover:underline"
                  >
                    <Mail className="size-5 shrink-0" aria-hidden />
                    {clinic.email}
                  </a>
                </li>
                <li>
                  <a
                    href={clinic.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 hover:underline"
                  >
                    <MapPin className="mt-1 size-5 shrink-0" aria-hidden />
                    {c.address}
                  </a>
                </li>
              </ul>
            </div>
            <Reveal>
              <BookingForm c={c} />
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr]">
            <div>
              <RevealHeading className="text-4xl font-semibold sm:text-5xl">{ui.faqTitle}</RevealHeading>
              <p className="mt-5 text-lg text-muted-foreground">
                {ui.faqText}
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="py-5 text-left font-display text-xl font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    <div className="grid gap-4">
                      {(f.a.includes("\n\n") ? f.a.split("\n\n") : f.a.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ö])/).reduce<string[]>((paragraphs, sentence, index) => {
                        if (index % 2 === 0) paragraphs.push(sentence);
                        else paragraphs[paragraphs.length - 1] += " " + sentence;
                        return paragraphs;
                      }, [])).map((paragraph) => <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>)}
                      {f.references ? (
                        <details className="border-t border-border pt-4">
                          <summary className="cursor-pointer font-semibold underline underline-offset-4">{ui.references}</summary>
                          <ol className="mt-4 list-decimal space-y-3 pl-5">
                            {f.references.map((reference) => <li key={reference}>{reference}</li>)}
                          </ol>
                        </details>
                      ) : null}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-5 pt-14 text-center">
          <h2 className="text-3xl font-semibold">{ui.footerTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-muted">{ui.footerText}</p>
          <a href="#contact" className={`${cta} mt-6 h-auto min-h-13 whitespace-normal text-center`}>{ui.bookCta}<ArrowRight className="size-4 shrink-0" aria-hidden /></a>
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg font-semibold">{clinic.name}</p>
          <p className="text-ink-muted">
            © 2026 {clinic.name}. {ui.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}
