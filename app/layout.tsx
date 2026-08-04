import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'
import { SchedulePopup } from '@/components/schedule-popup'
import { HomeContactCta } from '@/components/home-contact-cta'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Codit | Practical Technology Courses in Hisar',
    template: '%s | Codit',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'IT training in Hisar',
    'coding courses in Hisar',
    'full stack development course',
    'web development course',
    'app development course',
    'UI UX design course',
    'data science and AI course',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/',
    siteName: siteConfig.name,
    title: 'Codit | Practical Technology Courses in Hisar',
    description: siteConfig.description,
    images: [{ url: '/images/hero-coding.png', alt: 'Learn technology skills with Codit' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Codit | Practical Technology Courses in Hisar',
    description: siteConfig.description,
    images: ['/images/hero-coding.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'education',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0b1b3b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="overflow-x-clip bg-white antialiased">
        <JsonLd
          data={[
            {
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              '@id': `${siteConfig.url}/#organization`,
              name: siteConfig.name,
              url: siteConfig.url,
              logo: `${siteConfig.url}/images/logo.png`,
              description: siteConfig.description,
              email: siteConfig.email,
              telephone: siteConfig.telephone,
              address: { '@type': 'PostalAddress', ...siteConfig.address },
              sameAs: siteConfig.social,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${siteConfig.url}/#website`,
              url: siteConfig.url,
              name: siteConfig.name,
              description: siteConfig.description,
              publisher: { '@id': `${siteConfig.url}/#organization` },
              inLanguage: 'en-IN',
            },
          ]}
        />
        <Navbar />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <HomeContactCta />
        <Footer />
        <SchedulePopup />
      </body>
    </html>
  )
}
