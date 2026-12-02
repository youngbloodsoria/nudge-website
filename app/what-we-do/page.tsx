import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { expertiseNodes, industries, services } from "@/data/homepage";

export default function WhatWeDoPage() {
  return (
    <>
      <Header />
      <main>
        <section className="dark-section pb-20 pt-40">
          <div className="container">
            <p className="eyebrow">What We Do</p>
            <h1 className="font-heading text-5xl md:text-6xl">Fractional Leaders. Decades of Impact.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              100+ combined years guiding organizations through growth, transformation, and change.
              Senior-level expertise, scaled to your needs.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Book a Discovery Call</ButtonLink>
            </div>
          </div>
        </section>

        <section className="light-section py-20">
          <div className="container">
            <h2 className="font-heading text-3xl">Services</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <div key={service.title} className="rounded-lg border border-nudge-soft bg-white p-6">
                  <h3 className="font-heading text-xl">{service.title}</h3>
                  <p className="mt-2">{service.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="dark-section py-20">
          <div className="container">
            <h2 className="font-heading text-3xl">Expertise</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {expertiseNodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div key={node.label} className="rounded-lg bg-nudge-panel p-6">
                    <Icon aria-hidden="true" className="text-nudge-light" size={28} />
                    <h3 className="mt-4 font-heading text-lg">{node.label}</h3>
                    <p className="mt-2 text-sm text-white/70">{node.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="light-section py-20">
          <div className="container">
            <h2 className="font-heading text-3xl">Industries we serve</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {industries.map((industry) => (
                <div key={industry.title} className="rounded-lg border border-nudge-soft bg-white p-6">
                  <h3 className="font-heading text-xl">{industry.title}</h3>
                  <p className="mt-2">{industry.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}