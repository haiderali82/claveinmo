import SectionHeading from './common/SectionHeading'
import { includedFeatures } from '../data/content'

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <SectionHeading eyebrow="What's included" title="One package. No options to compare." />

        <div className="pricing__grid">
          {includedFeatures.map((feature) => (
            <div className="pricing-feature" key={feature.title}>
              <span className="pricing-feature__mark">→</span>
              <div>
                <strong>{feature.title}</strong>
                <p>{feature.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pricing__fee">
          <span className="eyebrow">The fee</span>
          <h3>One monthly fee. No minimum commitment.</h3>
          <p>
            We work month to month. We'll tell you the fee on the demo call, after seeing your portfolio and
            your area — filming 4 properties doesn't cost the same as filming 15.
          </p>
          <p>
            What most agencies already spend on portals, ads and one-off videos is usually more than this.
            We'll go through your numbers together.
          </p>
          <a href="#contact" className="btn btn--primary btn--large">
            Book a demo
          </a>
        </div>
      </div>
    </section>
  )
}
