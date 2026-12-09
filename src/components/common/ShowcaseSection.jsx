import SectionHeading from './SectionHeading'
import ImagePlaceholder from './ImagePlaceholder'

export default function ShowcaseSection({
  id,
  eyebrow,
  title,
  subtitle,
  features,
  visual,
  screenshots,
  reverse = false,
  cta,
}) {
  return (
    <section className="showcase" id={id}>
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} align="left" />

        <div className={`showcase__body ${reverse ? 'showcase__body--reverse' : ''}`}>
          <div className="showcase__visual">
            {visual}
            {screenshots && (
              <>
                <div className="showcase__screenshots">
                  {screenshots.map((shot) => (
                    <ImagePlaceholder key={shot.alt} src={shot.src} alt={shot.alt} />
                  ))}
                </div>
                <p className="showcase__screenshots-caption">Real platform screenshots · sample data</p>
              </>
            )}
          </div>

          <div className="showcase__features">
            <ul>
              {features.map((feature, i) => (
                <li key={feature.title}>
                  <span className="showcase__index">{i + 1}</span>
                  <div>
                    <strong>{feature.title}</strong>
                    <p>{feature.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            {cta && (
              <a href="#contact" className="btn btn--secondary">
                {cta}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
