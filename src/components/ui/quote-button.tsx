"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ContactChannelList } from "@/components/ui/contact-channel-list";
import { quoteLink } from "@/content/site";

type QuoteButtonProps = {
  className?: string;
  onNavigate?: () => void;
  tone?: "dark" | "light";
  menuPlacement?: "above" | "below";
  menuAlign?: "start" | "end";
  menuLayout?: "overlay" | "stacked";
  menuClassName?: string;
};

const toneClassName = {
  dark: "bg-espresso text-ivory hover:bg-bronze",
  light: "bg-ivory text-espresso hover:bg-champagne",
};

const placementClassName = {
  above: "bottom-full mb-2",
  below: "top-full mt-2",
};

const alignClassName = {
  start: "left-0",
  end: "right-0",
};

export const QuoteButton = ({
  className = "",
  onNavigate,
  tone = "dark",
  menuPlacement = "below",
  menuAlign = "start",
  menuLayout = "overlay",
  menuClassName = "",
}: QuoteButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;

    panelRef.current?.querySelector("a")?.focus();

    const closeOnOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape, true);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape, true);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    onNavigate?.();
  };

  const panelPosition =
    menuLayout === "stacked"
      ? "relative w-full"
      : `absolute z-50 min-w-56 ${placementClassName[menuPlacement]} ${alignClassName[menuAlign]}`;

  const panel = isOpen ? (
    <div
      ref={panelRef}
      id={panelId}
      className={`border border-line bg-ivory text-espresso shadow-sm ${panelPosition} ${menuClassName}`}
    >
      <ContactChannelList onNavigate={close} />
    </div>
  ) : null;

  return (
    <div
      ref={rootRef}
      className={`${menuLayout === "stacked" ? "flex w-full flex-col gap-2" : "relative inline-flex"} ${className}`}
    >
      {menuLayout === "stacked" ? panel : null}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className={`inline-flex min-h-12 w-full items-center justify-center px-7 text-base transition-colors ${toneClassName[tone]}`}
      >
        {quoteLink.label}
      </button>
      {menuLayout === "overlay" ? panel : null}
    </div>
  );
};
