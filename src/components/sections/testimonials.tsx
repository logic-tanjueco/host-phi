import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/content/site";

export const Testimonials = () =>
  testimonials.items.length > 0 ? (
    <Section id="testimonials" className="bg-sand">
      <SectionHeading sectionId="testimonials" title={testimonials.title} />
      <ul className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
        {testimonials.items.map(({ quote, name, event }) => (
          <li key={`${name}-${event}`} className="reveal border-t border-line pt-8">
            <figure>
              <blockquote className="font-serif text-3xl leading-snug text-pretty">
                “{quote}”
              </blockquote>
              <figcaption className="mt-6 text-taupe">
                {name}, {event}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  ) : null;
