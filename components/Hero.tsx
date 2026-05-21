import Image from 'next/image'
import { DOWNLOAD } from '@/data/download'
import { Logo } from './ui/Logo'

const badges = ['تجربة مجانية 7 أيام', 'يعمل محليًا داخل المتجر', 'سكان باركود من الموبايل', 'تقارير وتحليلات ذكية']

export function Hero() {
  return (
    <section id="top" className="hero section-shell">
      <div className="hero-copy">
        <div className="hero-logo"><Logo /></div>
        <span className="eyebrow">نظام نقاط بيع محلي للمتاجر</span>
        <h1>سريع — نظام نقاط بيع حديث للمتاجر</h1>
        <p>
          أدر المبيعات، الفواتير، المخزون، المشتريات، المرتجعات، والتقارير من نظام محلي سريع وسهل الاستخدام.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={DOWNLOAD.url} download>
            تحميل نسخة Windows
          </a>
          <a className="btn btn-secondary" href="#features">
            شاهد المميزات
          </a>
        </div>
        <div className="hero-badges">
          {badges.map((badge) => (
            <span key={badge}>{badge}</span>
          ))}
        </div>
      </div>
      <div className="hero-visual" aria-label="معاينة سريع">
        <div className="mock-window glass-card">
          <div className="window-bar"><span /><span /><span /></div>
          <Image src="/screenshots/launcher-real.png" alt="معاينة لانشر سريع" width={1154} height={675} priority />
        </div>
      </div>
    </section>
  )
}
