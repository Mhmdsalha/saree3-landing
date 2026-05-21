const kpis = ['إجمالي المبيعات', 'صافي المبيعات', 'أفضل منتج', 'تنبيهات المخزون']
const bars = [
  ['المنتجات الغذائية', '82%', '#f59e0b'],
  ['العناية الشخصية', '58%', '#06b6d4'],
  ['المشروبات', '73%', '#22c55e'],
  ['العروض', '44%', '#8b5cf6'],
]

export function AnalyticsPreview() {
  return (
    <section className="section-shell analytics-section">
      <div>
        <span className="eyebrow">التقارير والتحليلات</span>
        <h2>تقارير تساعدك تفهم شغلك</h2>
        <p>تابع إجمالي المبيعات، صافي المبيعات بعد المرتجعات، أفضل المنتجات، أداء الأقسام، تنبيهات المخزون، وأفضل أوقات البيع.</p>
      </div>
      <div className="analytics-board glass-card">
        <div className="kpi-row">
          {kpis.map((kpi, index) => (
            <div key={kpi}>
              <span>{kpi}</span>
              <strong>{['12.4K', '10.9K', 'قهوة', '8'][index]}</strong>
            </div>
          ))}
        </div>
        <div className="chart-list">
          {bars.map(([label, value, color]) => (
            <div className="chart-row" key={label}>
              <span>{label}</span>
              <div><i style={{ width: value, background: color }} /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
