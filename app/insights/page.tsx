import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { articles } from "@/data/homepage";

export default function InsightsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="dark-section pb-16 pt-40">
          <div className="container">
            <p className="eyebrow">Insights</p>
            <h1 className="font-heading text-5xl md:text-6xl">Insights & Updates</h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              Operator-grade strategy, data-driven playbooks, and updates from the Nudge team.
            </p>
          </div>
        </section>
        <section className="light-section py-20">
          <div className="container grid gap-4">
            {articles.map((article) => (
              <a
                key={article.href}
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-nudge-soft bg-white p-6 transition hover:border-nudge-purple"
              >
                <p className="text-sm text-nudge-purple">{article.date}</p>
                <h2 className="mt-1 font-heading text-xl">{article.title}</h2>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}