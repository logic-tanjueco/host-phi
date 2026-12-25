"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { howItWorks, site } from "@/content/site";
import { externalLinkProps, isWebLink, quoteChannels } from "@/lib/contact";

const messengerBlue = "#0084ff";
const headerIcon = "#a033ff";
const smilePath =
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-3.2 7.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm6.4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zM8.2 14.2c1 .9 2.3 1.4 3.8 1.4s2.8-.5 3.8-1.4l1.1 1.1c-1.3 1.2-3 1.9-4.9 1.9s-3.6-.7-4.9-1.9l1.1-1.1z";

const MessageIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.6]">
    <path d="M5 6.5h14v9.2H9.2L5 19.2V6.5z" />
  </svg>
);

const HostAvatar = ({ size }: { size: "sm" | "lg" }) => (
  <span
    className={`relative block overflow-hidden rounded-full bg-sand ${
      size === "lg" ? "size-24" : "size-9"
    }`}
  >
    <Image
      src={howItWorks.photo.src}
      alt=""
      fill
      sizes={size === "lg" ? "96px" : "36px"}
      className="object-cover object-[50%_28%]"
    />
  </span>
);

const ComposerIcon = ({ path }: { path: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current" style={{ color: messengerBlue }}>
    <path d={path} />
  </svg>
);

export const MessageButton = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const messenger = quoteChannels.find(({ label }) => label === "Messenger");

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };

  const close = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`Message ${site.hostName}`}
        onClick={open}
        className={`fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full bg-espresso text-ivory shadow-sm transition-colors hover:bg-bronze ${
          isOpen ? "invisible" : ""
        }`}
      >
        <MessageIcon />
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => {
          setIsOpen(false);
          buttonRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="fixed inset-auto right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] m-0 hidden h-[min(40rem,calc(100dvh-1.5rem))] w-[min(22.5rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border-0 bg-white p-0 text-[#050505] shadow-[0_12px_40px_rgba(0,0,0,0.18)] open:flex backdrop:bg-black/25"
      >
        <div className="flex items-center gap-2 border-b border-[#e4e6eb] px-3 py-2.5">
          <HostAvatar size="sm" />
          <h2 id={titleId} className="min-w-0 flex-1 truncate text-[1.05rem] font-semibold">
            {site.hostName}
          </h2>
          <button
            type="button"
            aria-label="Minimize"
            onClick={close}
            className="inline-flex size-9 items-center justify-center"
            style={{ color: headerIcon }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[2.4]">
              <path d="M5 12h14" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="inline-flex size-9 items-center justify-center"
            style={{ color: headerIcon }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[2.4]">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pt-8 pb-4">
          <div className="flex flex-col items-center text-center">
            <HostAvatar size="lg" />
            <p className="mt-4 text-[1.65rem] leading-tight font-bold">{site.hostName}</p>
            <p className="mt-2 text-[0.98rem] text-[#65676b]">Event host and organizer</p>
            <p className="mt-1 text-[0.98rem] text-[#65676b]">{site.city}</p>
          </div>
          <ul className="mt-8 flex flex-col items-center gap-3">
            {quoteChannels.map(({ label, href }) => (
              <li key={label} className="w-full">
                <a
                  href={href}
                  {...externalLinkProps(href)}
                  onClick={close}
                  className="flex min-h-12 items-center justify-center rounded-full bg-white px-5 text-center text-[1.05rem] shadow-[0_2px_10px_rgba(0,0,0,0.12)]"
                  style={{ color: messengerBlue }}
                >
                  {label}
                  {isWebLink(href) ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-2 border-t border-[#e4e6eb] px-3 py-2.5">
          <ComposerIcon path="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z" />
          <ComposerIcon path="M5 5h14v14H5V5zm2 10 2.5-3.2 2 2.4L14.5 11 17 15H7z" />
          <ComposerIcon path={smilePath} />
          <span
            aria-hidden="true"
            className="inline-flex h-6 items-center rounded px-1 text-[0.7rem] font-bold text-white"
            style={{ background: messengerBlue }}
          >
            GIF
          </span>
          {messenger ? (
            <a
              href={messenger.href}
              {...externalLinkProps(messenger.href)}
              onClick={close}
              className="ml-1 flex min-h-10 flex-1 items-center rounded-full bg-[#f0f2f5] px-4 text-[#65676b]"
            >
              Message
              <span className="sr-only"> on Messenger (opens in a new tab)</span>
            </a>
          ) : null}
          <ComposerIcon path={smilePath} />
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current" style={{ color: messengerBlue }}>
            <path d="M4 7h16v2H4V7zm0 4h16v2H4v-2zm0 4h16v2H4v-2z" />
          </svg>
        </div>
      </dialog>
    </>
  );
};
