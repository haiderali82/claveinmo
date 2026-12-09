import SectionHeading from './common/SectionHeading'
import { steps } from '../data/content'

export default function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <SectionHeading eyebrow="How it works · step by step" title="From one morning of filming to a sold property." />

        <div className="steps">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <div className="step-card__top">
                <span className="step-card__number">{step.number}</span>
                <span className="tag">{step.tag}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className="step-card__highlight">
                <strong>{step.highlight}</strong>
                <span>{step.highlightLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
