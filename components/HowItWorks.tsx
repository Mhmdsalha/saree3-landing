import { steps } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-shell">
      <SectionHeader eyebrow="طريقة العمل" title="ابدأ البيع خلال خطوات بسيطة" />
      <div className="steps">
        {steps.map((step, index) => (
          <div className="step-card glass-card" key={step}>
            <span>{index + 1}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}
