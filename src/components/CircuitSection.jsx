import SectionHeading from './common/SectionHeading'
import { circuitPillars } from '../data/content'

export default function CircuitSection() {
  return (
    <section className="circuit" id="platform">
      <div className="container">
        <SectionHeading
          eyebrow="How it fits together"
          title="One circuit, not loose services."
          subtitle="Three pieces that feed each other — that's why we run them together, start to finish."
        />

        <div className="circuit__grid">
          {circuitPillars.map((pillar) => (
            <article className="circuit-card" key={pillar.index}>
              <span className="eyebrow">{pillar.index}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <div className="circuit-card__result">{pillar.result}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
