import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import type { Content } from "@/lib/clinic";

export function Testimonials({ c }: { c: Content }) {
  const [index, setIndex] = useState(0);
  const review = c.testimonials[index];
  if (!review) return null;
  const control = "grid size-12 place-items-center rounded-full border border-ink-foreground/30 transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4";
  return (
    <div className="mt-12" role="region" aria-roledescription="carousel" aria-label={c.ui.reviewLabel}>
      <div aria-live="polite" aria-atomic="true">
        <figure key={review.name} className="review-enter mx-auto max-w-4xl rounded-3xl border border-ink-foreground/20 bg-ink/50 p-7 sm:p-12">
          <div className="mb-6 flex gap-1 text-ink-muted" role="img" aria-label={c.ui.starLabel}>
            {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-6 fill-current" aria-hidden />)}
          </div>
          <h3 className="text-2xl font-semibold">{review.title}</h3>
          <blockquote className="mt-4 text-xl leading-relaxed text-ink-foreground sm:text-2xl">“{review.quote}”</blockquote>
          <figcaption className="mt-8 font-semibold">{review.name}<span className="mt-1 block text-sm font-normal text-ink-muted">{review.role}</span></figcaption>
        </figure>
      </div>
      <div className="mt-6 flex items-center justify-center gap-6">
        <button type="button" className={control} aria-label={c.ui.previousReview} onClick={() => setIndex((index + c.testimonials.length - 1) % c.testimonials.length)}><ChevronLeft aria-hidden /></button>
        <span className="tabular-nums">{index + 1} / {c.testimonials.length}</span>
        <button type="button" className={control} aria-label={c.ui.nextReview} onClick={() => setIndex((index + 1) % c.testimonials.length)}><ChevronRight aria-hidden /></button>
      </div>
    </div>
  );
}