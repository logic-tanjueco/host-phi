import { Wordmark } from "@/components/ui/wordmark";
import { navigation, site } from "@/content/site";
import { externalLinkProps, linkedChannels } from "@/lib/contact";

const FacebookIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current">
    <path d="M14.5 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V3h-2.2C12.6 3 11 4.6 11 6.8v1.7H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7z" />
  </svg>
);

const FooterLinks = ({
  label,
  links,
}: {
  label: string;
  links: { label: string; href: string }[];
}) => (
  <nav aria-label={label}>
    <ul className="flex flex-wrap gap-x-7">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...externalLinkProps(link.href)}
            className="inline-flex min-h-11 items-center text-linen transition-colors hover:text-champagne"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

export const Footer = () => (
  <footer className="on-dark bg-espresso py-16 text-ivory">
    <div className="shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <Wordmark />
        <p className="mt-3 text-linen">
          Event host and organizer in {site.city}, {site.country}
        </p>
        <a
          href={site.facebook}
          {...externalLinkProps(site.facebook)}
          aria-label="Host Phi on Facebook"
          className="mt-4 inline-flex size-11 items-center justify-center text-ivory transition-colors hover:text-champagne"
        >
          <FacebookIcon />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      <div className="lg:justify-self-end">
        <FooterLinks label="Footer" links={navigation} />
        <FooterLinks label="Contact" links={linkedChannels} />
      </div>
      <p className="border-t border-champagne/30 pt-6 text-linen lg:col-span-2">© {site.name}</p>
    </div>
  </footer>
);
