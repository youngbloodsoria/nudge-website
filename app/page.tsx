import { ContactSection } from "@/components/ContactSection";
import { ExpertiseNetwork } from "@/components/ExpertiseNetwork";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { TechnologyPeopleSection } from "@/components/TechnologyPeopleSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TechnologyPeopleSection />
        <ExpertiseNetwork />
        <ProcessTimeline />
        <FeaturedWork />
        <div id="about" className="anchor-target" aria-hidden="true" />
        <div id="insights" className="anchor-target" aria-hidden="true" />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
