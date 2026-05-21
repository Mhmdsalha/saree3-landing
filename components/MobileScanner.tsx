export function MobileScanner() {
  return (
    <section className="section-shell highlight-section">
      <div className="highlight-copy">
        <span className="eyebrow">ماسح الموبايل</span>
        <h2>حوّل الموبايل إلى سكانر باركود</h2>
        <p>اربط الموبايل بالكاشير عبر QR وابدأ بمسح المنتجات بسرعة من كاميرا الهاتف داخل شبكة المتجر.</p>
        <ul>
          <li>لا تحتاج جهاز سكانر منفصل</li>
          <li>مناسب للمتاجر الصغيرة والمتوسطة</li>
          <li>يعمل من المتصفح</li>
          <li>اتصال سريع مع الكاشير</li>
          <li>يدعم إعادة الاتصال عند التحديث حسب النظام</li>
        </ul>
      </div>
      <div className="iphone-showcase">
        <div className="iphone-17-frame" aria-label="معاينة ماسح الموبايل داخل آيفون">
          <span className="iphone-side-button left" aria-hidden="true" />
          <span className="iphone-side-button right" aria-hidden="true" />
          <div className="iphone-dynamic-island" aria-hidden="true" />
          <div className="iphone-screen">
            <img src="/screenshots/mobile-scanner-real.jpg" alt="ماسح الموبايل في سريع" />
          </div>
        </div>
      </div>
    </section>
  )
}
