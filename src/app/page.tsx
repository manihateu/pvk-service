import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Team } from "@/components/Team";
import { VentAssembly } from "@/components/VentAssembly";
import { Services } from "@/components/Services";
import { AdvantageSection } from "@/components/AdvantageSection";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Team />
        <VentAssembly />
        <Services />
        <AdvantageSection />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
