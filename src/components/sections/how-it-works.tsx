import { CoverPhoto } from "@/components/ui/cover-photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { howItWorks } from "@/content/site";

export const HowItWorks = () => (
  <Section id="how-it-works" className="on-dark bg-espresso text-ivory">
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <SectionHeading sectionId="how-it-works" title={howItWorks.title} />
        <ol className="mt-12 border-t border-champagne/40">
          {howItWorks.steps.map(({ title, description }, index) => (
            <li
              key={title}
              className="reveal grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-champagne/40 py-8 sm:grid-cols-[4rem_minmax(0,1fr)]"
            >
              <span aria-hidden="true" className="font-serif text-4xl leading-none text-champagne">
                {index + 1}
              </span>
              <div>
                <h3 className="font-serif text-3xl leading-tight font-medium">{title}</h3>
                <p className="mt-2 max-w-md text-lg leading-relaxed text-linen">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <CoverPhoto
        photo={howItWorks.photo}
        sizes="(min-width: 1024px) 56rem, 100vw"
        className="reveal aspect-3/2 lg:col-span-5 lg:aspect-auto lg:min-h-full"
        imageClassName="object-[45%_50%]"
      />
    </div>
  </Section>
);
