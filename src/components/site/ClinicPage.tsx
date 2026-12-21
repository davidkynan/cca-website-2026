import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  FlaskConical,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";

import assessment from "@/assets/clinic-assessment.asset.json";
import back from "@/assets/clinic-back.asset.json";
import smiling from "@/assets/clinic-doctor.asset.json";
import heroPhoto from "@/assets/clinic-hero.asset.json";
import neck from "@/assets/clinic-neck.asset.json";
import shoulders from "@/assets/clinic-shoulders.asset.json";
import portrait from "@/assets/simon-portrait.asset.json";
import { BookingForm } from "@/components/site/BookingForm";
import { FaqAnswer } from "@/components/site/FaqAnswer";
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

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-brand ${className}`}
    >
      <span aria-hidden className="h-px w-8 shrink-0 bg-current" />
      <span>{children}</span>
    </p>
  );
}

function RevealHeading({ children, className }: { children: ReactNode; className: string }) {
  return (
    <Reveal>
      <h2 className={className}>{children}</h2>
    </Reveal>
  );
}

const h2 = "text-4xl leading-[1.08] font-medium text-balance sm:text-5xl";
const pill =
  "inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-center text-base font-semibold transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";
const cta = `${pill} bg-brand text-brand-foreground shadow-card hover:bg-primary`;
const ctaLight = `${pill} bg-card text-foreground shadow-card hover:bg-accent`;
const factorIcons = [Activity, FlaskConical, HeartPulse];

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
  const servicePhotos = [
    { photo: back, alt: ui.galleryAlts[0] ?? "", position: "" },
    { photo: assessment, alt: ui.assessAlt, position: "" },
    { photo: shoulders, alt: ui.galleryAlts[3] ?? "", position: "" },
    { photo: smiling, alt: ui.galleryAlts[2] ?? "", position: "object-[72%_center]" },
  ];
  return (
    <div id="top" className="min-h-screen">
      {/* Top line */}
      <div className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-8 gap-y-1 px-5 lg:px-8 py-2 text-xs font-medium sm:justify-between">
          <a
            href={clinic.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 hover:underline sm:inline-flex"
          >
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            {c.address}
          </a>
          <a href={clinic.phoneHref} className="inline-flex items-center gap-2 hover:underline">
            <Phone className="size-3.5 shrink-0" aria-hidden />
            {clinic.phone}
          </a>
        </div>
      </div>
      <Header c={c} />

      <main>
        {/* Hero: the photo stays completely still */}
        <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
          <img
            src={heroPhoto.url}
            alt={ui.heroAlt}
            width={1600}
            height={1067}
            fetchPriority="high"
            className="h-72 w-full object-cover object-[78%_28%] sm:h-96 lg:absolute lg:inset-0 lg:-z-10 lg:h-full lg:object-[100%_30%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 hidden bg-linear-to-r from-ink from-20% via-ink/80 via-45% to-transparent to-75% lg:block"
          />
          <div className="mx-auto flex max-w-7xl flex-col justify-center px-5 lg:px-8 py-12 lg:min-h-[46rem] lg:py-20">
            <div className="hero-enter max-w-2xl min-w-0">
              <p className="mb-6 inline-flex max-w-full rounded-full border border-ink-foreground/30 bg-ink-foreground/10 px-4 py-2 text-[0.68rem] leading-snug font-semibold uppercase tracking-[0.18em] text-ink-foreground backdrop-blur-sm">
                {ui.tagline}
              </p>
              <h1 className="text-5xl leading-[1.04] font-medium sm:text-6xl">
                {ui.heroTitle}
                <span className="mt-1 block font-normal text-ink-muted italic">
                  {ui.heroSubA}
                  {ui.heroSubEm}
                  {ui.heroSubB}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-ink-foreground/85">{ui.heroText}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="#contact" className={ctaLight}>
                  {ui.bookCta}
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </a>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
                >
                  <Phone className="size-4" aria-hidden />
                  {clinic.phone}
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-foreground/85">
                {conditions.map((item) => (
                  <li key={item.title} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 shrink-0 text-ink-muted" aria-hidden />
                    {item.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-enter mt-10 grid max-w-2xl gap-[10px] sm:grid-cols-2">
              <dl className="grid grid-cols-2 divide-x divide-border rounded-2xl bg-card px-2 py-4 text-card-foreground shadow-card">
                {stats.slice(0, 2).map((s) => (
                  <div key={s.label} className="flex flex-col-reverse px-4">
                    <dt className="text-xs leading-snug text-muted-foreground">{s.label}</dt>
                    <dd className="font-display text-2xl font-semibold tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex items-center gap-3 rounded-2xl bg-card px-5 py-4 text-card-foreground shadow-card">
                <ShieldCheck className="size-8 shrink-0 text-brand" aria-hidden />
                <p className="min-w-0 text-xs leading-snug text-muted-foreground">
                  <span className="block font-display text-base font-semibold text-foreground">
                    {ui.trusted}
                  </span>
                  {credentials.map((item) => item.code).join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Insurance strip */}
        <section aria-label={ui.insTitle} className="border-b border-border bg-surface">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-9 gap-y-3 px-5 lg:px-8 py-6">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {ui.insTitle}
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-9 gap-y-2">
              {insurers.map((name) => (
                <li key={name} className="font-display text-xl font-semibold tracking-tight text-primary">
                  {name}
                </li>
              ))}
              <li className="text-sm text-muted-foreground">{ui.manyMore}</li>
            </ul>
          </div>
        </section>

        {/* Conditions */}
        <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Eyebrow>{ui.condEyebrow}</Eyebrow>
            <RevealHeading className={h2}>{ui.condTitle}</RevealHeading>
          </div>
          <ul className="mt-12 box-grid grid sm:grid-cols-2 lg:grid-cols-4">
            {conditions.map((item, i) => (
              <li key={item.title} className="flex">
                <Reveal delay={i * 90} className="flex w-full">
                  <div className="w-full rounded-3xl border border-border bg-card p-7 shadow-card transition-colors hover:border-brand">
                    <span className="grid size-11 place-items-center rounded-full bg-accent font-display text-base font-semibold text-primary">
                      0{i + 1}
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* Stats */}
        <section
          aria-label={ui.statsLabel}
          className="relative overflow-hidden bg-ink text-ink-foreground"
        >
          <ParallaxLayer
            className="-top-32 right-[-8rem] size-[30rem]"
            paint="bg-primary opacity-60 blur-3xl"
            strength={140}
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:px-8 py-16 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-24">
            <div>
              <RevealHeading className={h2}>{ui.statsLabel}</RevealHeading>
              <p className="mt-5 max-w-md text-lg text-ink-muted">{ui.stepsText}</p>
              <a href="#contact" className={`${ctaLight} mt-8`}>
                {ui.bookCta}
                <ArrowRight className="size-4 shrink-0" aria-hidden />
              </a>
            </div>
            <dl className="box-grid grid grid-cols-2">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse gap-2 rounded-3xl border border-ink-foreground/20 bg-ink-foreground/5 p-6 backdrop-blur-md sm:p-8"
                >
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="font-display text-3xl font-medium tabular-nums sm:text-4xl">
                    <CountUp value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-surface">
          <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <Eyebrow>{ui.svcEyebrow}</Eyebrow>
              <RevealHeading className={h2}>{ui.svcTitle}</RevealHeading>
              <p className="mt-5 text-lg text-muted-foreground">{ui.svcIntro}</p>
            </div>
            <ul className="mx-auto mt-10 grid max-w-5xl divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {factors.map((f, i) => {
                const Icon = factorIcons[i] ?? Activity;
                return (
                  <li key={f.title} className="flex gap-4 px-2 py-6 md:px-7">
                    <Icon className="mt-0.5 size-6 shrink-0 text-brand" aria-hidden />
                    <span>
                      <strong className="block font-display text-lg font-semibold">{f.title}</strong>
                      <span className="text-sm text-muted-foreground">{f.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <h3 className="mt-16 text-center text-2xl font-semibold sm:text-3xl">{ui.svcHeading}</h3>
            <div className="mt-8 box-grid grid sm:grid-cols-2 xl:grid-cols-4">
              {services.map((s, i) => {
                const media = servicePhotos[i];
                return (
                  <Reveal key={s.title} delay={(i % 4) * 100} className="flex">
                    <Tilt className="flex w-full" max={3}>
                      <article className="flex w-full flex-col rounded-3xl border border-border bg-card p-3.5 shadow-card transition-colors duration-300 hover:border-brand">
                        {media ? (
                          <ParallaxImage
                            src={media.photo.url}
                            alt={media.alt}
                            width={1600}
                            height={1067}
                            strength={18}
                            className="aspect-[4/3] w-full rounded-2xl"
                            imgClassName={media.position}
                          />
                        ) : null}
                        <div className="flex grow flex-col px-3 pt-6 pb-4">
                          <h4 className="font-display text-2xl font-semibold">{s.title}</h4>
                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                          <ul className="mt-auto grid gap-2.5 text-sm before:mt-6 before:mb-2.5 before:block before:border-t before:border-border">
                            {s.benefits.map((b) => (
                              <li key={b} className="flex items-start gap-2.5">
                                <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    </Tilt>
                  </Reveal>
                );
              })}
            </div>
            <div className="mt-10 flex justify-center">
              <a href="#contact" className={cta}>
                {ui.bookCta}
                <ArrowRight className="size-4 shrink-0" aria-hidden />
              </a>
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
          <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 lg:px-8 pb-12">
            <Reveal>
              <p className="font-display text-4xl font-medium text-balance sm:text-6xl">
                {ui.heroSubA}
                <em className="text-ink-muted">{ui.heroSubEm}</em>
                {ui.heroSubB}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Eyebrow>{ui.stepsEyebrow}</Eyebrow>
            <RevealHeading className={h2}>{ui.stepsTitle}</RevealHeading>
            <p className="mt-5 text-lg text-muted-foreground">{ui.stepsText}</p>
          </div>
          <ol className="mt-12 box-grid grid md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex">
                <Reveal delay={i * 140} className="flex w-full">
                  <div className="relative w-full overflow-hidden rounded-3xl bg-surface p-8">
                    <span
                      aria-hidden
                      className="absolute -top-5 right-4 font-display text-[8rem] leading-none font-semibold text-primary/10"
                    >
                      {i + 1}
                    </span>
                    <span className="grid size-11 place-items-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <h3 className="mt-8 text-2xl font-semibold">{s.title}</h3>
                    <p className="mt-2 text-muted-foreground">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col items-center gap-5 text-center">
            <p className="font-display text-2xl">{ui.ready}</p>
            <a href="#contact" className={cta}>
              {ui.bookTreatment}
              <ArrowRight className="size-4 shrink-0" aria-hidden />
            </a>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="overflow-hidden border-y border-border bg-surface">
          <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <Eyebrow>{ui.reviewLabel}</Eyebrow>
              <RevealHeading className={h2}>{ui.testTitle}</RevealHeading>
              <p className="mt-5 text-lg text-muted-foreground">{ui.testText}</p>
            </div>
            <Testimonials c={c} />
          </div>
        </section>

        {/* About */}
        <section id="about" className="relative overflow-hidden bg-ink text-ink-foreground">
          <ParallaxLayer
            className="bottom-[-10rem] left-[-10rem] size-[32rem]"
            paint="bg-primary opacity-50 blur-3xl"
            strength={150}
          />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16">
              <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none lg:self-start">
                <Tilt>
                  <figure className="relative w-full overflow-hidden rounded-[2rem] shadow-soft">
                    <ParallaxImage
                      src={portrait.url}
                      alt={ui.portraitAlt}
                      width={1600}
                      height={1600}
                      strength={16}
                      className="aspect-[4/5] w-full"
                      imgClassName="object-top"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/70 to-transparent px-6 pt-20 pb-6">
                      <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                        {ui.doctorRole}
                      </span>
                      <span className="mt-1 block font-display text-2xl font-semibold">
                        {ui.doctorName}
                      </span>
                    </figcaption>
                  </figure>
                </Tilt>
              </div>
              <div className="min-w-0">
                <Eyebrow className="text-ink-muted">{ui.aboutEyebrow}</Eyebrow>
                <RevealHeading className={h2}>{ui.aboutTitle}</RevealHeading>
                <div className="mt-7 grid gap-4 text-lg text-ink-foreground/85">
                  {bio.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <blockquote className="mt-8 border-l-2 border-ink-muted pl-5 font-display text-2xl text-ink-muted italic">
                  {ui.quote}
                </blockquote>

                <h3 className="mt-12 text-xl font-semibold">{ui.trusted}</h3>
                <ul className="mt-4 border-t border-ink-foreground/15">
                  {credentials.map((item) => (
                    <li
                      key={item.code}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-ink-foreground/15 py-4"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <ShieldCheck className="size-5 shrink-0 text-ink-muted" aria-hidden />
                        <span className="min-w-0">{item.name}</span>
                      </span>
                      <span className="shrink-0 rounded-full border border-ink-foreground/30 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                        {item.code}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Reveal className="mt-16 rounded-3xl border border-ink-foreground/15 bg-ink-foreground/5 p-7 text-center backdrop-blur-md sm:p-10">
              <h3 className="text-2xl font-semibold text-balance">{ui.firstVisitTitle}</h3>
              <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {firstVisit.map((item, i) => (
                  <li key={item} className="flex flex-col items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-full bg-card font-display text-xl font-semibold text-primary">
                      {i + 1}
                    </span>
                    <span className="max-w-xs text-balance text-ink-foreground/90">{item}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Eyebrow>{ui.priceEyebrow}</Eyebrow>
            <RevealHeading className={h2}>{ui.priceTitle}</RevealHeading>
          </div>

          <h3 className="mt-12 text-2xl font-semibold">{ui.initialTitle}</h3>
          <div className="mt-5 box-grid grid">
            {initialVisits.map((v) => (
              <Reveal key={v.title}>
                <Tilt max={1.5}>
                  <article className="grid w-full overflow-hidden rounded-3xl bg-primary text-primary-foreground shadow-soft lg:grid-cols-2">
                    <div className="flex flex-col p-7 sm:p-10">
                      {v.recommended ? (
                        <span className="self-start rounded-full bg-accent px-3.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-accent-foreground">
                          {ui.recommended}
                        </span>
                      ) : null}
                      <h4 className="mt-5 font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
                        {v.title}
                      </h4>
                      <p className="mt-3 inline-flex items-center gap-2 text-sm opacity-85">
                        <Clock className="size-4" aria-hidden />
                        {v.duration}
                      </p>
                      <p className="mt-8 font-display text-6xl font-medium sm:text-7xl">{v.price}</p>
                      <a href="#contact" className={`${ctaLight} mt-8 self-start`}>
                        {ui.bookCta}
                        <ArrowRight className="size-4 shrink-0" aria-hidden />
                      </a>
                    </div>
                    <div className="bg-ink p-7 text-ink-foreground sm:p-10">
                      <ul className="grid h-full content-center">
                        {v.items.map((item) => (
                          <li
                            key={item.label}
                            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-ink-foreground/15 py-5 last:border-b-0"
                          >
                            <span className="grid size-7 place-items-center rounded-full bg-accent text-primary">
                              <Check className="size-4" aria-hidden />
                            </span>
                            <span className="min-w-0 text-lg">{item.label}</span>
                            <span className="font-display text-2xl font-semibold">{item.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Tilt>
              </Reveal>
            ))}
          </div>

          <h3 className="mt-14 text-2xl font-semibold">{ui.followTitle}</h3>
          <ul className="mt-5 box-grid grid md:grid-cols-3">
            {followUps.map((f, i) => (
              <li key={f.label} className="flex">
                <Reveal delay={i * 100} className="flex w-full">
                  <div className="w-full rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
                    <p className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand">
                      <Clock className="size-3.5" aria-hidden />
                      {f.duration}
                    </p>
                    <h4 className="mt-3 font-display text-2xl font-semibold">{f.label}</h4>
                    <p className="mt-6 font-display text-5xl font-medium text-primary">{f.price}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">{ui.extraCharges}</p>

          <div className="mt-8 box-grid grid md:grid-cols-2">
            <article className="rounded-3xl bg-surface p-7 sm:p-8">
              <h3 className="text-2xl font-semibold">{ui.insTitle}</h3>
              <p className="mt-3 text-muted-foreground">{ui.insText}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {[...insurers, ui.manyMore].map((name) => (
                  <li
                    key={name}
                    className="rounded-full border border-input bg-card px-3.5 py-1.5 text-sm"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-3xl bg-surface p-7 sm:p-8">
              <h3 className="text-2xl font-semibold">{ui.formsTitle}</h3>
              <p className="mt-3 text-muted-foreground">{ui.formsText}</p>
              <a
                href={`mailto:${clinic.email}?subject=${encodeURIComponent(ui.formsSubject)}`}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4"
              >
                <Mail className="size-4" aria-hidden />
                {ui.formsLink}
              </a>
            </article>
          </div>
        </section>

        {/* Visit the clinic */}
        <section id="visit" className="border-t border-border bg-surface">
          <div className="mx-auto grid max-w-7xl items-stretch gap-[10px] px-5 lg:px-8 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:py-28">
            <div className="flex flex-col justify-center rounded-3xl bg-card p-7 shadow-card sm:p-10">
              <RevealHeading className={h2}>{ui.visitTitle}</RevealHeading>
              <p className="mt-5 text-lg text-muted-foreground">{ui.visitText}</p>
              <p className="mt-6 flex items-start gap-3 font-semibold">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                {c.address}
              </p>
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-primary underline underline-offset-4"
              >
                {ui.mapLink}
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
            <iframe
              title={ui.mapTitle}
              src="https://www.google.com/maps?q=2228+St-Antoine+Ouest+Montreal+QC+H3J+1A7&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full rounded-3xl border border-border shadow-card sm:h-96 lg:h-full lg:min-h-[28rem]"
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative overflow-hidden bg-primary text-primary-foreground">
          <ParallaxLayer
            className="bottom-[-12rem] left-[-8rem] size-[30rem]"
            paint="bg-brand opacity-70 blur-3xl"
            strength={140}
          />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:px-8 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
            <div className="min-w-0">
              <Eyebrow className="text-primary-foreground/80">{ui.contactEyebrow}</Eyebrow>
              <RevealHeading className={h2}>{ui.contactTitle}</RevealHeading>
              <p className="mt-5 text-lg opacity-85">{ui.contactText}</p>
              <ul className="mt-10 grid gap-[10px] text-lg">
                <li>
                  <a
                    href={clinic.phoneHref}
                    className="flex items-center gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/5 px-5 py-4 transition-colors hover:bg-primary-foreground/10"
                  >
                    <Phone className="size-5 shrink-0" aria-hidden />
                    {clinic.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${clinic.email}`}
                    className="flex items-center gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/5 px-5 py-4 break-all transition-colors hover:bg-primary-foreground/10"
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
                    className="flex items-start gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/5 px-5 py-4 transition-colors hover:bg-primary-foreground/10"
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
        <section id="faq" className="mx-auto max-w-4xl px-5 py-20 lg:py-28">
          <div className="flex flex-col items-center text-center">
            <RevealHeading className={h2}>{ui.faqTitle}</RevealHeading>
            <p className="mt-5 text-lg text-muted-foreground">{ui.faqText}</p>
          </div>
          <Accordion type="single" collapsible className="mt-12 grid w-full gap-[10px]">
            {faqs.map((f) => (
              <AccordionItem
                key={f.q}
                value={f.q}
                className="rounded-2xl border border-border bg-card px-5 shadow-card last:border-b sm:px-7"
              >
                <AccordionTrigger className="py-5 text-left font-display text-xl font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  <FaqAnswer faq={f} referencesLabel={ui.references} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-20 text-center">
          <h2 className="text-4xl font-medium text-balance sm:text-5xl">{ui.footerTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-muted">{ui.footerText}</p>
          <a href="#contact" className={`${ctaLight} mt-8`}>
            {ui.bookCta}
            <ArrowRight className="size-4 shrink-0" aria-hidden />
          </a>
        </div>
        <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-3 border-t border-ink-foreground/15 px-5 lg:px-8 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg font-semibold">{clinic.name}</p>
          <p className="text-ink-muted">
            © 2026 {clinic.name}. {ui.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}
