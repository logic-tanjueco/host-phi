import { sectionHeadingId } from "./section";

type SectionHeadingProps = {
  sectionId: string;
  title: string;
  intro?: string;
};

export const SectionHeading = ({ sectionId, title, intro }: SectionHeadingProps) => (
  <div className="reveal max-w-2xl">
    <h2
      id={sectionHeadingId(sectionId)}
      className="display-title text-[clamp(2.75rem,6vw,4.75rem)]"
    >
      {title}
    </h2>
    {intro ? (
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-taupe">{intro}</p>
    ) : null}
  </div>
);
