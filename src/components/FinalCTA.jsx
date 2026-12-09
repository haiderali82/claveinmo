import { nextSteps } from '../data/content'

export default function FinalCTA() {
  return (
    <section className="final-cta" id="contact">
      <div className="container final-cta__inner">
        <span className="eyebrow eyebrow--light">Next step</span>
        <h2>We'll show you your system, working.</h2>
        <p>A free, no-pressure 20-minute video call.</p>

        <ol className="final-cta__steps">
          {nextSteps.map((step) => (
            <li key={step.number}>
              <span className="final-cta__number">{step.number}</span>
              <span>{step.title}</span>
            </li>
          ))}
        </ol>

        <a href="#" className="btn btn--primary btn--large">
          Message us on WhatsApp
        </a>
      </div>
    </section>
  )
}
