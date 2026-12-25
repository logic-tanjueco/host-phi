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
import portrait from "../../public/images/portrait.jpg";
import weddings from "../../public/images/weddings.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Keeps the subject in frame when the photo is cropped. */
  position?: string;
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
  portrait: Photo;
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
    alt: "Phi hosting on stage in an emerald gown, microphone in hand",
    position: "36% 40%",
  } satisfies Photo,
};

export const about: About = {
  title: "Meet Phi",
  paragraphs: [
    "A good host is felt more than noticed. The entrance lands on cue, the toasts find their moment, and nobody at table nine wonders what happens next.",
    "That is the work Phi does. She hosts and organizes events in Manila, and shapes each program around the people in the room, whether the day calls for quiet grace or a full dance floor.",
  ],
  portrait: {
    src: portrait,
    alt: "Phi smiling with a microphone and notes in front of a floral stage",
    position: "58% 28%",
  },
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
      photo: {
        src: weddings,
        alt: "Phi holding a microphone in front of a balloon arch at a celebration",
        position: "42% 28%",
      },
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
      photo: {
        src: corporate,
        alt: "Phi standing in front of a balloon frame at a community meetup",
        position: "50% 42%",
      },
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
  title: "From events Phi has hosted",
  intro: "Weddings, celebrations and community gatherings, with Phi on the microphone.",
  photos: [
    {
      src: gallery3,
      alt: "Phi hosting on stage in an emerald gown, microphone in hand",
      position: "36% 42%",
    },
    {
      src: gallery1,
      alt: "Phi smiling with a microphone in front of white flowers and a tufted sofa",
      position: "62% 32%",
    },
    {
      src: gallery2,
      alt: "Phi hosting in front of a peach and gold balloon arch",
      position: "50% 20%",
    },
    {
      src: gallery4,
      alt: "Phi at a community meetup framed by black and orange balloons",
      position: "50% 45%",
    },
    {
      src: gallery5,
      alt: "Phi speaking into a microphone while holding her hosting notes",
      position: "55% 18%",
    },
  ] satisfies Photo[],
};

export const howItWorks = {
  title: "How it works",
  photo: {
    src: microphone,
    alt: "Phi speaking into a microphone while holding her hosting notes",
    position: "55% 20%",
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
      href: "https://m.me/100087102375658",
    },
    {
      label: "Instagram",
      detail: "Send a direct message",
      href: null,
    },
    {
      label: "Viber",
      detail: "Chat or call",
      href: "viber://chat?number=%2B639674125700",
    },
    {
      label: "WhatsApp",
      detail: "Chat or call",
      href: null,
    },
    {
      label: "Phone",
      detail: "0967 412 5700",
      href: "tel:+639674125700",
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
