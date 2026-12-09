import ImagePlaceholder from './common/ImagePlaceholder'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <span className="eyebrow eyebrow--light">One system for real estate agencies</span>
        <h1>
          Stop paying for portals, <span className="text-accent">ads and agencies</span> separately.
        </h1>
        <p className="hero__subtitle">
          Reels that bring buyers, ads that bring sellers, two branded websites, and one dashboard where
          every lead lands — all for a single monthly fee, with us behind it.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary btn--large">
            Book a demo
          </a>
          <a href="#how-it-works" className="btn btn--ghost btn--large">
            See how it works
          </a>
        </div>

        <div className="hero__visual">
          <div className="hero-card hero-card--phone">
            <div className="hero-card__bar">
              <span>9:41</span>
              <span>Reels</span>
            </div>
            <div className="hero-card__media">
              <ImagePlaceholder
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
                alt="Reel cover photo"
              />
              <div className="hero-card__play">▶</div>
            </div>
            <div className="hero-card__caption">
              <strong>@youragency</strong> Pool house 🏡 Comment <b>INFO</b> and I’ll send it over 👇
            </div>
            <div className="hero-card__stats">
              <span>12.4k views</span>
              <span>486 comments</span>
            </div>
          </div>

          <div className="hero-card hero-card--dashboard">
            <div className="hero-card__dash-header">
              <span className="dot dot--green" /> Live dashboard
            </div>
            <div className="hero-card__dash-grid">
              <div>
                <strong>48</strong>
                <span>Leads this month</span>
              </div>
              <div>
                <strong>12</strong>
                <span>Viewings booked</span>
              </div>
              <div>
                <strong>7</strong>
                <span>New sellers</span>
              </div>
            </div>
            <div className="hero-card__dash-row">
              <span>🎬 Marta G. · Pool house</span>
              <span className="tag tag--muted">Viewing Thu 6pm</span>
            </div>
            <div className="hero-card__dash-row">
              <span>📣 Josep R. · Wants to sell</span>
              <span className="tag tag--muted">Call today</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
