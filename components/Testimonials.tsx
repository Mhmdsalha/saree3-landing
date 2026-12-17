import { testimonials } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function Testimonials() {
  return (
    <section className="section-shell testimonials-section">
      <SectionHeader
        eyebrow="أمثلة استخدام"
        title="كيف يفيد سريع أنواعاً مختلفة من المتاجر"
        text="سيناريوهات توضيحية بأسماء افتراضية، تشرح القيمة اليومية لكل ميزة. ليست آراء عملاء حقيقيين."
      />
      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card glass-card hover-lift" key={item.name}>
            <span className="example-tag">مثال توضيحي</span>
            <p>“{item.quote}”</p>
            <div className="person">
              <span>{item.name.slice(0, 1)}</span>
              <div>
                <strong>{item.name}</strong>
                <small>{item.role}</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
