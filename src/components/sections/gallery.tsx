import { CoverPhoto } from "@/components/ui/cover-photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { gallery } from "@/content/site";

const layout = [
  { tile: "col-span-2 md:col-span-6", sizes: "(min-width: 768px) 50vw, 100vw" },
  { tile: "md:col-span-6", sizes: "(min-width: 768px) 50vw, 50vw" },
  { tile: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 50vw" },
  { tile: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 50vw" },
  { tile: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 50vw" },
];

export const Gallery = () => (
  <Section id="gallery">
    <SectionHeading sectionId="gallery" title={gallery.title} intro={gallery.intro} />
    <ul className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 md:grid-cols-12 md:gap-5">
      {gallery.photos.map((photo, index) => {
        const { tile, sizes } = layout[index % layout.length];
        return (
          <li key={photo.alt} className={`reveal ${tile}`}>
            <CoverPhoto photo={photo} sizes={sizes} className="aspect-3/4" />
          </li>
        );
      })}
    </ul>
  </Section>
);
