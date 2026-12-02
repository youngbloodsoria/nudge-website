import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { team } from "@/data/homepage";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="dark-section pb-16 pt-40">
          <div className="container">
            <p className="eyebrow">About</p>
            <h1 className="font-heading text-5xl md:text-6xl">Meet your advisors.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              Nudge Advisors helps teams turn ambitions into action, with a tailored roadmap that turns a vision into achievable milestones.
            </p>
          </div>
        </section>
        <section className="light-section py-20">
          <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {team.map((person) => (
              <div key={person.name} className="rounded-lg border border-nudge-soft bg-white p-6">
                <h2 className="font-heading text-xl">{person.name}</h2>
                <p className="mt-1 text-sm font-semibold text-nudge-purple">{person.role}</p>
                <p className="mt-3">{person.text}</p>
              </div>
            ))}
          </div>
          <div className="container mt-12">
            <h2 className="font-heading text-2xl">Want to be a Nudge Advisor?</h2>
            <p className="mb-6 mt-2">Subject matter experts in any field are welcome to reach out.</p>
            <ButtonLink href="/contact">Get in touch</ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}