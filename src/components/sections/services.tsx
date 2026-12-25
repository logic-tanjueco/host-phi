import { CoverPhoto } from "@/components/ui/cover-photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/site";

export const Services = () => (
  <Section id="services" className="bg-sand">
    <SectionHeading sectionId="services" title={services.title} intro={services.intro} />
    <ul className="mt-12 grid gap-y-12 sm:mt-16 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-10">
      {services.items.map(({ name, description, photo }) => (
        <li
          key={name}
          className="reveal grid grid-cols-[7.5rem_minmax(0,1fr)] items-start gap-5 sm:block lg:nth-[3n+2]:mt-16"
        >
          <CoverPhoto
            photo={photo}
            sizes="(min-width: 1024px) 45rem, (min-width: 640px) 90vw, 14rem"
            className="aspect-4/5"
          />
          <div className="sm:mt-6">
            <h3 className="font-serif text-[1.75rem] leading-tight font-medium text-balance sm:text-3xl">
              {name}
            </h3>
            <p className="mt-2 max-w-sm text-[0.975rem] leading-6 text-body sm:mt-3 sm:text-base sm:leading-7">
              {description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);
