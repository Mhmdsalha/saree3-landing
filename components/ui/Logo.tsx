import Image from 'next/image'

export function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? '/logos/saree-light.png' : '/logos/saree-dark.png'}
      alt="سريع"
      width={220}
      height={84}
      priority
      className={`brand-logo ${className}`}
    />
  )
}
