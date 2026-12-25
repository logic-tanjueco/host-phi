import { DraftBadge } from "@/components/ui/draft-badge";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/content/site";
import { externalLinkProps, isWebLink, linkedChannels } from "@/lib/contact";

export const Contact = () => (
  <Section id="contact" className="bg-sand">
    <SectionHeading sectionId="contact" title={contact.title} intro={contact.intro} />
    <div className="mt-12 grid items-start gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-16">
      <ul className="border-t border-line lg:col-span-7">
        {linkedChannels.map(({ label, detail, href, isDraft }) => (
          <li key={label} className="reveal border-b border-line">
            <a
              href={href}
              {...externalLinkProps(href)}
              className="group flex items-center justify-between gap-5 py-5 transition-colors hover:text-bronze"
            >
              <span>
                <span className="block font-serif text-3xl font-medium sm:text-4xl">{label}</span>
                <span className="mt-1 block text-body">{detail}</span>
              </span>
              <span className="flex items-center gap-5">
                <DraftBadge isDraft={isDraft} label="Sample link" />
                {isWebLink(href) ? <span className="sr-only">(opens in a new tab)</span> : null}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-6 shrink-0 fill-none stroke-current stroke-1 transition-transform group-hover:translate-x-1"
                >
                  <path d="M3 12h17M14 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="reveal bg-ivory p-7 sm:p-10 lg:col-span-5">
        <h3 className="font-serif text-3xl font-medium">{contact.checklistTitle}</h3>
        <ul className="mt-6">
          {contact.checklist.map((item) => (
            <li key={item} className="border-t border-line py-3.5 text-lg">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);
