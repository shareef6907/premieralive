'use client'

import { useEffect } from 'react'
import { GOOGLE_ADS_ID, PHONE_CONVERSION_LABEL } from '@/config/analytics'

const labels = {
  whatsapp: process.env.NEXT_PUBLIC_ADS_WHATSAPP_LABEL,
  email: process.env.NEXT_PUBLIC_ADS_EMAIL_LABEL,
  phone: process.env.NEXT_PUBLIC_ADS_PHONE_CLICK_LABEL,
}

// A click opens a contact channel. It does not prove that a brief was sent.
export default function ContactMeasurement() {
  useEffect(() => {
    function track(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0 || event.defaultPrevented) return
      const link = event.target.closest('a')
      if (!link || typeof window.gtag !== 'function') return
      const channel = link.protocol === 'tel:' ? 'phone'
        : link.protocol === 'mailto:' ? 'email'
        : link.protocol === 'https:' && ['wa.me', 'api.whatsapp.com'].includes(link.hostname)
          ? 'whatsapp' : null
      if (!channel) return
      // Keep the original phone action on its original link until the new label is configured.
      const label = labels[channel]?.trim() ||
        (channel === 'phone' && link.dataset.phoneConversion === 'legacy' ? PHONE_CONVERSION_LABEL : '')
      if (!label || !/^[\w-]+$/.test(label)) return
      window.gtag('event', 'conversion', { send_to: GOOGLE_ADS_ID + '/' + label })
    }
    document.addEventListener('click', track)
    return () => document.removeEventListener('click', track)
  }, [])
  return null
}
