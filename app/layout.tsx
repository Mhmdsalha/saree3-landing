import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://saree-pos.vercel.app'),
  title: 'سريع | نظام نقاط بيع حديث للمتاجر',
  description: 'سريع هو نظام نقاط بيع محلي يساعد المتاجر على إدارة المبيعات، الفواتير، المخزون، المشتريات، المرتجعات، والتقارير بسهولة.',
  openGraph: {
    title: 'سريع | نظام نقاط بيع حديث للمتاجر',
    description: 'نظام نقاط بيع محلي سريع وآمن للمتاجر مع كاشير، مخزون، تقارير، ماسح موبايل، Telegram، ونسخ احتياطي.',
    locale: 'ar',
    type: 'website',
    images: ['/logos/saree-dark.png'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
