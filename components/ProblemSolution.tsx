import { problems, solutions } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function ProblemSolution() {
  return (
    <section className="section-shell split-section">
      <SectionHeader
        eyebrow="المشكلة والحل"
        title="بدل الفوضى اليومية، خلي البيع والمخزون واضحين"
        text="سريع يجمع أهم عمليات المتجر في نظام واحد بسيط يساعد الكاشير والمدير بدون تعقيد."
      />
      <div className="two-column">
        <div className="glass-card list-card danger">
          <h3>تحديات المتاجر</h3>
          {problems.map((item) => <p key={item}>{item}</p>)}
        </div>
        <div className="glass-card list-card success">
          <h3>كيف سريع يحلها</h3>
          {solutions.map((item) => <p key={item}>{item}</p>)}
        </div>
      </div>
    </section>
  )
}
