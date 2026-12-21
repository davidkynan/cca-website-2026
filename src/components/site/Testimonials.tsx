import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useRef } from "react";

import { prefersReducedMotion } from "@/components/site/motion";
import type { Content } from "@/lib/clinic";

const control =
  "grid size-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-card transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

/** Patient reviews as a rail of cards: three on a desktop, one on a phone. */
export function Testimonials({ c }: { c: Content }) {
  const rail = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 10 : el.clientWidth;
    const end = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + direction * step;
    if (direction === 1 && el.scrollLeft >= end - 4) left = 0;
    if (direction === -1 && el.scrollLeft <= 4) left = end;
    el.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  return (
    <div className="mt-10" role="region" aria-roledescription="carousel" aria-label={c.ui.reviewLabel}>
      <div className="mb-4 flex items-center justify-end gap-2">
        <button type="button" className={control} aria-label={c.ui.previousReview} onClick={() => move(-1)}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" className={control} aria-label={c.ui.nextReview} onClick={() => move(1)}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
      <ul
        ref={rail}
        tabIndex={0}
        aria-label={c.ui.reviewLabel}
        className="card-rail -mx-5 flex snap-x snap-mandatory gap-[10px] overflow-x-auto scroll-px-5 px-5 pb-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {c.testimonials.map((review) => (
          <li
            key={review.name}
            className="flex shrink-0 basis-[88%] snap-start sm:basis-[calc((100%-10px)/2)] lg:basis-[calc((100%-20px)/3)]"
          >
            <figure className="flex w-full flex-col rounded-3xl border border-border bg-card p-7 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <div className="flex gap-0.5 text-brand" role="img" aria-label={c.ui.starLabel}>
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="size-4 fill-current" aria-hidden />
                  ))}
                </div>
                <Quote className="size-7 text-accent" aria-hidden />
              </div>
              <h3 className="mt-5 text-xl leading-snug font-semibold text-balance">{review.title}</h3>
              <blockquote className="mt-3 grow font-display text-[1.05rem] leading-relaxed text-muted-foreground italic">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-5 text-sm font-semibold">
                {review.name}
                {review.role ? (
                  <span className="mt-0.5 block font-normal text-muted-foreground">{review.role}</span>
                ) : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
