import { CoverPhoto } from "@/components/ui/cover-photo";
import { QuoteButton } from "@/components/ui/quote-button";
import { hero, site } from "@/content/site";

export const Hero = () => (
  <section
    aria-labelledby="hero-title"
    className="relative -mt-20 min-h-svh overflow-hidden lg:mt-0 lg:grid lg:min-h-[calc(100svh-5.0625rem)] lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:overflow-visible"
  >
    <div className="absolute inset-x-0 -top-[24%] h-[140%] max-[360px]:-top-[30%] max-[360px]:h-[148%] lg:relative lg:inset-auto lg:top-auto lg:order-last lg:h-auto lg:min-h-full">
      <CoverPhoto
        photo={hero.photo}
        sizes="(min-width: 1024px) max(45vw, 75svh), 100vw"
        className="h-full"
        imageClassName="max-lg:!object-[42%_18%]"
        isLeading
      />
    </div>
    <div aria-hidden="true" className="absolute inset-0 bg-espresso/20 lg:hidden" />
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-espresso/75 to-transparent lg:hidden"
    />
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[70%] bg-linear-to-t from-espresso/92 via-espresso/55 to-transparent lg:hidden"
    />
    <div className="relative z-10 flex min-h-svh flex-col justify-end px-[clamp(1.25rem,4vw,3rem)] pt-28 pb-8 text-ivory lg:order-first lg:min-h-0 lg:justify-center lg:py-20 lg:text-espresso lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
      <h1
        id="hero-title"
        className="display-title text-[min(11.5vw,2.85rem)] max-[360px]:text-[2.45rem] sm:text-[clamp(3.5rem,8vw,7.5rem)]"
      >
        {hero.title}
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-ivory lg:mt-7 lg:text-lg lg:text-body">
        {hero.intro}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 lg:mt-9 lg:gap-y-4">
        <span className="lg:hidden">
          <QuoteButton
            tone="light"
            menuPlacement="above"
            menuClassName="w-[min(20rem,calc(100vw-2.5rem))]"
          />
        </span>
        <span className="hidden lg:inline-flex">
          <QuoteButton menuPlacement="above" />
        </span>
        <p className="font-serif text-lg text-champagne italic sm:text-xl lg:text-bronze">
          {site.city}, {site.country}
        </p>
      </div>
    </div>
  </section>
);
