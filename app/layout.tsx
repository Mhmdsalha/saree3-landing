import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import './globals.css'

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-arabic',
  weight: ['400', '500', '600', '700'],
})

const siteUrl = 'https://saree3pos.vercel.app'
const title = 'Saree3 Pos | نظام نقاط بيع حديث للمتاجر'
const description =
  'Saree3 Pos هو نظام نقاط بيع محلي يساعد المتاجر على إدارة المبيعات، الفواتير، المخزون، المشتريات، المرتجعات، والتقارير بسهولة.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'Saree3 Pos',
  keywords: [
    'نقاط بيع',
    'POS',
    'نظام كاشير',
    'إدارة متجر',
    'إدارة مخزون',
    'سريع',
    'Saree3 Pos',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Saree3 Pos',
    locale: 'ar_PS',
    type: 'website',
    images: [
      {
        url: '/logos/saree-dark.png',
        width: 1200,
        height: 630,
        alt: 'Saree3 Pos logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/logos/saree-dark.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0b1220',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexArabic.variable}>
      <body>{children}</body>
    </html>
  )
}
