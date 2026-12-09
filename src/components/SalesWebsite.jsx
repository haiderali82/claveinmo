import ShowcaseSection from './common/ShowcaseSection'
import { salesWebsiteFeatures } from '../data/content'

function SalesVisual() {
  return (
    <div className="mock mock--chat">
      <div className="mock__header">
        <span className="dot dot--green" />
        Sales website · assistant
      </div>
      <div className="mock__bubble mock__bubble--user">Looking for something with a garden, under $300k</div>
      <div className="mock__bubble mock__bubble--bot">I’ve got 2 homes that match 👇</div>
      <div className="mock__listing">
        <div className="mock__listing-thumb" />
        <div>
          <strong>Garden cottage</strong>
          <span>$279,000 · 3 bd · 2 ba</span>
        </div>
      </div>
      <div className="mock__listing">
        <div className="mock__listing-thumb" />
        <div>
          <strong>Poolside home</strong>
          <span>$295,000 · 4 bd · 3 ba</span>
        </div>
      </div>
      <div className="mock__footer">🔔 I’ll notify you when a new match comes in</div>
    </div>
  )
}

export default function SalesWebsite() {
  return (
    <ShowcaseSection
      id="sales-site"
      eyebrow="Your sales website"
      title="Your own property portal, with someone answering 24/7."
      subtitle="Branded, linked from your bio. Only your listings, and an assistant for every buyer."
      features={salesWebsiteFeatures}
      visual={<SalesVisual />}
      screenshots={[
        {
          src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
          alt: 'Sales website assistant chat, recommending a matching home',
        },
        {
          src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=80',
          alt: 'Listing page with video, details and viewing/WhatsApp buttons',
        },
      ]}
      cta="See a live demo"
    />
  )
}
