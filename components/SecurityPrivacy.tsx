const items = [
  'البيانات تبقى داخل جهاز المتجر',
  'النظام يعمل محليًا',
  'صلاحيات للمدير والكاشير',
  'نسخ احتياطي',
  'حماية الترخيص',
  'استعادة حساب المدير عبر Telegram المدير + سؤال الاستعادة',
  'فصل Telegram المدير عن Telegram العملاء',
]

export function SecurityPrivacy() {
  return (
    <section id="security" className="section-shell security-section">
      <div className="security-panel glass-card">
        <span className="eyebrow">الأمان والخصوصية</span>
        <h2>بيانات متجرك تبقى عندك</h2>
        <p>سريع مصمم ليعمل محليًا داخل المتجر، مع صلاحيات واضحة ونسخ احتياطي واستعادة آمنة لحساب المدير.</p>
        <div className="security-grid">
          {items.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>
  )
}
