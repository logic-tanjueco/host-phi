import { quoteLink } from "@/content/site";

type QuoteButtonProps = {
  className?: string;
  onClick?: () => void;
};

export const QuoteButton = ({ className = "", onClick }: QuoteButtonProps) => (
  <a
    href={quoteLink.href}
    onClick={onClick}
    className={`inline-flex min-h-12 items-center justify-center bg-espresso px-7 text-base text-ivory transition-colors hover:bg-bronze ${className}`}
  >
    {quoteLink.label}
  </a>
);
