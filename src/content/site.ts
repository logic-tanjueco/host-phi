import type { StaticImageData } from "next/image";
import birthdays from "../../public/images/birthdays.jpg";
import corporate from "../../public/images/corporate.jpg";
import debuts from "../../public/images/debuts.jpg";
import family from "../../public/images/family.jpg";
import gallery1 from "../../public/images/gallery-1.jpg";
import gallery2 from "../../public/images/gallery-2.jpg";
import gallery3 from "../../public/images/gallery-3.jpg";
import gallery4 from "../../public/images/gallery-4.jpg";
import gallery5 from "../../public/images/gallery-5.jpg";
import heroPhoto from "../../public/images/hero.jpg";
import microphone from "../../public/images/microphone.jpg";
import organizing from "../../public/images/organizing.jpg";
import weddings from "../../public/images/weddings.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
};

/** `isDraft` shows a visible badge on the site. Remove it once Phi confirms the item. */
type Draftable = {
  isDraft?: boolean;
};

export type Service = {
  name: string;
  description: string;
  photo: Photo;
};

export type Step = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  event: string;
};

export type Faq = Draftable & {
  question: string;
  answer: string;
};

/** A channel with `href: null` is not shown. */
export type ContactChannel = Draftable & {
  label: "Messenger" | "Instagram" | "Viber" | "WhatsApp" | "Phone";
  detail: string;
  href: string | null;
};

type About = Draftable & {
  title: string;
  paragraphs: string[];
  /** Phi's portrait. While this is `null`, a monogram panel is shown. */
  portrait: Photo | null;
};

export const site = {
  name: "Host Phi",
  title: "Host Phi | Event Host and Organizer in Manila",
  description:
    "Host Phi is a professional event host and organizer in Manila for weddings, debuts, birthdays, family milestones and corporate events.",
  city: "Manila",
  country: "Philippines",
  countryCode: "PH",
};

export const quoteLink = { label: "Request a quote", href: "#contact" };

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  title: "Celebrations, beautifully hosted.",
  intro:
    "Phi is a professional event host and organizer in Manila, for weddings, debuts, birthdays and corporate events.",
  photo: {
    src: heroPhoto,
    alt: "Outdoor ceremony aisle lined with blush and ivory flowers and gold chairs",
  } satisfies Photo,
};

export const about: About = {
  title: "Meet Phi",
  paragraphs: [
    "A good host is felt more than noticed. The entrance lands on cue, the toasts find their moment, and nobody at table nine wonders what happens next.",
    "That is the work Phi does. She hosts and organizes events in Manila, and shapes each program around the people in the room, whether the day calls for quiet grace or a full dance floor.",
  ],
  portrait: null,
  isDraft: true,
};

export const services = {
  title: "Occasions Phi hosts",
  intro:
    "Book Phi as your host for the program, or have her organize the event as well.",
  items: [
    {
      name: "Weddings",
      description:
        "From the grand entrance to the last dance, a reception that moves with ease and leaves room for the moments you will remember.",
      photo: { src: weddings, alt: "Floral arrangement on a draped wedding arch" },
    },
    {
      name: "Debuts",
      description:
        "Eighteen roses, eighteen candles and one celebrant, each given its proper moment.",
      photo: { src: debuts, alt: "Bouquet of cream and peach roses with berries" },
    },
    {
      name: "Birthdays and kids’ parties",
      description:
        "Games, giveaways and cake at the right time, with energy that suits the age of the crowd.",
      photo: { src: birthdays, alt: "Cluster of colorful party balloons" },
    },
    {
      name: "Corporate events and launches",
      description:
        "Clear introductions, a program that keeps to time and a polished voice for your brand.",
      photo: { src: corporate, alt: "Guests seated in a hall facing a presentation" },
    },
    {
      name: "Christenings, anniversaries and reunions",
      description:
        "Warm, unhurried hosting for the gatherings where everyone is family, or about to be.",
      photo: { src: family, alt: "Long table set with bright flowers and glassware" },
    },
    {
      name: "Full organizing and coordination",
      description:
        "Planning, suppliers and the flow of the day in one pair of hands, so you can be a guest at your own event.",
      photo: { src: organizing, alt: "Banquet table with small vases of fresh flowers" },
    },
  ] satisfies Service[],
};

