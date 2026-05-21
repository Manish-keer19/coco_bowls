import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Categories } from "@/components/site/Categories";
import { Featured, BestSellers } from "@/components/site/Products";
import { Spotlight } from "@/components/site/Spotlight";
import { Gifting } from "@/components/site/Gifting";
import { Wholesale } from "@/components/site/Wholesale";
import { Press } from "@/components/site/Press";
import { Reviews } from "@/components/site/Reviews";
import { Story } from "@/components/site/Story";
import { Gallery } from "@/components/site/Gallery";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Categories />
      <Featured />
      <Spotlight />
      <BestSellers />
      <Gifting />
      <Wholesale />
      <Press />
      <Story />
      <Reviews />
      <Gallery />
      <Faq />
      <Footer />
    </main>
  );
}
