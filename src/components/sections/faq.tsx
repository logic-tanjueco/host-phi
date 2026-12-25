import { DraftBadge } from "@/components/ui/draft-badge";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { faq } from "@/content/site";

export const Faq = () => (
  <Section id="faq">
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <SectionHeading sectionId="faq" title={faq.title} />
      </div>
      <div className="border-t border-line lg:col-span-8">
        {faq.items.map(({ question, answer, isDraft }) => (
          <details key={question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-2xl leading-snug font-medium transition-colors hover:text-bronze sm:py-6 sm:text-[1.75rem]">
              {question}
              <span
                aria-hidden="true"
                className="relative size-4 shrink-0 before:absolute before:top-1/2 before:h-px before:w-full before:bg-bronze after:absolute after:left-1/2 after:h-full after:w-px after:bg-bronze group-open:after:hidden"
              />
            </summary>
            <div className="max-w-2xl space-y-4 pr-10 pb-7 text-[1.0625rem] leading-7 text-body">
              <p>{answer}</p>
              <DraftBadge isDraft={isDraft} label="Draft answer, for Phi to confirm" />
            </div>
          </details>
        ))}
      </div>
    </div>
  </Section>
);
