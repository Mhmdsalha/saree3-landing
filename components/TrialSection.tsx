import { DOWNLOAD } from '@/data/download'

export function TrialSection() {
  return (
    <section className="section-shell trial-section">
      <div className="trial-card">
        <div>
          <span className="eyebrow">تجربة مجانية كاملة</span>
          <h2>جرّب سريع 7 أيام بدون التزام</h2>
          <p>ابدأ بتجربة كاملة للنظام على جهاز المتجر، اختبر الكاشير والمخزون والتقارير واللانشر قبل قرار الاشتراك.</p>
        </div>
        <div className="trial-points">
          <span>كل المميزات الأساسية</span>
          <span>إعداد أولي كامل</span>
          <span>تشغيل محلي داخل المتجر</span>
          <span>تفعيل لاحق عند انتهاء التجربة</span>
        </div>
        <a className="btn btn-primary" href={DOWNLOAD.url} download>
          تحميل التجربة المجانية
        </a>
      </div>
    </section>
  )
}
