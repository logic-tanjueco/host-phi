import { Wordmark } from "@/components/ui/wordmark";
import { navigation, site } from "@/content/site";
import { externalLinkProps, linkedChannels } from "@/lib/contact";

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
      </div>
      <div className="lg:justify-self-end">
        <FooterLinks label="Footer" links={navigation} />
        <FooterLinks label="Contact" links={linkedChannels} />
      </div>
      <p className="border-t border-champagne/30 pt-6 text-linen lg:col-span-2">© {site.name}</p>
    </div>
  </footer>
);
