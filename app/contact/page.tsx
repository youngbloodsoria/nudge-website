import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <ContactSection />
        <section className="light-section py-16">
          <div className="container grid gap-8 md:grid-cols-3">
            <div>
              <h2 className="font-heading text-xl">Email</h2>
              <a href="mailto:information@nudgeadvisors.com" className="mt-2 block text-nudge-purple">
                information@nudgeadvisors.com
              </a>
            </div>
            <div>
              <h2 className="font-heading text-xl">Location</h2>
              <p className="mt-2">Based in Southern California. Working nationwide.</p>
            </div>
            <div>
              <h2 className="font-heading text-xl">Prefer to talk?</h2>
              <a
                href="https://cal.com/information-nudge/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-nudge-purple"
              >
                Book a Discovery Call
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}