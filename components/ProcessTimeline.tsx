import { processSteps } from "../data/homepage";

export function ProcessTimeline() {
  return (
    <section id="how-we-work" className="process-section light-section">
      <div className="container process-grid">
        <div className="section-copy">
          <p className="eyebrow">How We Work</p>
          <h2>
            A proven approach.
            <br />
            Measurable results.
          </h2>
        </div>
        <ol className="timeline">
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="timeline-step">
                <span className="timeline-number">{step.number}</span>
                <Icon aria-hidden="true" size={34} />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
