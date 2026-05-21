import { faqs } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function FAQ() {
  return (
    <section id="faq" className="section-shell faq-section">
      <SectionHeader eyebrow="الأسئلة الشائعة" title="إجابات سريعة قبل التحميل" />
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details className="faq-item glass-card" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
