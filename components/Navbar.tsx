import { navLinks } from '@/data/content'
import { CONTACT } from '@/data/contact'
import { DOWNLOAD } from '@/data/download'
import { Logo } from './ui/Logo'

export function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="سريع">
        <Logo />
      </a>
      <nav aria-label="روابط الصفحة">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a className="text-link" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
          تواصل واتساب
        </a>
        <a className="btn btn-primary" href={DOWNLOAD.url} download>
          تحميل البرنامج
        </a>
      </div>
    </header>
  )
}
