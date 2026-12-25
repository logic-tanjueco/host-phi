import { CoverPhoto } from "@/components/ui/cover-photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { gallery } from "@/content/site";

const layout = [
  { tile: "col-span-2 aspect-3/2 md:col-span-8", sizes: "(min-width: 768px) 66vw, 100vw" },
  { tile: "aspect-3/4 md:col-span-4", sizes: "(min-width: 768px) 33vw, 50vw" },
  { tile: "aspect-3/4 md:col-span-3", sizes: "(min-width: 768px) 25vw, 50vw" },
  { tile: "aspect-3/4 md:col-span-5", sizes: "(min-width: 768px) 57vw, 100vw" },
  { tile: "aspect-3/4 md:col-span-4", sizes: "(min-width: 768px) 57vw, 100vw" },
];

export const Gallery = () => (
  <Section id="gallery">
    <SectionHeading sectionId="gallery" title={gallery.title} intro={gallery.intro} />
    <ul className="mt-14 grid grid-cols-2 gap-3 md:auto-rows-[clamp(20rem,38vw,32rem)] md:grid-cols-12 md:gap-5">
      {gallery.photos.map((photo, index) => {
        const { tile, sizes } = layout[index % layout.length];
        return (
          <li key={photo.src.src} className={`reveal md:aspect-auto ${tile}`}>
            <CoverPhoto photo={photo} sizes={sizes} className="h-full" />
          </li>
        );
      })}
    </ul>
  </Section>
);
