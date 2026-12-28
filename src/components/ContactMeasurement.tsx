'use client'

import { useEffect } from 'react'
import { GOOGLE_ADS_ID, PHONE_CONVERSION_LABEL } from '@/config/analytics'

// Public Google Ads website action labels. These are not credentials.
const labels = {
  whatsapp: 'm_RZCOfs19YdEPzev_tD',
  email: 'rHyBCOrs19YdEPzev_tD',
  phone: 'QwTmCO3s19YdEPzev_tD',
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
      if (channel === 'phone' && link.dataset.phoneConversion === 'legacy') {
        window.gtag('event', 'conversion', { send_to: GOOGLE_ADS_ID + '/' + PHONE_CONVERSION_LABEL })
      }
      // Never include the contact URL, draft text or visitor details.
      if (['www.premieralive.com', 'premieralive.com'].includes(window.location.hostname)) {
        window.gtag('event', 'conversion', {
          send_to: 'AW-18244169596/' + labels[channel],
          value: 0,
          currency: 'USD',
        })
      }
    }
    document.addEventListener('click', track)
    return () => document.removeEventListener('click', track)
  }, [])
  return null
}
