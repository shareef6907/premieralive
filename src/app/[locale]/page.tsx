import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { IMAGES } from '@/config/media'
import HeroSection from '@/components/sections/HeroSection'
import BrandMarqueeSection from '@/components/sections/BrandMarqueeSection'
import IdentitySection from '@/components/sections/IdentitySection'
import IntroSection from '@/components/sections/IntroSection'
import FeaturedProductionsSection from '@/components/sections/FeaturedProductionsSection'
import DivisionsSection from '@/components/sections/DivisionsSection'
import GrowthSystemSection from '@/components/sections/GrowthSystemSection'
import WhyBothSection from '@/components/sections/WhyBothSection'
import WhyPremieraSection from '@/components/sections/WhyPremieraSection'
import FounderLetterSection from '@/components/sections/FounderLetterSection'
import FinalCTASection from '@/components/sections/FinalCTASection'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const domain = 'https://www.premieralive.com'
  const canonical = `${domain}/${locale}`

  return {
    title: isArabic
      ? 'شركة إنتاج أفلام في السعودية | بريمييرا لايف'
      : 'Film Production Company in Saudi Arabia | Premiera Live',
    description: isArabic
      ? 'بريمييرا لايف شركة إنتاج سينمائي وبث مباشر من مقرها في الخبر. ننتج الأفلام التجارية وأفلام الشركات والوثائقيات والبث متعدد الكاميرات والفعاليات المباشرة.'
      : 'Premiera Live is a live streaming and film production company in Al Khobar, Saudi Arabia — commercial films, corporate videos, and live broadcasts.',
    alternates: {
      canonical,
      languages: {
        'en-SA': `${domain}/en`,
        'ar-SA': `${domain}/ar`,
        'x-default': `${domain}/en`,
      },
    },
    openGraph: {
      title: isArabic
        ? 'شركة إنتاج أفلام في السعودية | بريمييرا لايف'
        : 'Film Production Company in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'بريمييرا لايف شركة إنتاج سينمائي وبث مباشر من مقرها في الخبر بالسعودية.'
        : 'Premiera Live is a live streaming and film production company in Al Khobar producing across Saudi Arabia.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
      type: 'website',
      images: [
        {
          url: IMAGES.ogImage,
          width: 1200,
          height: 630,
          alt: isArabic
            ? 'شركة إنتاج أفلام في السعودية | بريمييرا لايف'
            : 'Film Production Company in Saudi Arabia | Premiera Live',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'شركة إنتاج أفلام في السعودية | بريمييرا لايف'
        : 'Film Production Company in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'بريمييرا لايف شركة إنتاج سينمائي وبث مباشر من مقرها في الخبر بالسعودية.'
        : 'Premiera Live is a live streaming and film production company in Al Khobar producing across Saudi Arabia.',
      images: [IMAGES.ogImage],
    },
  }
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <HeroSection />
      <BrandMarqueeSection />
      <IdentitySection />
      <IntroSection />
      <FeaturedProductionsSection />
      <section style={{padding: 'clamp(36px,6vw,88px) 6vw', textAlign: 'center'}}>
        <h2 style={{fontSize:'clamp(30px,4vw,52px)',fontFamily:'var(--font-display)'}}>
          {locale === 'ar' ? 'أين نصوّر في السعودية؟' : 'Where we film in Saudi Arabia'}
        </h2>
        <p style={{margin:'16px auto 26px',maxWidth:680}}>
          {locale === 'ar' ? 'ننطلق من الخبر لتصوير أفلام الشركات والوثائقيات والفعاليات في مدن المملكة.' : 'Based in Al Khobar, we travel across Saudi Arabia for corporate films, documentaries and events.'}
        </p>
        <nav aria-label={locale === 'ar' ? 'مدن التصوير' : 'Filming locations'} style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'12px 26px'}}>
          {[["khobar","Al Khobar","الخبر"],["riyadh","Riyadh","الرياض"],["jeddah","Jeddah","جدة"],["dammam","Dammam","الدمام"],["jubail","Jubail","الجبيل"],["makkah","Makkah","مكة المكرمة"],["madinah","Madinah","المدينة المنورة"],["tabuk","Tabuk","تبوك"],["abha","Abha","أبها"]].map(([slug,en,ar]) =>
            <a key={slug} style={{color:'var(--color-gold)', padding:'10px 0',textDecoration:'underline',textUnderlineOffset:5}} href={`/${locale}/film-production-company-${slug}`}>{locale === 'ar' ? ar : en}</a>
          )}
        </nav>
      </section>
      <DivisionsSection />
      <GrowthSystemSection id="process" />
      <WhyBothSection />
      <WhyPremieraSection />
      <FounderLetterSection />
      <FinalCTASection />
    </>
  )
}
