import { CoverPhoto } from "@/components/ui/cover-photo";
import { DraftBadge } from "@/components/ui/draft-badge";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/content/site";

export const About = () => (
  <Section id="about">
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="reveal lg:col-span-5">
        <CoverPhoto
          photo={about.portrait}
          sizes="(min-width: 480px) 28rem, 100vw"
          className="aspect-4/5 w-full max-w-md"
        />
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <SectionHeading sectionId="about" title={about.title} />
        <div className="reveal mt-8 max-w-xl space-y-5 text-[1.0625rem] leading-7 text-body">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <DraftBadge isDraft={about.isDraft} label="Draft text, for Phi to confirm" />
        </div>
      </div>
    </div>
  </Section>
);
