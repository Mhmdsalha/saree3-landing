import Image from 'next/image'

export function LauncherSection() {
  return (
    <section className="section-shell launcher-section">
      <div>
        <span className="eyebrow">لانشر سريع</span>
        <h2>لانشر خاص لإدارة تشغيل النظام</h2>
        <p>من مكان واحد يمكنك تشغيل السيرفر، فتح نظام الويب، نسخ رابط العميل، متابعة الترخيص، Telegram، النسخ الاحتياطي، الدعم الفني، وبيانات المتجر.</p>
      </div>
      <div className="launcher-preview glass-card">
        <Image src="/screenshots/launcher-real.png" alt="لانشر سريع" width={1154} height={675} />
      </div>
    </section>
  )
}
