import { useState, type FormEvent } from "react";
import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { clinic, type Content } from "@/lib/clinic";

// Demo only: nothing receives this form yet, so it never claims to have sent anything.
export function BookingForm({ c }: { c: Content }) {
  const f = c.form;
  const [tried, setTried] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTried(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="min-w-0 rounded-3xl bg-card p-6 text-card-foreground shadow-soft sm:p-8"
    >
      <p className="mb-6 flex items-start gap-2 rounded-xl bg-secondary px-4 py-3 text-sm text-secondary-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        <span>
          <strong>{f.demoStrong}</strong> {f.demoText}
        </span>
      </p>

      <div className="grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="name">{f.name}</Label>
          <Input id="name" name="name" autoComplete="name" required maxLength={100} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="email">{f.email}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={255}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">{f.phone}</Label>
            <Input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="info">{f.info}</Label>
          <Textarea id="info" name="info" rows={4} maxLength={1000} />
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-6 h-auto min-h-12 w-full whitespace-normal bg-brand text-base text-brand-foreground hover:bg-brand/90"
      >
        {f.submit}
      </Button>

      {tried ? (
        <p role="status" className="mt-4 rounded-xl border border-brand/40 px-4 py-3 text-sm">
          {f.notSent}{" "}
          <a className="font-semibold underline" href={clinic.phoneHref}>
            {clinic.phone}
          </a>{" "}
          {f.orEmail}{" "}
          <a className="font-semibold underline" href={`mailto:${clinic.email}`}>
            {clinic.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
