import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import PlatformCard from '@/components/PlatformCard'
import RelatedServiceLink from '@/components/RelatedServiceLink'
import { MEDIA_BASE } from '@/config/media'
import { SERVICES } from '@/config/services'
import ContactActions from '@/components/ContactActions'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const domain = 'https://www.premieralive.com'
  const canonical = `${domain}/${locale}/digital`
  return {
    title: isArabic ? 'المنصات الرقمية | بريمييرا لايف' : 'Digital Platforms | Premiera Live',
    description: isArabic
      ? 'برمجيات حقيقية بنيناها ونشغّلها — منصات تدير أعمالًا في أنحاء الخليج.'
      : 'Real software we built and operate — platforms that run businesses across the Gulf.',
    openGraph: {
      title: isArabic ? 'المنصات الرقمية | بريمييرا لايف' : 'Digital Platforms | Premiera Live',
      description: isArabic
        ? 'برمجيات حقيقية بنيناها ونشغّلها — منصات تدير أعمالًا في أنحاء الخليج.'
        : 'Real software we built and operate — platforms that run businesses across the Gulf.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
      images: [{ url: `${MEDIA_BASE}/homepage-photos/og-image.jpg`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic ? 'المنصات الرقمية | بريمييرا لايف' : 'Digital Platforms | Premiera Live',
      description: isArabic
        ? 'برمجيات حقيقية بنيناها ونشغّلها — منصات تدير أعمالًا في أنحاء الخليج.'
        : 'Real software we built and operate — platforms that run businesses across the Gulf.',
    },
    alternates: {
      canonical,
      languages: {
        'en-SA': `${domain}/en/digital`,
        'ar-SA': `${domain}/ar/digital`,
        'x-default': `${domain}/en/digital`,
      },
    },
  }
}

// 8 platforms — copy from Shareef verbatim
const PLATFORMS = [
  {
    id: 'film-production-bahrain',
    nameEn: 'FilmProductionBahrain.com',
    nameAr: 'FilmProductionBahrain.com',
    url: 'https://filmproductionbahrain.com',
    imageKey: 'filmproductionbahrain.com',
    descEn: 'Film production portfolio and enquiry platform — designed, built, and maintained in-house.',
    descAr: 'نعرض أعمال الإنتاج السينمائي ونستقبل الطلبات عبر منصة بنيناها بالكامل.',
  },
  {
    id: 'bahrain-nights',
    nameEn: 'BahrainNights.com',
    nameAr: 'BahrainNights.com',
    url: 'https://bahrainnights.com',
    imageKey: 'bahrainnights.com',
    descEn: 'Venue and event discovery for Bahrain — thousands of listings, automated event ingestion, newsletters, and partner booking. Built and operated by us.',
    descAr: 'نشغّل منصة اكتشاف الأماكن والفعاليات في البحرين — آلاف القوائم، وإدخال آلي للفعاليات، ونشرة بريدية، وحجز عبر الشركاء.',
  },
  {
    id: 'events-bahrain',
    nameEn: 'EventsBahrain.com',
    nameAr: 'EventsBahrain.com',
    url: 'https://eventsbahrain.com',
    imageKey: 'eventsbahrain.com',
    descEn: 'Event listings and discovery, running on the same platform infrastructure we build for clients.',
    descAr: 'ندرج فعاليات البحرين ونتيح اكتشافها على البنية نفسها التي نبنيها لعملائنا.',
  },
  {
    id: 'student-photos',
    nameEn: 'StudentPhotos.com',
    nameAr: 'StudentPhotos.com',
    url: 'https://studentphotos.com',
    imageKey: 'studentphotos.com',
    descEn: 'School photography sales platform — private galleries per student, online ordering, local payment gateway, and automated watermarking.',
    descAr: 'نبيع صور المدارس عبر منصة كاملة: معارض خاصة لكل طالب، وطلب إلكتروني، وبوابة دفع محلية، وعلامة مائية آلية.',
  },
  {
    id: 'podcast-bahrain',
    nameEn: 'PodcastBahrain.com',
    nameAr: 'PodcastBahrain.com',
    url: 'https://podcastbahrain.com',
    imageKey: 'podcastbahrain.com',
    descEn: 'Podcast production booking and showcase platform.',
    descAr: 'نتيح حجز إنتاج البودكاست وعرض الأعمال عبر منصة بنيناها.',
  },
  {
    id: 'videography-bahrain',
    nameEn: 'VideographyBahrain.com',
    nameAr: 'VideographyBahrain.com',
    url: 'https://videographybahrain.com',
    imageKey: 'videographybahrain.com',
    descEn: 'Videography portfolio and enquiry platform.',
    descAr: 'نعرض أعمال التصوير ونستقبل الطلبات عبر منصة مخصصة.',
  },
  {
    id: 'cinematic-web-works',
    nameEn: 'CinematicWebWorks.com',
    nameAr: 'CinematicWebWorks.com',
    url: 'https://cinematicwebworks.com',
    imageKey: 'cinematicwebworks.com',
    descEn: 'Our enterprise web development arm — the team behind the platforms on this page.',
    descAr: 'نطوّر أنظمة المؤسسات — وهذا الفريق نفسه بنى المنصات المعروضة هنا.',
  },
  {
    id: 'property-coorg',
    nameEn: 'PropertyCoorg.com',
    nameAr: 'PropertyCoorg.com',
    url: 'https://propertycoorg.com',
    imageKey: 'propertycoorg.com',
    descEn: 'Property listings platform for the Coorg region in India.',
    descAr: 'ندرج العقارات في منطقة كورغ بالهند عبر منصة بنيناها.',
  },
]

export default async function DigitalPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: urlLocale } = await params
  setRequestLocale(urlLocale)
  const isArabic = urlLocale === 'ar'

  return (
    <>
      {/* Breadcrumb */}
      <div style={{
        maxWidth: '80rem', margin: '0 auto',
        padding: '5rem clamp(1.25rem, 5vw, 4rem) 1.25rem',
        display: 'flex', gap: '0.5rem', alignItems: 'center',
        fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
        color: 'var(--color-text-faint)',
        direction: isArabic ? 'rtl' : 'ltr',
      }}>
        <Link href={`/${urlLocale}`} style={{ color: 'inherit', textDecoration: 'none' }}>
          {isArabic ? 'الرئيسية' : 'Home'}
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--color-text-dim)' }}>
          {isArabic ? 'رقمي' : 'Digital'}
        </span>
      </div>

      {/* Page header */}
      <section style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.25rem, 5vw, 4rem) clamp(3rem, 5vw, 4rem)',
        maxWidth: '80rem', margin: '0 auto',
        textAlign: 'center',
      }}>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? 'التجارب الرقمية' : 'DIGITAL EXPERIENCES'}
        </p>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          color: 'var(--color-text)', lineHeight: 1.0,
          letterSpacing: '0.01em', marginBottom: '1.5rem',
        }}>
          {isArabic ? 'من المنصات التي بنيناها' : 'Some of the Platforms we Built'}
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.7,
          maxWidth: '520px', margin: '0 auto',
        }}>
          {isArabic
            ? 'برمجيات حقيقية، بنيناها ونشغّلها فريق بريمييرا لايف — ليست تصاميمAgency.'
            : 'Real software, built and operated by Premiera Live — not agency mockups.'}
        </p>
      </section>

      {/* Platform cards */}
      <section style={{
        padding: '0 clamp(1.25rem, 5vw, 4rem) clamp(6rem, 10vw, 10rem)',
        maxWidth: '80rem', margin: '0 auto',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {PLATFORMS.map((platform) => (
            <PlatformCard
              key={platform.id}
              href={platform.url}
              imageSlot={
                <img
                  src={`${MEDIA_BASE}/Digital/${platform.imageKey}.png`}
                  alt={platform.nameEn}
                  style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
                />
              }
              name={isArabic ? platform.nameAr : platform.nameEn}
              description={isArabic ? platform.descAr : platform.descEn}
              linkLabel={isArabic ? 'زيارة المنصة ←' : 'Visit Platform →'}
              isArabic={isArabic}
            />
          ))}
        </div>
      </section>

      {/* Explore our digital services */}
      <section style={{
        background: 'var(--color-bg-elevated)',
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.25rem, 5vw, 4rem)',
      }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', textAlign: 'center' }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 500,
            fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--color-gold)',
            marginBottom: '1.5rem',
          }}>
            {isArabic ? 'الخدمات الرقمية' : 'DIGITAL SERVICES'}
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            color: 'var(--color-text)', lineHeight: 1.1,
            letterSpacing: '0.01em', marginBottom: '3rem',
          }}>
            {isArabic ? 'منصات وبرمجيات حسب احتياجك' : 'Platforms and software, built around your need'}
          </h2>
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '1rem',
            justifyContent: 'center',
          }}>
            {SERVICES
              .filter((s) => s.division === 'digital')
              .map((service) => {
                const name = isArabic ? service.nameAr : service.nameEn
                const relHref =
                  service.slug === 'podcast-filming-saudi-arabia'
                    ? `/${urlLocale}/podcast-production-saudi-arabia`
                    : `/${urlLocale}/services/${service.slug}`
                return (
                  <RelatedServiceLink key={service.slug} href={relHref}>
                    {name}
                  </RelatedServiceLink>
                )
              })}
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-real-estate-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للعقار' : 'AI websites for real estate'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-clinics-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للعيادات' : 'AI websites for clinics'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-restaurants-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للمطاعم' : 'AI websites for restaurants'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-ecommerce-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للمتاجر الإلكترونية' : 'AI websites for e-commerce'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-industrial-suppliers-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لموردي الصناعة' : 'AI websites for industrial suppliers'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-hotels-hospitality-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للفنادق والضيافة' : 'AI websites for hotels and hospitality'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-law-firms-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لمكاتب المحاماة' : 'AI websites for law firms'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-government-suppliers-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لموردي الجهات الحكومية' : 'AI websites for government suppliers'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-schools-education-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للمدارس' : 'AI websites for schools'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-construction-companies-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للمقاولين' : 'AI websites for construction companies'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-accounting-firms-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لشركات المحاسبة' : 'AI websites for accounting firms'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-insurance-companies-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لشركات التأمين' : 'AI websites for insurance companies'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-recruitment-agencies-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لشركات التوظيف' : 'AI websites for recruitment agencies'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-logistics-freight-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات' : 'AI websites for logistics and freight companies'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-automotive-dealers-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي لوكالات السيارات' : 'AI websites for car dealerships'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-home-services-saudi-arabia`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للخدمات المنزلية' : 'AI websites for home services'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/ai-websites-for-riyadh`}
            >
              {isArabic ? 'مواقع الذكاء الاصطناعي للرياض' : 'AI websites for Riyadh'}
            </RelatedServiceLink>
            <RelatedServiceLink
              href={`/${urlLocale}/how-ai-changes-website-projects`}
            >
              {isArabic ? 'كيف يغيّر الذكاء الاصطناعي مشاريع المواقع' : 'How AI changes website projects'}
            </RelatedServiceLink>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.25rem, 5vw, 4rem)',
        background: 'var(--color-bg-elevated)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            color: 'var(--color-text)', lineHeight: 1.0,
            letterSpacing: '0.01em', marginBottom: '2rem',
          }}>
            {isArabic ? 'هل تريد منصة مثل هذه؟' : 'READY TO BUILD YOUR PLATFORM?'}
          </h2>
          <ContactActions />
        </div>
      </section>
    </>
  )
}
