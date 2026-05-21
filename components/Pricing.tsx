import { pricing } from '@/data/content'
import { CONTACT } from '@/data/contact'
import { SectionHeader } from './ui/SectionHeader'

export function Pricing() {
  return (
    <section id="pricing" className="section-shell">
      <SectionHeader
        eyebrow="التجربة والأسعار"
        title="ابدأ بتجربة مجانية ثم اختر المناسب"
        text="إذا لم تكن الأسعار النهائية ظاهرة، تواصل معنا لمعرفة السعر المناسب لمتجرك."
      />
      <div className="pricing-grid">
        {pricing.map(([title, price, text]) => (
          <article className="pricing-card glass-card hover-lift" key={title}>
            <h3>{title}</h3>
            <strong>{price}</strong>
            <p>{text}</p>
            <a className="btn btn-secondary" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">اطلب السعر عبر واتساب</a>
          </article>
        ))}
      </div>
    </section>
  )
}
