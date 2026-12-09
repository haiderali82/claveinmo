import { useState } from 'react'
import SectionHeading from './common/SectionHeading'
import { pricingPlans } from '../data/content'

function formatPrice(amount) {
  return amount === 0 ? '$0' : `$${amount}`
}

function PriceCardBody({ name, tagline, price, priceLabel, billing, features, cta, switcher }) {
  return (
    <>
      {switcher}
      <h3>{name}</h3>
      <p className="price-card__tagline">{tagline}</p>
      <div className="price-card__price">
        <strong>{priceLabel ?? formatPrice(price[billing])}</strong>
        {!priceLabel && <span>/mo</span>}
      </div>
      {!priceLabel && billing === 'yearly' && <p className="price-card__note">Billed annually</p>}
      {priceLabel && <p className="price-card__note">Priced to your portfolio</p>}
      <a href="#contact" className={`btn btn--${cta.style}`}>
        {cta.label}
      </a>
      <ul className="price-card__features">
        {features.map((feature) => (
          <li key={feature}>
            <span>✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function Pricing() {
  const [billing, setBilling] = useState('monthly')
  const [middleVariant, setMiddleVariant] = useState('pro')

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing. Pick what fits your agency."
          subtitle="Every plan runs on the same system — month to month, cancel anytime."
        />

        <div className="pricing__toggle" role="tablist" aria-label="Billing period">
          <button
            type="button"
            role="tab"
            aria-selected={billing === 'monthly'}
            className={billing === 'monthly' ? 'is-active' : ''}
            onClick={() => setBilling('monthly')}
          >
            Monthly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={billing === 'yearly'}
            className={billing === 'yearly' ? 'is-active' : ''}
            onClick={() => setBilling('yearly')}
          >
            Yearly <span className="pricing__save">Save 20%</span>
          </button>
        </div>

        <div className="pricing__tiers">
          {pricingPlans.map((plan) => {
            if (plan.id === 'basic-pro') {
              const variant = plan.variants[middleVariant]
              return (
                <article className="price-card price-card--featured" key={plan.id}>
                  {plan.badge && <span className="price-card__badge">{plan.badge}</span>}
                  <PriceCardBody
                    name={variant.name}
                    tagline={variant.tagline}
                    price={variant.price}
                    billing={billing}
                    features={variant.features}
                    cta={plan.cta}
                    switcher={
                      <div className="price-card__switch">
                        <button
                          type="button"
                          className={middleVariant === 'basic' ? 'is-active' : ''}
                          onClick={() => setMiddleVariant('basic')}
                        >
                          Basic
                        </button>
                        <button
                          type="button"
                          className={middleVariant === 'pro' ? 'is-active' : ''}
                          onClick={() => setMiddleVariant('pro')}
                        >
                          Pro
                        </button>
                      </div>
                    }
                  />
                </article>
              )
            }

            return (
              <article className="price-card" key={plan.id}>
                <PriceCardBody
                  name={plan.name}
                  tagline={plan.tagline}
                  price={plan.price}
                  priceLabel={plan.priceLabel}
                  billing={billing}
                  features={plan.features}
                  cta={plan.cta}
                />
              </article>
            )
          })}
        </div>

        <p className="pricing__footnote">No setup fees. No minimum commitment — change or cancel any month.</p>
      </div>
    </section>
  )
}
