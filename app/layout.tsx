import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'
import { getCourses } from '@/lib/sanity-content'
import { SiteShell } from '@/components/site-shell'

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const courseNames = (await getCourses()).map((course) => course.title)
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
        <SiteShell courseNames={courseNames}>{children}</SiteShell>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
