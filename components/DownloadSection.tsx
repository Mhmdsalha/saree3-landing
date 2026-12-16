import { DOWNLOAD } from '@/data/download'

export function DownloadSection() {
  return (
    <section id="download" className="section-shell download-section">
      <div className="download-card glass-card">
        <div>
          <span className="eyebrow">التحميل</span>
          <h2>حمّل سريع لنظام Windows</h2>
          <p>نسخة جاهزة للتثبيت على جهاز المتجر، فيها متجر تجريبي تقدر تعبّيه وتجرّب عليه أسئلة الذكاء الاصطناعي. يبدأ التحميل فقط عند الضغط على الزر.</p>
          <div className="download-meta">
            <span>الإصدار: {DOWNLOAD.version}</span>
            <span>الحجم: {DOWNLOAD.size}</span>
            <span>النظام: {DOWNLOAD.platform}</span>
            <span>النوع: {DOWNLOAD.fileType}</span>
            <span>آخر تحديث: {DOWNLOAD.updatedAt}</span>
          </div>
          <a className="btn btn-primary btn-large" href={DOWNLOAD.url}>تحميل نسخة Windows</a>
          <a className="text-link release-link" href={DOWNLOAD.releaseUrl} target="_blank" rel="noreferrer">ملاحظات الإصدار وبصمة الملف</a>
        </div>
        <div className="install-steps">
          <h3>خطوات التثبيت</h3>
          <ol>
            <li>حمّل ملف التثبيت</li>
            <li>شغّله واتبع خطوات التثبيت</li>
            <li>أكمل الإعداد الأولي</li>
          </ol>
          <p className="warning-note">قد يظهر تحذير Windows SmartScreen في النسخ التجريبية غير الموقعة. إذا حصلت على البرنامج من الموقع الرسمي، اضغط More info ثم Run anyway.</p>
        </div>
      </div>
    </section>
  )
}
