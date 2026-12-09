import ShowcaseSection from './common/ShowcaseSection'
import { dashboardFeatures } from '../data/content'

function DashboardVisual() {
  return (
    <div className="mock mock--dashboard">
      <div className="mock__header">
        <span className="dot dot--green" />
        Your dashboard · today
      </div>
      <div className="mock__dash-grid">
        <div>
          <strong>48</strong>
          <span>Leads this month</span>
        </div>
        <div>
          <strong>12</strong>
          <span>Viewings</span>
        </div>
        <div>
          <strong>7</strong>
          <span>New sellers</span>
        </div>
      </div>
      <table className="mock__table">
        <tbody>
          <tr>
            <td>Marta G. · Pool house</td>
            <td className="mock__table-source">🎬 Reel</td>
            <td className="mock__table-status">Viewing Thu 6pm</td>
          </tr>
          <tr>
            <td>Josep R. · Wants to sell</td>
            <td className="mock__table-source">📣 Ad</td>
            <td className="mock__table-status">Call today</td>
          </tr>
          <tr>
            <td>Laia F. · Garden ≤ $300k</td>
            <td className="mock__table-source">💬 Assistant</td>
            <td className="mock__table-status">2 matches</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default function DashboardSection() {
  return (
    <ShowcaseSection
      id="dashboard"
      eyebrow="Your dashboard"
      title="Everything that comes in, organized. And what's on your plate today."
      subtitle="Buyers and sellers in the same place, each one with a clear next step."
      features={dashboardFeatures}
      visual={<DashboardVisual />}
      screenshots={[
        {
          src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=700&q=80',
          alt: 'Seller list with matching buyers, source and status',
        },
        {
          src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=700&q=80',
          alt: 'Valuation calculator: fees, tax and seller net',
        },
      ]}
    />
  )
}
