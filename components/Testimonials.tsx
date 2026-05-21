import { testimonials } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function Testimonials() {
  return (
    <section className="section-shell testimonials-section">
      <SectionHeader
        eyebrow="آراء المستخدمين"
        title="أصحاب متاجر يختارون البساطة والسرعة"
        text="نماذج آراء توضيحية تساعد الزائر يفهم القيمة اليومية للنظام داخل المتجر."
      />
      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card glass-card hover-lift" key={item.name}>
            <div className="stars" aria-label="تقييم 5 نجوم">★★★★★</div>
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
