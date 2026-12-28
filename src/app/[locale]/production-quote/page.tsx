import { setRequestLocale } from 'next-intl/server'
import { BRAND_FILMS } from '@/config/media'
import Brief from './Brief'
import styles from './quote.module.css'

export const metadata = { robots: { index: false }, title: 'Premiera Live | عرض سعر للإنتاج المرئي • Production Quote' }

export default async function Quote({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const ar = locale === 'ar'
  const films = BRAND_FILMS.filter(f => ['MEOS Day 2', 'Atme Press Conference'].includes(f.title))
  return <div className={styles.page} dir={ar ? 'rtl' : 'ltr'}>
    <section className={styles.grid}>
      <div>
        <p className={styles.gold}>{ar ? 'الخبر  ·  الدمام  ·  الظهران  ·  الجبيل' : 'AL KHOBAR  ·  DAMMAM  ·  DHAHRAN  ·  JUBAIL'}</p>
        <h1>{ar ? 'نصوّر شركتك ومشاريعك وفعالياتك في المنطقة الشرقية' : 'Corporate films and event photography in the Eastern Province'}</h1>
        <p>{ar ? 'ننتج أفلاماً تعريفية ووثائقيات صناعية ونغطّي المؤتمرات من مقرنا في الخبر. نتولى كتابة النص والتصوير بعدة كاميرات والمونتاج والتعليق الصوتي.' : 'Our Khobar crew films company profiles, industrial documentaries and conferences. We handle scripting, multi-camera filming, editing and voice-over.'}</p>
        <a href="#work">{ar ? 'شاهد نماذج من أعمالنا' : 'Watch our event films'} ↓</a>
      </div>
      <Brief ar={ar} />
    </section>
    <section id="work" className={styles.work}>
      <h2>{ar ? 'من أعمالنا في الخليج' : 'Selected work across the Gulf'}</h2>
      <div>{films.map(f => <figure key={f.src}>
        <video controls playsInline preload="none" poster={f.poster} src={f.src} aria-label={ar ? (f.titleAr || 'مؤتمر أتمي الصحفي') : f.title} />
        <figcaption>{ar ? (f.titleAr || 'مؤتمر أتمي الصحفي') : f.title}</figcaption>
      </figure>)}</div>
    </section>
  </div>
}
