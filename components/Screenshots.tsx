import Image from 'next/image'
import { screenshots } from '@/data/content'
import { SectionHeader } from './ui/SectionHeader'

export function Screenshots() {
  return (
    <section id="screenshots" className="section-shell">
      <SectionHeader
        eyebrow="صور النظام"
        title="صور حقيقية من البرنامج"
        text="لقطات من متجر تجريبي فيه 300 منتج و120 يوماً من المبيعات، تبدأ بميزات الذكاء الاصطناعي والتقارير الجديدة."
      />
      <div className="screens-grid">
        {screenshots.map((shot, index) => (
          <figure className={`screenshot-card glass-card hover-lift${'wide' in shot ? ' screenshot-wide' : ''}`} key={shot.title}>
            <div className="shot-frame">
              <Image src={shot.src} alt={shot.title} width={shot.width} height={shot.height} sizes={index === 0 || 'wide' in shot ? "(max-width: 1240px) 100vw, 1200px" : "(max-width: 1020px) 100vw, 600px"} />
            </div>
            <figcaption>
              <strong>
                {shot.title}
                {'tag' in shot ? <em className="shot-tag">{shot.tag}</em> : null}
              </strong>
              <span>{shot.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
