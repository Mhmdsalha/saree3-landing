import { features } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function Features() {
  return (
    <section id="features" className="section-shell">
      <SectionHeader
        eyebrow="المميزات"
        title="كل ما يحتاجه المتجر في نظام واحد"
        text="من الكاشير إلى التقارير، سريع مصمم ليكون عمليًا أثناء ضغط البيع وواضحًا عند الإدارة."
      />
      <div className="feature-grid">
        {features.map(([title, description], index) => (
          <article className="feature-card glass-card hover-lift" key={title}>
            <span className="feature-icon">{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
