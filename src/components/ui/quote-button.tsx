import { quoteLink } from "@/content/site";

type QuoteButtonProps = {
  className?: string;
  onClick?: () => void;
  tone?: "dark" | "light";
};

const toneClassName = {
  dark: "bg-espresso text-ivory hover:bg-bronze",
  light: "bg-ivory text-espresso hover:bg-champagne",
};

export const QuoteButton = ({
  className = "",
  onClick,
  tone = "dark",
}: QuoteButtonProps) => (
  <a
    href={quoteLink.href}
    onClick={onClick}
    className={`inline-flex min-h-12 items-center justify-center px-7 text-base transition-colors ${toneClassName[tone]} ${className}`}
  >
    {quoteLink.label}
  </a>
);
