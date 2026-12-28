'use client'
import { useState } from 'react'
import styles from './quote.module.css'

export default function Brief({ ar }: { ar: boolean }) {
  const services = ar ? ['فيلم تعريفي للشركة','فيلم وثائقي صناعي','تصوير فعالية بالفيديو','تصوير فوتوغرافي لفعالية','تصوير فوتوغرافي وفيديو'] :
    ['Company profile film','Industrial documentary','Event video','Event photography','Event photography and video']
  const fields = ar ? ['اسم الشركة','الخدمة','مدينة التصوير','الموعد المطلوب','الميزانية التقريبية بالريال'] :
    ['Company','Service','Shoot location','Preferred date','Estimated budget (SAR)']
  const [values, set] = useState(['',services[0],'','',''])
  const message = [ar ? 'مرحباً، أود الحصول على عرض سعر لمشروع تصوير.' : 'Hello Premiera Live, please quote for this project.',
    ...values.map((v,i) => v.trim() ? fields[i] + ': ' + v.trim() : '').filter(Boolean)].join('\n')
  const phone = (process.env.NEXT_PUBLIC_WHATSAPP || '966500440235').replace(/\D/g,'')
  const body = encodeURIComponent(message)
  return <section id="contact" className={styles.brief}>
    <h2>{ar ? 'اطلب عرض سعر لمشروعك' : 'Request a project quote'}</h2>
    <p style={{fontSize:15, margin:0, lineHeight:1.5}}>
      {ar ? 'نخصّص هذا الرقم وواتساب لطلبات تصوير المشاريع فقط. لا نستقبل طلبات التوظيف أو السير الذاتية عبرهما.' : 'Calls and WhatsApp are for project quotes only. Please keep job applications and CVs off these lines.'}
    </p>
    {fields.map((field,i) => {
      const update = (value: string) => set(old => old.map((v,j) => i === j ? value : v))
      return <label key={field}>{field}
        {i === 1 ? <select value={values[i]} onChange={e => update(e.target.value)}>
          {services.map(s => <option key={s}>{s}</option>)}
        </select> : <input type={i === 3 ? 'date' : 'text'} inputMode={i === 4 ? 'numeric' : undefined}
          maxLength={90} value={values[i]} onChange={e => update(e.target.value)} />}
      </label>
    })}
    <small>{ar ? 'التفاصيل اختيارية. راجع الرسالة وأرسلها في واتساب أو البريد الإلكتروني.' : 'Details are optional. Review and send the draft in WhatsApp or your email app.'}</small>
    <a className={styles.cta} href={'https://wa.me/'+phone+'?text='+body} target="_blank" rel="noopener noreferrer">{ar ? 'افتح الطلب في واتساب' : 'Open quote request in WhatsApp'}</a>
    <div className={styles.links}>
      <a href={'mailto:ceo@premieralive.com?subject='+encodeURIComponent(ar ? 'طلب عرض سعر' : 'Production quote request')+'&body='+body}>{ar ? 'افتح البريد الإلكتروني' : 'Open email draft'}</a>
      <a href="tel:+966500440235">{ar ? 'اتصل لطلب عرض سعر' : 'Call for a quote'}</a>
    </div>
  </section>
}
