import { MetadataRoute } from 'next'
import { ALL_SLUGS } from '@/config/services'
import { MARKETING_SLUGS } from '@/config/marketingServices'

const BASE = 'https://www.premieralive.com'
// Omit optional lastmod until a durable per-page change date is available.

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceUrls = ALL_SLUGS.flatMap((slug) => [
    { url: `${BASE}/en/services/${slug}`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/services/${slug}`, changeFrequency: 'monthly' as const, priority: 0.8 },
  ])

  const marketingUrls = MARKETING_SLUGS.flatMap((slug) => [
    { url: `${BASE}/en/marketing/${slug}`, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${BASE}/ar/marketing/${slug}`, changeFrequency: 'weekly' as const, priority: 0.8 },
  ])

  return [
    { url: `${BASE}/en`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/ar`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/en/digital`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/ar/digital`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/services`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/ar/services`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/marketing`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/ar/marketing`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/about`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${BASE}/ar/about`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${BASE}/en/film-production-company-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${BASE}/ar/film-production-company-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    // Podcast pillar — dedicated page at /podcast-production-saudi-arabia (separate route from /services/podcast-filming)
    { url: `${BASE}/en/podcast-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/podcast-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    // Film production in Riyadh — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-riyadh`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-riyadh`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Jeddah — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-jeddah`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-jeddah`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Dammam — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-dammam`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-dammam`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Jubail — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-jubail`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-jubail`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Makkah — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-makkah`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-makkah`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Madinah — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-madinah`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-madinah`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Tabuk — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-tabuk`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-tabuk`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Abha — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-abha`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-abha`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Al Khobar — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-khobar`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-khobar`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Training video production — service-angle landing under the film production pillar
    { url: `${BASE}/en/training-video-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/training-video-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Corporate film production — service-angle landing under the film production pillar
    { url: `${BASE}/en/corporate-film-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/corporate-film-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Event coverage filming — service-angle landing under the film production pillar
    { url: `${BASE}/en/event-coverage-film-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/event-coverage-film-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // TV commercial production — service-angle landing under the film production pillar
    { url: `${BASE}/en/tv-commercial-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/tv-commercial-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Live event broadcast production — service-angle landing under the film production pillar
    { url: `${BASE}/en/live-event-broadcast-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/live-event-broadcast-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Documentary production — service-angle landing under the film production pillar
    { url: `${BASE}/en/documentary-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/documentary-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Industrial and safety film production — service-angle landing under the film production pillar
    { url: `${BASE}/en/industrial-safety-film-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/industrial-safety-film-production-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How to brief a film production company — practical guide for Saudi clients
    { url: `${BASE}/en/how-to-brief-a-film-production-company`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/how-to-brief-a-film-production-company`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How to prepare a location for a film shoot — practical guide for Saudi clients
    { url: `${BASE}/en/prepare-location-for-film-shoot`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/prepare-location-for-film-shoot`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for real estate — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-real-estate-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-real-estate-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for clinics — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-clinics-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-clinics-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for restaurants — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-restaurants-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-restaurants-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for e-commerce — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-ecommerce-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-ecommerce-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for industrial suppliers — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-industrial-suppliers-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-industrial-suppliers-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for hotels and hospitality — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-hotels-hospitality-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-hotels-hospitality-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for law firms — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-law-firms-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-law-firms-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for Riyadh — city landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-riyadh`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-riyadh`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for government suppliers — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-government-suppliers-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-government-suppliers-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for schools and education — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-schools-education-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-schools-education-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for construction companies — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-construction-companies-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-construction-companies-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for accounting and financial advisory firms — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-accounting-firms-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-accounting-firms-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for insurance companies and brokers — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-insurance-companies-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-insurance-companies-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for recruitment agencies and staffing firms — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-recruitment-agencies-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-recruitment-agencies-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for logistics and freight companies — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-logistics-freight-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-logistics-freight-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for car dealerships and vehicle service companies — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-automotive-dealers-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-automotive-dealers-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for home service companies — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-home-services-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-home-services-saudi-arabia`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How long does a film take to produce — practical guide for Saudi clients
    { url: `${BASE}/en/how-long-does-a-film-take-to-produce`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/how-long-does-a-film-take-to-produce`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How AI changes website projects — practical guide for Saudi clients
    { url: `${BASE}/en/how-ai-changes-website-projects`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/how-ai-changes-website-projects`, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How to choose the right film for your business — practical guide for Saudi clients
    { url: `${BASE}/en/choose-the-right-film-for-your-business`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/choose-the-right-film-for-your-business`, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...serviceUrls,
    ...marketingUrls,
  ]
}
