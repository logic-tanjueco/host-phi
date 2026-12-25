import { externalLinkProps, isWebLink, quoteChannels } from "@/lib/contact";

type ContactChannelListProps = {
  onNavigate?: () => void;
};

export const ContactChannelList = ({ onNavigate }: ContactChannelListProps) => (
  <ul>
    {quoteChannels.map(({ label, detail, href }) => (
      <li key={label} className="border-b border-line last:border-b-0">
        <a
          href={href}
          {...externalLinkProps(href)}
          onClick={onNavigate}
          className="flex min-h-12 flex-col justify-center px-4 py-2.5 transition-colors hover:bg-sand"
        >
          <span>{label}</span>
          <span className="text-sm text-body">{detail}</span>
          {isWebLink(href) ? <span className="sr-only">(opens in a new tab)</span> : null}
        </a>
      </li>
    ))}
  </ul>
);
