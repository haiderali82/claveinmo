import SectionHeading from './common/SectionHeading'
import { automationSteps } from '../data/content'

export default function AutomationSection() {
  return (
    <section className="automation">
      <div className="container">
        <SectionHeading
          eyebrow="The automation"
          title="Comments answer themselves. Nobody goes unanswered."
          subtitle="Every reel ends with “comment INFO”. The system replies, sends the details, and routes each person exactly where they need to go."
        />

        <div className="automation__grid">
          {automationSteps.map((step) => (
            <article className="automation-card" key={step.index}>
              <span className="eyebrow">{step.index}</span>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
