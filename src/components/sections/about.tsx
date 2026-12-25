import { CoverPhoto } from "@/components/ui/cover-photo";
import { DraftBadge } from "@/components/ui/draft-badge";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/content/site";

const portraitClassName = "aspect-4/5 w-full max-w-md";

const Monogram = () => (
  <div aria-hidden="true" className={`bg-espresso p-4 ${portraitClassName}`}>
    <div className="flex h-full items-center justify-center border border-champagne/50">
      <span className="font-serif text-[clamp(7rem,14vw,11rem)] leading-none text-champagne italic">
        Phi
      </span>
    </div>
  </div>
);

export const About = () => (
  <Section id="about">
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="reveal lg:col-span-5">
        {about.portrait ? (
          <CoverPhoto
            photo={about.portrait}
            sizes="(min-width: 480px) 28rem, 100vw"
            className={portraitClassName}
          />
        ) : (
          <Monogram />
        )}
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <SectionHeading sectionId="about" title={about.title} />
        <div className="reveal mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-taupe">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <DraftBadge isDraft={about.isDraft} label="Draft text, for Phi to confirm" />
        </div>
      </div>
    </div>
  </Section>
);
