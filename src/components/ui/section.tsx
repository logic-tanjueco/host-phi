import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export const sectionHeadingId = (id: string) => `${id}-title`;

export const Section = ({ id, children, className = "" }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={sectionHeadingId(id)}
    className={`section-space ${className}`}
  >
    <div className="shell">{children}</div>
  </section>
);
