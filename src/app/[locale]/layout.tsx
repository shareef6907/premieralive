import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Script from 'next/script'
import { GOOGLE_ADS_ID } from '@/config/analytics'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SmoothScroll from '@/components/SmoothScroll'
import CursorGlow from '@/components/CursorGlow'
import ContactMeasurement from '@/components/ContactMeasurement'
import FloatingContact from '@/components/FloatingContact'
import { brand } from '@/config/brand'
import { IMAGES } from '@/config/media'

const locales = ['en', 'ar']

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const title = isArabic
    ? 'بريمييرا لايف | شركة إنتاج أفلام في السعودية'
    : 'Premiera Live | Film Production Company in Saudi Arabia'
  const desc = isArabic
    ? 'ننتج الأفلام التجارية وأفلام الشركات والوثائقيات والرسوم المتحركة من الخبر لعملاء في أنحاء السعودية — مع التصوير الاحترافي وتصميم المواقع والمنصات الرقمية.'
    : 'Film production in Al Khobar, Saudi Arabia: commercial films, corporate videos, documentaries, photography, animation and web design.'

  return {
    title,
    description: desc,
    alternates: {
      canonical: `https://www.premieralive.com/${locale}`,
      languages: {
        'en-SA': 'https://www.premieralive.com/en',
        'ar-SA': 'https://www.premieralive.com/ar',
        'x-default': 'https://www.premieralive.com/en',
      },
    },
    openGraph: {
      title,
      description: desc,
      url: `https://www.premieralive.com/${locale}`,
      siteName: brand.name,
      locale: isArabic ? 'ar_SA' : 'en_SA',
      type: 'website',
      images: [
        {
          url: IMAGES.ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: desc,
    },
    robots: {
      index: brand.siteIndexable,
      follow: brand.siteIndexable,
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!locales.includes(locale)) notFound()

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
            if (['www.premieralive.com', 'premieralive.com'].includes(window.location.hostname)) {
              gtag('config', 'AW-18244169596');
            }
          `}
        </Script>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://www.premieralive.com/#organization',
                  name: 'Premiera Live',
                  alternateName: 'بريمييرا لايف',
                  url: 'https://www.premieralive.com',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://www.premieralive.com/icon-512.png',
                    width: 512,
                    height: 512,
                  },
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Al Khobar',
                    addressLocality: 'Al Khobar',
                    addressRegion: 'Eastern Province',
                    addressCountry: 'SA',
                  },
                  areaServed: {
                    '@type': 'Country',
                    name: 'Saudi Arabia',
                  },
                  foundingDate: '2026',
                  telephone: '+966 50 044 0235',
                  email: 'ceo@premieralive.com',
                  sameAs: [],
                  description:
                    locale === 'ar'
                      ? 'شركة إنتاج أفلام في الخبر تعمل في أرجاء السعودية.'
                      : 'A film production company in Al Khobar producing across Saudi Arabia.',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.premieralive.com/#website',
                  url: 'https://www.premieralive.com',
                  name: 'Premiera Live',
                  publisher: { '@id': 'https://www.premieralive.com/#organization' },
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: {
                      '@type': 'EntryPoint',
                      urlTemplate:
                        'https://www.premieralive.com/en/services?q={search_term_string}',
                    },
                    'query-input': 'required name=search_term_string',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        {/*
         * overflow-x: hidden clips site-wide mobile overflow (AR +113px, EN +233px at 375px).
         * NOTE: this breaks position:sticky on any descendant. Hero.tsx and ScrollScrubHero.tsx
         * both use position:sticky and are currently unimported. If either is reinstated, this rule
         * must be reworked — overflow-x:hidden on an ancestor silently disables sticky behaviour.
         */}
        <div id="__page-wrapper" style={{ width: '100%', overflowX: 'hidden' }}>
          <NextIntlClientProvider messages={messages}>
            <SmoothScroll>
              <CursorGlow />
              <Nav />
              <main>{children}</main>
              <Footer />
            </SmoothScroll>
          </NextIntlClientProvider>
          <ContactMeasurement />
          <FloatingContact />
        </div>
      </body>
    </html>
  )
}
