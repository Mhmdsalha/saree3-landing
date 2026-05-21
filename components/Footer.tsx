import { Logo } from './ui/Logo'

export function Footer() {
  const footerLinks = [
    { href: '#features', label: 'المميزات' },
    { href: '#download', label: 'التحميل' },
    { href: '#faq', label: 'الأسئلة الشائعة' },
    { href: 'https://wa.me/', label: 'الدعم' },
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
        <span>WhatsApp: قريبًا</span>
        <span>Telegram: قريبًا</span>
      </div>
      <small>© 2026 سريع. جميع الحقوق محفوظة.</small>
    </footer>
  )
}
