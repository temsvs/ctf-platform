import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/header/Header";
import { Faq } from "@/components/sections/faq/Faq";
import { Hero } from "@/components/sections/hero/Hero";
import { Partners } from "@/components/sections/partners/Partners";
import { Reviews } from "@/components/sections/reviews/Reviews";
import { ScrollMarquee } from "@/components/sections/scrollMarquee/ScrollMarquee";
import { Training } from "@/components/sections/training/Training";

type LandingPageProps = {
  animateHeroText: boolean;
};

export function LandingPage({ animateHeroText }: LandingPageProps) {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Header />
      <Hero animateText={animateHeroText} />
      <Training />
      <Reviews />
      <ScrollMarquee />
      <Faq />
      <Partners />
      <Footer />
    </main>
  );
}
