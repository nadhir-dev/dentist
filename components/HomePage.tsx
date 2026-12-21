import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Calculator } from "@/components/Calculator";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Specialists } from "@/components/Specialists";
import { Testimonials } from "@/components/Testimonials";
import { getDictionary } from "@/lib/content";
import type { Locale } from "@/lib/content/types";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {dict.nav.skipToContent}
      </a>
      <div aria-hidden="true" className="glass-frame" />
      <Header dict={dict} locale={locale} />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none"
      >
        <Hero dict={dict} />
        <About dict={dict} />
        <Services dict={dict} />
        <Specialists dict={dict} />
        <Calculator dict={dict} locale={locale} />
        <Testimonials dict={dict} />
        <Booking dict={dict} />
      </main>
      <Footer dict={dict} locale={locale} />
    </>
  );
}
