import { trustBadges } from '@/data/content'

export function TrustBadges() {
  return (
    <section className="trust-strip section-shell" aria-label="مميزات سريعة">
      {trustBadges.map((badge) => (
        <div className="trust-item" key={badge}>
          <span className="mini-mark" />
          <strong>{badge}</strong>
        </div>
      ))}
    </section>
  )
}
