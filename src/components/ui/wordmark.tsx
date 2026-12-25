import { site } from "@/content/site";

export const Wordmark = () => (
  <a
    href="#top"
    className="inline-flex min-h-11 items-center font-serif text-3xl font-medium tracking-tight"
  >
    {site.name}
  </a>
);
