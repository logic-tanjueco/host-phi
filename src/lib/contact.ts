import { contact, type ContactChannel } from "@/content/site";

type LinkedChannel = ContactChannel & { href: string };

const hasLink = (channel: ContactChannel): channel is LinkedChannel => channel.href !== null;

export const linkedChannels = contact.channels.filter(hasLink);

export const isWebLink = (href: string) => href.startsWith("https://");

export const externalLinkProps = (href: string) =>
  isWebLink(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
