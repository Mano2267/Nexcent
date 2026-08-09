import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Clients } from "@/components/sections/Clients";
import { Services } from "@/components/sections/Services";
import { Feature } from "@/components/sections/Feature";
import { Stats } from "@/components/sections/Stats";
import { Testimonial } from "@/components/sections/Testimonial";
import { Blog } from "@/components/sections/Blog";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Clients />
      <Services />
      <Feature index={0} />
      <Stats />
      <Feature index={1} />
      <Testimonial />
      <Blog />
      <CTA />
      <Footer />
    </main>
  );
}
