import { CONTACT } from '@/data/contact'
import { Logo } from './ui/Logo'

export function Footer() {
  const footerLinks = [
    { href: '#features', label: 'المميزات' },
    { href: '#download', label: 'التحميل' },
    { href: '#faq', label: 'الأسئلة الشائعة' },
    { href: CONTACT.whatsappUrl, label: 'الدعم' },
  ]

  return (
    <footer className="footer">
      <div>
        <Logo />
        <p>سريع هو نظام نقاط بيع محلي يساعد أصحاب المتاجر على تنظيم البيع والمخزون والتقارير بثقة وسهولة.</p>
      </div>
      <nav>
        {footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <div className="footer-contact">
        <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">{CONTACT.whatsappLabel}</a>
        <a href={CONTACT.telegramUrl} target="_blank" rel="noreferrer">{CONTACT.telegramLabel}</a>
      </div>
      <small>© 2026 سريع. جميع الحقوق محفوظة.</small>
    </footer>
  )
}
