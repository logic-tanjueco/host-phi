"use client";

import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/sections/mobile-menu";
import { QuoteButton } from "@/components/ui/quote-button";
import { Wordmark } from "@/components/ui/wordmark";
import { navigation } from "@/content/site";

export const Header = () => {
  const [isOverHero, setIsOverHero] = useState(true);

  useEffect(() => {
    const update = () => {
      setIsOverHero(window.scrollY < window.innerHeight - 88);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        isOverHero
          ? "border-transparent bg-transparent text-ivory lg:border-line lg:bg-ivory/95 lg:text-espresso lg:backdrop-blur-sm"
          : "border-line bg-ivory/95 text-espresso backdrop-blur-sm"
      }`}
    >
      <div className="shell flex h-20 items-center justify-between gap-8">
        <Wordmark />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center underline decoration-transparent decoration-1 underline-offset-8 transition-colors hover:decoration-bronze"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <QuoteButton menuAlign="end" />
        </div>
        <MobileMenu />
      </div>
    </header>
  );
};
