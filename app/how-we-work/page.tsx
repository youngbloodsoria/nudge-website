import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { processSteps } from "@/data/homepage";

export default function HowWeWorkPage() {
  return (
    <>
      <Header />
      <main>
        <section className="dark-section pb-16 pt-40">
          <div className="container">
            <p className="eyebrow">How We Work</p>
            <h1 className="font-heading text-5xl md:text-6xl">Start small. Learn fast. Keep improving.</h1>
          </div>
        </section>
        <section className="light-section py-20">
          <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="rounded-lg border border-nudge-soft bg-white p-6">
                  <p className="font-heading text-sm text-nudge-purple">{step.number}</p>
                  <Icon aria-hidden="true" className="mt-4 text-nudge-purple" size={28} />
                  <h2 className="mt-4 font-heading text-xl">{step.title}</h2>
                  <p className="mt-2">{step.description}</p>
                </div>
              );
            })}
          </div>
          <div className="container mt-12">
            <ButtonLink href="/contact">Start a Conversation</ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}