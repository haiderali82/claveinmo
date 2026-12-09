import SectionHeading from './common/SectionHeading'
import { leadSources } from '../data/content'

export default function LeadSources() {
  return (
    <section className="leads">
      <div className="container">
        <SectionHeading
          eyebrow="Where every lead comes from"
          title="Four doors in. One dashboard."
          subtitle="Everyone comes in through a different door. They all end up in your dashboard, tagged with where they came from."
        />

        <div className="leads__grid">
          {leadSources.map((lead) => (
            <article className="lead-card" key={lead.label}>
              <span className="tag tag--muted">{lead.label}</span>
              <h4>{lead.title}</h4>
              <p>{lead.body}</p>
              <span className="lead-card__source">{lead.source}</span>
            </article>
          ))}
        </div>

        <p className="leads__note">
          → And if a buyer needs to sell their own home first, they come in as a seller lead too.
        </p>
      </div>
    </section>
  )
}
