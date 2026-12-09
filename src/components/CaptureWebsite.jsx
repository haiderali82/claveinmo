import ShowcaseSection from './common/ShowcaseSection'
import { captureWebsiteFeatures } from '../data/content'

function CaptureVisual() {
  return (
    <div className="mock mock--form">
      <div className="mock__header">
        <span className="dot dot--blue" />
        Acquisition website · valuation
      </div>
      <p className="mock__question">What condition is the property in?</p>
      <div className="mock__options">
        <span className="mock__option mock__option--active">Move-in ready</span>
        <span className="mock__option">Needs updating</span>
        <span className="mock__option">Full renovation</span>
      </div>
      <div className="mock__result">
        <strong>14 buyers</strong>
        <span>are searching for a home like this one in your area</span>
      </div>
      <div className="mock__footer">Enter your details to see your free valuation →</div>
    </div>
  )
}

export default function CaptureWebsite() {
  return (
    <ShowcaseSection
      id="capture-site"
      eyebrow="Your acquisition website"
      title="What's scarce isn't buyers. It's listings."
      subtitle="A second, branded website built just for sellers — the one your ads send people to."
      features={captureWebsiteFeatures}
      visual={<CaptureVisual />}
      screenshots={[
        {
          src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
          alt: 'Valuation step: what condition the property is in',
        },
        {
          src: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=700&q=80',
          alt: 'Result: matching buyers and the contact form',
        },
      ]}
      reverse
    />
  )
}
