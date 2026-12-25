import { contact, type ContactChannel } from "@/content/site";

type LinkedChannel = ContactChannel & { href: string };

export type QuoteChannelLabel = Extract<ContactChannel["label"], "Messenger" | "Viber" | "Phone">;

type QuoteChannel = LinkedChannel & { label: QuoteChannelLabel };

const hasLink = (channel: ContactChannel): channel is LinkedChannel => channel.href !== null;

const isQuoteChannel = (channel: LinkedChannel): channel is QuoteChannel =>
  channel.label === "Messenger" || channel.label === "Viber" || channel.label === "Phone";

export const linkedChannels = contact.channels.filter(hasLink);

export const quoteChannels = linkedChannels.filter(isQuoteChannel);

export const isWebLink = (href: string) => href.startsWith("https://");

export const externalLinkProps = (href: string) =>
  isWebLink(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
