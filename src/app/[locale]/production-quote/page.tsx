import { setRequestLocale } from 'next-intl/server'
import Brief from './Brief'
import styles from './quote.module.css'

export const metadata = { robots: { index: false }, title: 'Premiera Live | عرض سعر للإنتاج المرئي • Production Quote' }

export default async function Quote({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const ar = locale === 'ar'
  const films = [
    { id: 'Fu8yty1d_9U', title: ar ? 'حفل تخرّج مدرسة سانت كريستوفر 2026' : "St Christopher’s School Graduation 2026" },
    { id: '9D3mbt5LI8M', title: ar ? 'مجوهرات الحمراء • رمضان وعيد الأم' : 'Al Hamra Jewellery • Ramadan & Mother’s Day' },
    { id: '2GzlGqk-wdw', title: ar ? 'جناح الإمارات في معرض صنع في الخليج' : 'Made in GCC • UAE Pavilion' },
  ]
  return <div className={styles.page} dir={ar ? 'rtl' : 'ltr'}>
    <section className={styles.grid}>
      <div>
        <p className={styles.gold}>{ar ? 'الخبر  ·  الدمام  ·  الظهران  ·  الجبيل' : 'AL KHOBAR  ·  DAMMAM  ·  DHAHRAN  ·  JUBAIL'}</p>
        <h1>{ar ? 'نصوّر شركتك ومشاريعك وفعالياتك في المنطقة الشرقية' : 'Corporate films and event photography in the Eastern Province'}</h1>
        <p>{ar ? 'ننتج أفلاماً تعريفية ووثائقيات صناعية ونغطّي المؤتمرات من مقرنا في الخبر. نتولى كتابة النص والتصوير بعدة كاميرات والمونتاج والتعليق الصوتي.' : 'Our Khobar crew films company profiles, industrial documentaries and conferences. We handle scripting, multi-camera filming, editing and voice-over.'}</p>
        <a href="#work">{ar ? 'شاهد نماذج من أعمالنا' : 'Watch our films'} ↓</a>
      </div>
      <Brief ar={ar} />
    </section>
    <section id="work" className={styles.work}>
      <h2>{ar ? 'من أعمالنا' : 'Selected work'}</h2>
      <div style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))' }}>{films.map(({ id, title }) => <figure key={id} style={{ minWidth: 0 }}>
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&hl=${ar ? 'ar' : 'en'}`}
          style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: 10, marginBottom: 10 }}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        <figcaption>
          <a href={`https://youtu.be/${id}`} target="_blank" rel="noopener noreferrer">
            {title} ↗
          </a>
        </figcaption>
      </figure>)}</div>
    </section>
  </div>
}
