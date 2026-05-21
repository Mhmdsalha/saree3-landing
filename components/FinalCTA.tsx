import { DOWNLOAD } from '@/data/download'

export function FinalCTA() {
  return (
    <section className="section-shell final-cta">
      <div className="final-card">
        <span className="eyebrow">ابدأ الآن</span>
        <h2>جاهز تبدأ تنظيم متجرك مع سريع؟</h2>
        <p>حمّل النسخة التجريبية أو تواصل معنا لمعرفة أفضل طريقة لتشغيل سريع في متجرك.</p>
        <div className="hero-actions centered">
          <a className="btn btn-primary" href={DOWNLOAD.url} download>تحميل البرنامج الآن</a>
          <a className="btn btn-light" href="https://wa.me/" target="_blank" rel="noreferrer">تواصل واتساب</a>
        </div>
      </div>
    </section>
  )
}
