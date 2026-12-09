import useInView from '../hooks/useInView'
import useCountUp from '../hooks/useCountUp'
import ImagePlaceholder from './common/ImagePlaceholder'

function Stat({ prefix = '', target, decimals = 0, suffix = '', label, start }) {
  const value = useCountUp(target, start)
  const formatted = decimals
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString('en-US')

  return (
    <div className="stat">
      <div className="stat__value">
        {prefix}
        {formatted}
        {suffix}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default function StatsSection() {
  const [ref, inView] = useInView({ threshold: 0.4 })

  return (
    <section className="stats" ref={ref}>
      <div className="container stats__inner">
        <div className="stats__visual">
          <ImagePlaceholder
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
            alt="A recently sold property"
            className="stats__photo"
          />
          <span className="stats__badge">Sold</span>
        </div>

        <div className="stats__content">
          <span className="eyebrow">Real results</span>
          <h2 className="stats__title">
            14 properties sold in under two months with our last two clients.
          </h2>

          <div className="stats__grid">
            <Stat prefix="€" target={4135000} label="in properties sold" start={inView} />
            <Stat target={14} label="properties sold" start={inView} />
            <Stat prefix="<" target={2} label="months working with us" suffix=" mo" start={inView} />
          </div>

          <p className="stats__footnote">2 agencies in the region · their first two months working with us</p>
        </div>
      </div>
    </section>
  )
}
