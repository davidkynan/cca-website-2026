import type { Content } from "@/lib/clinic";

type Faq = Content["faqs"][number];

export function FaqAnswer({ faq, referencesLabel }: { faq: Faq; referencesLabel: string }) {
  return (
    <div className="grid gap-4">
      {faq.a.split("\n\n").map((block, index) => {
        if (block.startsWith("## ")) {
          return <h4 key={index} className="mt-2 font-display text-lg font-semibold text-foreground">{block.slice(3)}</h4>;
        }
        if (block.startsWith("• ")) {
          return (
            <ul key={index} className="list-disc space-y-3 pl-5">
              {block.split(/\n(?=• )/).map((item) => <li key={item} className="whitespace-pre-line">{item.slice(2)}</li>)}
            </ul>
          );
        }
        return <p key={index} className="whitespace-pre-line">{block}</p>;
      })}
      {faq.references?.length ? (
        <details className="border-t border-border pt-4">
          <summary className="cursor-pointer font-semibold underline underline-offset-4">{referencesLabel}</summary>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            {faq.references.map((reference) => (
              <li key={reference} className="break-words">
                {reference.split(/(https:\/\/[^\s]+)/).map((part, index) => part.startsWith("https://") ? (
                  <a key={index} href={part} target="_blank" rel="noreferrer" className="text-brand underline underline-offset-4">{part}</a>
                ) : <span key={index}>{part}</span>)}
              </li>
            ))}
          </ol>
        </details>
      ) : null}
    </div>
  );
}