"use client";

import { useRef } from "react";
import { QuoteButton } from "@/components/ui/quote-button";
import { navigation, site } from "@/content/site";

const toggleClassName =
  "inline-flex min-h-11 items-center px-1 text-base underline decoration-current decoration-1 underline-offset-8";

export const MobileMenu = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button type="button" aria-haspopup="dialog" onClick={open} className={toggleClassName}>
        Menu
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ivory text-espresso"
      >
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <span className="font-serif text-3xl font-medium tracking-tight">{site.name}</span>
            <button type="button" onClick={close} className={toggleClassName}>
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul>
              {navigation.map(({ label, href }) => (
                <li key={href} className="border-b border-line">
                  <a href={href} onClick={close} className="display-title block py-4 text-4xl">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <QuoteButton className="w-full shrink-0" menuLayout="stacked" onNavigate={close} />
        </div>
      </dialog>
    </div>
  );
};
