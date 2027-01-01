import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'
import ServiceCard from '@/components/ServiceCard'
import { SERVICES } from '@/config/services'
import type { ServiceSlug } from '@/config/services'

const CINEMATIC_SLUGS = SERVICES.slice(0, 8).map((s) => s.slug as ServiceSlug)

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const domain = 'https://www.premieralive.com'
  const canonical = `${domain}/${locale}/film-production-company-saudi-arabia`
  return {
    title: isArabic
      ? 'شركة إنتاج أفلام وبث مباشر في السعودية | بريمييرا لايف'
      : 'Film Production Company in Saudi Arabia | Premiera Live',
    description: isArabic
      ? 'بريمييرا لايف شركة إنتاج أفلام وبث مباشر في الخبر. ننتج الأفلام التجارية وأفلام الشركات والوثائقيات والتصوير والبث متعدد الكاميرات في أنحاء السعودية.'
      : 'Premiera Live is a film production company in Al Khobar — commercial films, corporate videos, documentaries, and multi-camera live broadcasts.',
    alternates: {
      canonical,
      languages: {
        'en-SA': `${domain}/en/film-production-company-saudi-arabia`,
        'ar-SA': `${domain}/ar/film-production-company-saudi-arabia`,
        'x-default': `${domain}/en/film-production-company-saudi-arabia`,
      },
    },
    openGraph: {
      title: isArabic
        ? 'شركة إنتاج أفلام وبث مباشر في السعودية | بريمييرا لايف'
        : 'Film Production Company in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'بريمييرا لايف شركة إنتاج أفلام وبث مباشر في الخبر. ننتج الأفلام التجارية وأفلام الشركات والوثائقيات والتصوير والبث متعدد الكاميرات في أنحاء السعودية.'
        : 'Premiera Live is a film production company in Al Khobar offering live streaming, multi-camera broadcasts, commercial films, corporate videos, documentaries, photography, and animation across Saudi Arabia.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'شركة إنتاج أفلام وبث مباشر في السعودية | بريمييرا لايف'
        : 'Film Production Company in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'بريمييرا لايف شركة إنتاج أفلام وبث مباشر في الخبر. ننتج الأفلام التجارية وأفلام الشركات والوثائقيات والتصوير والبث متعدد الكاميرات في أنحاء السعودية.'
        : 'Premiera Live is a film production company in Al Khobar offering live streaming, multi-camera broadcasts, commercial films, corporate videos, documentaries, photography, and animation across Saudi Arabia.',
    },
  }
}