export const gallery = {
  title: "A mood for every milestone",
  intro: "Candlelit or sunlit, intimate or grand. Tell Phi the feeling you have in mind.",
  photos: [
    { src: gallery1, alt: "Reception hall with draped fabric and warm string lights" },
    { src: gallery2, alt: "Bride holding a bouquet of peach and white roses" },
    { src: gallery3, alt: "Garden gazebo set for a ceremony with a petal-lined aisle" },
    { src: gallery4, alt: "Guests raising their glasses under string lights" },
    { src: gallery5, alt: "Couple holding hands in a sunlit garden" },
  ] satisfies Photo[],
};

export const howItWorks = {
  title: "How it works",
  photo: {
    src: microphone,
    alt: "Microphone on a stand in front of a softly lit crowd",
  } satisfies Photo,
  steps: [
    {
      title: "Message Phi",
      description:
        "Send your date, venue and the kind of event you are planning. Phi will reply with a quote for it.",
    },
    {
      title: "Plan the program together",
      description:
        "Go through the flow, the names, the music and the moments that matter to you.",
    },
    {
      title: "Enjoy the event",
      description: "Phi takes the microphone. You take your seat.",
    },
  ] satisfies Step[],
};

/** The section stays hidden while `items` is empty. Add only real, approved client quotes. */
export const testimonials: { title: string; items: Testimonial[] } = {
  title: "Kind words",
  items: [],
};

export const faq: { title: string; items: Faq[] } = {
  title: "Good to know",
  items: [
    {
      question: "Which areas does Phi cover?",
      answer:
        "Phi is based in Manila. If your venue is elsewhere, include it in your message and she will confirm whether she can travel to it.",
      isDraft: true,
    },
    {
      question: "Which languages can the program be in?",
      answer:
        "Tell Phi which language your guests are most comfortable with, and she will confirm how she can host it.",
      isDraft: true,
    },
    {
      question: "How early should we book?",
      answer:
        "As soon as you have a date and a venue. Dates are confirmed one event at a time, so an early message gives you the best chance of getting yours.",
      isDraft: true,
    },
    {
      question: "What is the difference between hosting and full organizing?",
      answer:
        "Hosting covers the program itself: introductions, games, toasts and timing. Full organizing also covers the planning before the event and the coordination on the day.",
      isDraft: true,
    },
    {
      question: "How much does it cost?",
      answer:
        "Every quote depends on the date, venue, length and type of event. Send Phi the details and she will prepare one for you.",
    },
  ],
};

export const contact: {
  title: string;
  intro: string;
  channels: ContactChannel[];
  checklistTitle: string;
  checklist: string[];
} = {
  title: "Tell Phi about your event",
  intro: "Send a message wherever you already chat. A few details are enough to start.",
  channels: [
    {
      label: "Messenger",
      detail: "Send a chat on Facebook",
      href: "https://www.messenger.com/",
      isDraft: true,
    },
    {
      label: "Instagram",
      detail: "Send a direct message",
      href: "https://www.instagram.com/",
      isDraft: true,
    },
    {
      label: "Viber",
      detail: "Chat or call",
      href: "https://www.viber.com/",
      isDraft: true,
    },
    {
      label: "WhatsApp",
      detail: "Chat or call",
      href: "https://www.whatsapp.com/",
      isDraft: true,
    },
    {
      label: "Phone",
      detail: "+63 000 000 0000",
      href: "tel:+630000000000",
      isDraft: true,
    },
  ],
  checklistTitle: "What to include",
  checklist: [
    "Event date and start time",
    "Venue or city",
    "Type of event",
    "Estimated number of guests",
    "Hosting only, or full organizing",
  ],
};
