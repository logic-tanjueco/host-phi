import { CoverPhoto } from "@/components/ui/cover-photo";
import { QuoteButton } from "@/components/ui/quote-button";
import { hero, site } from "@/content/site";

export const Hero = () => (
  <section
    aria-labelledby="hero-title"
    className="grid lg:min-h-[calc(100svh-5.0625rem)] lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]"
  >
    <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3rem)] py-14 lg:py-20 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
      <h1
        id="hero-title"
        className="display-title text-[min(14.5vw,3.5rem)] sm:text-[clamp(3.5rem,8vw,7.5rem)]"
      >
        {hero.title}
      </h1>
      <p className="mt-7 max-w-md text-lg leading-relaxed text-taupe">{hero.intro}</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
        <QuoteButton />
        <p className="font-serif text-xl text-bronze italic">
          {site.city}, {site.country}
        </p>
      </div>
    </div>
    <CoverPhoto
      photo={hero.photo}
      sizes="(min-width: 1024px) max(45vw, 150vh), (min-width: 640px) 100vw, 190vw"
      className="aspect-4/5 sm:aspect-3/2 lg:aspect-auto"
      imageClassName="object-[30%_50%]"
      isLeading
    />
  </section>
);