export default async function FilmProductionPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerstoneLabel = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'Film Production Company in Saudi Arabia'
  const h1En = 'Film Production Company in Saudi Arabia'
  const h1Ar = 'شركة إنتاج أفلام في السعودية'
  const heroEn = "Premiera Live is a film production company based in Al Khobar, Saudi Arabia. We make company profiles, industrial documentaries, commercials and event films. Tell us who needs to see your film and where it will be shown so we can recommend a format, crew and shooting schedule."
  const heroAr = "تتخذ بريمييرا لايف من الخبر مقراً لإنتاج أفلام الشركات والوثائقيات الصناعية والإعلانات وتغطية الفعاليات في السعودية. أخبرنا بمن سيشاهد الفيلم وأين سيُعرض لنقترح أسلوب التصوير وحجم الفريق والجدول المناسب."
  const produceHeadingEn = 'What we produce'
  const produceHeadingAr = 'ما الذي ننتجه'
  const whyHeadingEn = "What should go in a production brief?"
  const whyHeadingAr = "ماذا نحتاج لإعداد عرض السعر؟"
  const whyEn = "For a company profile, send the names of the people available for interviews and the sites we can show. For a factory film, flag restricted areas, safety induction times and production stages that happen only once per shift. For exhibitions, share the stand number, demonstration schedule and the time you need the first edited clips. Confirm whether you need Arabic or English narration, subtitles and vertical edits as well as the main film."
  const whyAr = "لفيلم تعريفي، حدّد المتحدثين والمواقع المتاحة للتصوير. ولتصوير مصنع، اذكر المناطق المحظورة ومواعيد تعليمات السلامة ومراحل التشغيل التي لا تتكرر خلال الوردية. وللمعارض، أرسل رقم الجناح ومواعيد العروض ووقت تسليم أول مقطع. حدّد أيضاً لغة التعليق الصوتي وحاجتك إلى ترجمة أو نسخ عمودية للمنصات الاجتماعية."
  const citiesHeadingEn = 'Where we film'
  const citiesHeadingAr = 'أين نصوّر'
  const citiesEn = "We are the Eastern Province's local production company — Al Khobar, Dammam, Dhahran, and Jubail are home ground, with no travel premium and no imported crews. We also produce across Riyadh, Jeddah, and the wider Kingdom, and our team has filmed throughout the Gulf for over fifteen years."
  const citiesAr = 'نعمل من الخبر بوصفنا شركة الإنتاج المحلية للمنطقة الشرقية — الخبر والدمام والظهران والجبيل أرضنا، بلا رسوم سفر وبلا طواقم مستوردة. وننتج أيضًا في الرياض وجدة وبقية مناطق المملكة، وقد صوّر فريقنا في أنحاء الخليج لأكثر من خمسة عشر عامًا.'
  const processHeadingEn = 'How a production runs'
  const processHeadingAr = 'كيف يسير الإنتاج'
  const gearHeadingEn = 'What we shoot on'
  const gearHeadingAr = 'بماذا نصوّر'
  const gearEn = 'Full-frame 4K cinema cameras with prime lenses, professional lighting, dedicated audio, and live multi-camera switching for events and podcasts. A consistent camera body across the kit — and enough of it to field four-camera shoots without renting a single body.'
  const gearAr = 'نصوّر بكاميرات سينمائية كاملة الإطار بدقة 4K وعدسات برايم وإضاءة احترافية وصوت مخصص وتبديل مباشر متعدد الكاميرات للفعاليات والبودكاست. الكاميرات متجانسة عبر كامل الطقم — وبعدد يكفي لتشغيل تصوير بأربع كاميرات دون استئجار كاميرا واحدة.'
  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const ctaLabel = isArabic ? 'اتصل بنا للنقاش' : 'Call to Discuss'

  const processSteps = [
    {
      en: 'Discovery call',
      ar: 'مكالمة تعريفية',
      descEn: 'We map your goal, audience, and where the film will be used.',
      descAr: 'نحدد هدفك وجمهورك وأين سيُستخدم الفيلم.',
    },
    {
      en: 'Treatment and plan',
      ar: 'المعالجة والخطة',
      descEn: 'Script, shot list, locations, and schedule, approved by you before anything rolls.',
      descAr: 'سيناريو وقائمة لقطات ومواقع وجدول، توافق عليها قبل أن يبدأ أي تصوير.',
    },
    {
      en: 'Production day',
      ar: 'يوم الإنتاج',
      descEn: 'Our crew arrives with cameras, lighting, and sound. Your team focuses on being on camera, not running logistics.',
      descAr: 'يصل طاقمنا بالكاميرات والإضاءة والصوت. يركّز فريقك على الظهور أمام الكاميرا لا على إدارة اللوجستيات.',
    },
    {
      en: 'Post-production',
      ar: 'ما بعد الإنتاج',
      descEn: 'Edit, colour grade, sound mix, and graphics, in-house.',
      descAr: 'مونتاج وتصحيح ألوان ومزج صوت وجرافيك، داخليًا.',
    },
    {
      en: 'Delivery',
      ar: 'التسليم',
      descEn: 'Final films in every format your channels need, with the raw footage available on request.',
      descAr: 'أفلام نهائية بكل الصيغ التي تحتاجها قنواتك، مع إتاحة المواد الخام عند الطلب.',
    },
  ]

  const faqData = [
    {
      qEn: 'Do you film outside Al Khobar?',
      aEn: 'Yes — across the Eastern Province, Riyadh, Jeddah, and the whole Kingdom. Our crews travel with full equipment.',
      qAr: 'هل تصوّرون خارج الخبر؟',
      aAr: 'نعم — في أنحاء المنطقة الشرقية والرياض وجدة والمملكة كلها. تنتقل طواقمنا بكامل المعدات.',
    },
    {
      qEn: 'Do you handle the full production or only filming?',
      aEn: 'The full chain — concept, script, filming, edit, colour, sound, and delivery, all in-house.',
      qAr: 'هل تتولون الإنتاج كاملًا أم التصوير فقط؟',
      aAr: 'السلسلة كاملة — الفكرة والسيناريو والتصوير والمونتاج والألوان والصوت والتسليم، كل ذلك داخليًا.',
    },
    {
      qEn: 'How far in advance should we book?',
      aEn: 'Two weeks is comfortable for most corporate shoots; larger campaigns need more. Urgent timelines are sometimes possible — ask.',
      qAr: 'قبل كم يجب أن نحجز؟',
      aAr: 'يكفي أسبوعان لمعظم تصوير الشركات؛ وتحتاج الحملات الأكبر وقتًا أطول. تتاح أحيانًا جداول عاجلة — اسألنا.',
    },
    {
      qEn: 'Do we own the footage?',
      aEn: 'Yes. Final films are yours, and raw footage is available on request.',
      qAr: 'هل نملك المواد المصوّرة؟',
      aAr: 'نعم. الأفلام النهائية ملك لك، والمواد الخام متاحة عند الطلب.',
    },
    {
      qEn: 'Can you film in Arabic and English?',
      aEn: 'Yes — bilingual productions are our normal, from scripting to subtitles, written natively in both.',
      qAr: 'هل تصوّرون بالعربية والإنجليزية؟',
      aAr: 'نعم — الإنتاج ثنائي اللغة عملنا المعتاد، من السيناريو إلى الترجمة، مكتوبًا أصالةً باللغتين.',
    },
    {
      qEn: 'What does a production cost?',
      aEn: 'Every production is scoped to its goal — length, locations, crew size, and post. Call to discuss and we will quote precisely.',
      qAr: 'كم يكلف الإنتاج؟',
      aAr: 'يُحدد نطاق كل إنتاج وفق هدفه — المدة والمواقع وحجم الطاقم وما بعد الإنتاج. اتصل بنا للنقاش وسنقدّم عرضًا دقيقًا.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  // 8 cinematic services from services.ts
  const cinematicServices = SERVICES.slice(0, 8).map((s) => ({
    slug: s.slug,
    nameEn: s.nameEn,
    nameAr: s.nameAr,
    shortEn: s.nameEn.replace(' in Saudi Arabia', ''),
    shortAr: s.nameAr.replace(' في السعودية', ''),
  }))

  return (
    <>
      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', name: 'Home', item: 'https://www.premieralive.com', position: 1 },
              { '@type': 'ListItem', name: cornerstoneLabel, item: `https://www.premieralive.com/${locale}/film-production-company-saudi-arabia`, position: 2 },
            ],
          }),
        }}
      />

      {/* FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqData.map((f) => ({
              '@type': 'Question',
              name: isArabic ? f.qAr : f.qEn,
              acceptedAnswer: {
                '@type': 'Answer',
                text: isArabic ? f.aAr : f.aEn,
              },
            })),
          }),
        }}
      />

      {/* Breadcrumb */}
      <div style={{
        maxWidth: '80rem', margin: '0 auto',
        padding: '5rem clamp(1.25rem, 5vw, 4rem) 1.25rem',
        display: 'flex', gap: '0.5rem', alignItems: 'center',
        fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
        color: 'var(--color-text-faint)',
        direction: isArabic ? 'rtl' : 'ltr',
      }}>
        <Link href={`/${locale}`} style={{ color: 'inherit', textDecoration: 'none' }}>{homeLabel}</Link>
        <span>/</span>
        <span style={{ color: 'var(--color-text-dim)' }}>{cornerstoneLabel}</span>
      </div>

      {/* H1 + Hero para */}
      <section style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.25rem, 5vw, 4rem) clamp(5rem, 10vw, 8rem)',
        maxWidth: '80rem', margin: '0 auto',
        textAlign: 'center',
      }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          color: 'var(--color-text)', lineHeight: 1.0,
          letterSpacing: '0.01em', marginBottom: '2rem',
        }}>
          {isArabic ? h1Ar : h1En}
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '72ch', margin: '0 auto',
        }}>
          {isArabic ? heroAr : heroEn}
        </p>
      </section>

      <section style={{margin:'36px auto',maxWidth:1100}}>
        <h2 style={{fontSize:'clamp(24px,3vw,36px)',marginBottom:16}}>{isArabic ? 'نماذج من أعمالنا في الخليج' : 'Selected Gulf productions'}</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,290px),1fr))',gap:20}}>
          {[
            ['2GzlGqk-wdw', 'Made in GCC • UAE Pavilion', 'جناح الإمارات في معرض صنع في الخليج'],
            ['9D3mbt5LI8M', 'Al Hamra Jewellery • Ramadan and Mother’s Day', 'مجوهرات الحمراء • رمضان وعيد الأم'],
            ['Fu8yty1d_9U', 'St Christopher’s School Graduation 2026', 'حفل تخرّج مدرسة سانت كريستوفر 2026'],
          ].map(([id,en,ar]) => <figure key={id}>
            <iframe title={isArabic ? ar : en} src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&hl=${locale}`} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" style={{width:'100%',aspectRatio:'16 / 9',border:0,borderRadius:10}} />
            <figcaption>{isArabic ? ar : en}</figcaption>
          </figure>)}
        </div>
        <a style={{display:'inline-block',color:'var(--color-gold)',marginTop:24,textDecoration:'underline'}} href={`/${locale}/production-quote`}>{isArabic ? 'اطلب عرض سعر لمشروعك' : 'Request a production quote'}</a>
      </section>

      {/* What we produce — 8 blocks */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? produceHeadingAr : produceHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1rem',
        }}>
          {cinematicServices.map((svc) => (
            <ServiceCard
              key={svc.slug}
              slug={svc.slug}
              shortEn={svc.shortEn}
              shortAr={svc.shortAr}
              locale={locale}
              isArabic={isArabic}
            />
          ))}
        </div>
      </Section>

      {/* Why a production company, not an agency */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? whyHeadingAr : whyHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
          whiteSpace: 'pre-line',
        }}>
          {isArabic ? whyAr : whyEn}
        </p>
      </Section>

      {/* Where we film */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? citiesHeadingAr : citiesHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? citiesAr : citiesEn}
        </p>
      </Section>

      {/* How a production runs — 5 steps */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '3rem', textAlign: 'center',
        }}>
          {isArabic ? processHeadingAr : processHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {processSteps.map((step, i) => (
            <div key={i} style={{
              padding: '1.5rem',
              background: 'var(--color-card)',
              border: '1px solid var(--color-card-border)',
              borderRadius: 'var(--radius)',
            }}>
              <p style={{
                fontFamily: 'var(--font-body)', fontWeight: 600,
                fontSize: '0.875rem', color: 'var(--color-gold)',
                marginBottom: '0.5rem', letterSpacing: '0.05em',
              }}>
                {String(i + 1).padStart(2, '0')} — {isArabic ? step.ar : step.en}
              </p>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
                color: 'var(--color-text-dim)', lineHeight: 1.6,
              }}>
                {isArabic ? step.descAr : step.descEn}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* What we shoot on */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? gearHeadingAr : gearHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? gearAr : gearEn}
        </p>
      </Section>

      {/* FAQ */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '3rem',
        }}>
          FAQ
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '720px' }}>
          {faqData.map((item, i) => (
            <div key={i} style={{
              padding: '1.5rem',
              background: 'var(--color-card)',
              border: '1px solid var(--color-card-border)',
              borderRadius: 'var(--radius)',
            }}>
              <p style={{
                fontFamily: 'var(--font-body)', fontWeight: 600,
                fontSize: 'var(--body)', color: 'var(--color-text)',
                marginBottom: '0.75rem',
              }}>
                {isArabic ? item.qAr : item.qEn}
              </p>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
                color: 'var(--color-text-dim)', lineHeight: 1.7,
              }}>
                {isArabic ? item.aAr : item.aEn}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Related */}
      <Section>
        <div style={{
          marginTop: '2.5rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--color-card-border)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem 1.5rem',
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body-sm)',
        }}>
          <span style={{ color: 'var(--color-text-dim)' }}>
            {isArabic ? 'related:' : 'related:'}{' '}
          </span>
          <Link
            href={`/${locale}/film-production-company-khobar`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في الخبر' : 'film production in Al Khobar'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-riyadh`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في الرياض' : 'film production in Riyadh'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-jeddah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في جدة' : 'film production in Jeddah'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-dammam`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في الدمام' : 'film production in Dammam'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-jubail`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في الجبيل' : 'film production in Jubail'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-makkah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في مكة' : 'film production in Makkah'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-madinah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في المدينة' : 'film production in Madinah'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-tabuk`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في تبوك' : 'film production in Tabuk'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-abha`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام في أبها' : 'film production in Abha'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/training-video-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج فيديوهات التدريب' : 'training video production'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/how-to-brief-a-film-production-company`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'كيف تكتب بريف إنتاج فيلم' : 'how to brief a production company'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/prepare-location-for-film-shoot`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'كيف تجهّز موقعك لتصوير فيلم' : 'prepare a film shoot location'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/how-long-does-a-film-take-to-produce`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'كم يستغرق إنتاج الفيلم' : 'how long a film takes to produce'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/choose-the-right-film-for-your-business`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'كيف تختار الفيلم المناسب لعملك' : 'choose the right film for your business'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/podcast-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج البودكاست' : 'podcast production'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/tv-commercial-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الإعلانات التلفزيونية' : 'TV commercial production'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/event-coverage-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'تغطية الفعاليات' : 'event coverage'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/corporate-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام المؤسسية' : 'corporate film production'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/event-coverage-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'تصوير تغطية الفعاليات' : 'event coverage filming'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/live-event-broadcast-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج البث المباشر للفعاليات' : 'live event broadcast production'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/documentary-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج الأفلام الوثائقية' : 'documentary production'}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/industrial-safety-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج أفلام السلامة والصناعة' : 'industrial and safety film production'}
          </Link>
        </div>
      </Section>

      {/* Final CTA */}
      <section style={{
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.25rem, 5vw, 4rem)',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          color: 'var(--color-text)', lineHeight: 1.0,
          letterSpacing: '0.01em', marginBottom: '2.5rem',
        }}>
          {ctaHeading}
        </h2>
        <ContactActions />
      </section>
    </>
  )
}
