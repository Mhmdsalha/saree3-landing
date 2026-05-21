import { CONTACT } from '@/data/contact'

export function SupportSection() {
  return (
    <section id="support" className="section-shell support-section">
      <div className="support-card glass-card">
        <div>
          <span className="eyebrow">الدعم والتواصل</span>
          <h2>تحتاج مساعدة قبل أو بعد التحميل؟</h2>
          <p>تواصل معنا مباشرة عبر واتساب أو تلجرام للاستفسار عن الأسعار، التثبيت، أو اختيار الخطة المناسبة لمتجرك.</p>
        </div>
        <div className="support-actions">
          <a className="support-link whatsapp" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
            <span>واتساب</span>
            <strong>تواصل مع الدعم</strong>
          </a>
          <a className="support-link telegram" href={CONTACT.telegramUrl} target="_blank" rel="noreferrer">
            <span>تلجرام</span>
            <strong>راسلنا على تلجرام</strong>
          </a>
        </div>
      </div>
    </section>
  )
}
