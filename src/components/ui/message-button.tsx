"use client";

import { useId, useRef, useState } from "react";
import { ContactChannelList } from "@/components/ui/contact-channel-list";

const MessageIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.6]">
    <path d="M5 6.5h14v9.2H9.2L5 19.2V6.5z" />
  </svg>
);

export const MessageButton = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);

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
        aria-label="Message Phi"
        onClick={open}
        className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full bg-espresso text-ivory shadow-sm transition-colors hover:bg-bronze"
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
        className="fixed inset-auto right-[max(1.25rem,env(safe-area-inset-right))] bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+4.25rem)] m-0 w-[min(18.5rem,calc(100vw-2.5rem))] border border-line bg-ivory p-0 text-espresso shadow-sm backdrop:bg-espresso/35"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
          <h2 id={titleId} className="font-serif text-2xl font-medium">
            Message Phi
          </h2>
          <button
            type="button"
            onClick={close}
            className="inline-flex min-h-11 items-center underline decoration-current decoration-1 underline-offset-8"
          >
            Close
          </button>
        </div>
        <ContactChannelList onNavigate={close} />
      </dialog>
    </>
  );
};
