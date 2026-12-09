import SectionHeading from './common/SectionHeading'
import { comparisonToday, comparisonWithUs } from '../data/content'

export default function Comparison() {
  return (
    <section className="comparison">
      <div className="container">
        <SectionHeading
          eyebrow="What changes"
          title="What you pay today, scattered. What you get with us, together."
        />

        <div className="comparison__grid">
          <div className="comparison-card comparison-card--today">
            <h3>Today</h3>
            <ul>
              {comparisonToday.map((item) => (
                <li key={item.title}>
                  <span className="comparison__mark comparison__mark--minus">—</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="comparison-card comparison-card--with-us">
            <h3>With ClaveInmo</h3>
            <ul>
              {comparisonWithUs.map((item) => (
                <li key={item.title}>
                  <span className="comparison__mark comparison__mark--plus">→</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
