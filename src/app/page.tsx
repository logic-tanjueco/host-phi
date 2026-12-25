import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { MessageButton } from "@/components/ui/message-button";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { serializedStructuredData } from "@/lib/structured-data";

const HomePage = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
    />
    <a
      href="#main"
      className="sr-only z-50 bg-espresso px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
    <Header />
    <main id="main">
      <Hero />
      <About />
      <Services />
      <Gallery />
      <HowItWorks />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
    <Footer />
    <MessageButton />
    <RevealObserver />
  </>
);

export default HomePage;
