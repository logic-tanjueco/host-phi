import { FacebookIcon, quoteChannelIcons } from "@/components/ui/contact-icons";
import { Wordmark } from "@/components/ui/wordmark";
import { navigation, site } from "@/content/site";
import { externalLinkProps, isWebLink, quoteChannels } from "@/lib/contact";

const iconLinkClassName =
  "inline-flex size-11 items-center justify-center text-ivory transition-colors hover:text-champagne";

const socialLabel = (label: "Facebook" | "Messenger" | "Viber" | "Phone") =>
  label === "Phone" ? `Call ${site.name}` : `${site.name} on ${label}`;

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
    <div className="reveal shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <Wordmark />
        <p className="mt-3 text-linen">
          Event host and organizer in {site.city}
        </p>
        <ul className="mt-4 flex items-center">
          <li>
            <a
              href={site.facebook}
              {...externalLinkProps(site.facebook)}
              aria-label={socialLabel("Facebook")}
              className={iconLinkClassName}
            >
              <FacebookIcon />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          {quoteChannels.map(({ label, href }) => {
            const Icon = quoteChannelIcons[label];
            return (
              <li key={label}>
                <a
                  href={href}
                  {...externalLinkProps(href)}
                  aria-label={socialLabel(label)}
                  className={iconLinkClassName}
                >
                  <Icon />
                  {isWebLink(href) ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="lg:justify-self-end">
        <FooterLinks label="Footer" links={navigation} />
      </div>
      <p className="border-t border-champagne/30 pt-6 text-linen lg:col-span-2">© {site.name}</p>
    </div>
  </footer>
);
