import { contact, type ContactChannel } from "@/content/site";

type LinkedChannel = ContactChannel & { href: string };

const hasLink = (channel: ContactChannel): channel is LinkedChannel => channel.href !== null;

export const linkedChannels = contact.channels.filter(hasLink);

const quoteLabels: ContactChannel["label"][] = ["Messenger", "Viber", "Phone"];

export const quoteChannels = linkedChannels.filter(({ label }) => quoteLabels.includes(label));

export const isWebLink = (href: string) => href.startsWith("https://");

export const externalLinkProps = (href: string) =>
  isWebLink(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
