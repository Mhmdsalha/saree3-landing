import Image from 'next/image'
import { screenshots } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function Screenshots() {
  return (
    <section id="screenshots" className="section-shell">
      <SectionHeader
        eyebrow="صور النظام"
        title="واجهة واضحة من أول تشغيل"
        text="هذه المعاينات مأخوذة من تصميم سريع ويمكن استبدالها لاحقًا بصور إنتاجية من مجلد public/screenshots."
      />
      <div className="screens-grid">
        {screenshots.map((shot) => (
          <figure className={`screenshot-card screenshot-${shot.variant} glass-card hover-lift`} key={shot.title}>
            <div className="shot-frame">
              <Image src={shot.src} alt={shot.title} width={1200} height={675} />
            </div>
            <figcaption>
              <strong>{shot.title}</strong>
              <span>{shot.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
