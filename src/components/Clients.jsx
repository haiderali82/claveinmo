import SectionHeading from './common/SectionHeading'
import ImagePlaceholder from './common/ImagePlaceholder'
import { clients } from '../data/content'

export default function Clients() {
  return (
    <section className="clients">
      <div className="container">
        <SectionHeading
          eyebrow="Who we work with"
          title="Agencies and agents across the region."
          subtitle="Two examples of the agencies and agents we work with every month."
        />

        <div className="clients__grid">
          {clients.map((client) => (
            <article className="client-card" key={client.name}>
              <ImagePlaceholder
                src={client.photo}
                alt={`${client.name} photo`}
                className="client-card__photo"
              />
              <h3>{client.name}</h3>
              <p>{client.description}</p>
              <div className="client-card__stats">
                {client.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
              <span className="tag tag--muted">{client.area}</span>
            </article>
          ))}
        </div>

        <a href="#contact" className="clients__link">
          See all our work →
        </a>
      </div>
    </section>
  )
}
