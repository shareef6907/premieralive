import { MetadataRoute } from 'next'
import { ALL_SLUGS } from '@/config/services'
import { MARKETING_SLUGS } from '@/config/marketingServices'

const BASE = 'https://www.premieralive.com'
const now = new Date()

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceUrls = ALL_SLUGS.flatMap((slug) => [
    { url: `${BASE}/en/services/${slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/services/${slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
  ])

  const marketingUrls = MARKETING_SLUGS.flatMap((slug) => [
    { url: `${BASE}/en/marketing/${slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${BASE}/ar/marketing/${slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
  ])

  return [
    { url: `${BASE}/en`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/ar`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/en/digital`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/ar/digital`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/services`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/ar/services`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/marketing`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/ar/marketing`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/about`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${BASE}/ar/about`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${BASE}/en/film-production-company-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${BASE}/ar/film-production-company-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    // Podcast pillar — dedicated page at /podcast-production-saudi-arabia (separate route from /services/podcast-filming)
    { url: `${BASE}/en/podcast-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/podcast-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    // Film production in Riyadh — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-riyadh`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-riyadh`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Jeddah — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-jeddah`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-jeddah`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Dammam — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-dammam`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-dammam`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Jubail — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-jubail`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-jubail`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Makkah — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-makkah`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-makkah`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Madinah — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-madinah`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-madinah`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Tabuk — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-tabuk`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-tabuk`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Abha — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-abha`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-abha`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Film production in Al Khobar — city landing under the film production pillar
    { url: `${BASE}/en/film-production-company-khobar`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/film-production-company-khobar`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Training video production — service-angle landing under the film production pillar
    { url: `${BASE}/en/training-video-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/training-video-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Corporate film production — service-angle landing under the film production pillar
    { url: `${BASE}/en/corporate-film-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/corporate-film-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Event coverage filming — service-angle landing under the film production pillar
    { url: `${BASE}/en/event-coverage-film-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/event-coverage-film-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // TV commercial production — service-angle landing under the film production pillar
    { url: `${BASE}/en/tv-commercial-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/tv-commercial-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Live event broadcast production — service-angle landing under the film production pillar
    { url: `${BASE}/en/live-event-broadcast-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/live-event-broadcast-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // Documentary production — service-angle landing under the film production pillar
    { url: `${BASE}/en/documentary-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/documentary-production-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How to brief a film production company — practical guide for Saudi clients
    { url: `${BASE}/en/how-to-brief-a-film-production-company`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/how-to-brief-a-film-production-company`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How to prepare a location for a film shoot — practical guide for Saudi clients
    { url: `${BASE}/en/prepare-location-for-film-shoot`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/prepare-location-for-film-shoot`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for real estate — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-real-estate-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-real-estate-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for clinics — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-clinics-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-clinics-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for restaurants — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-restaurants-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-restaurants-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for e-commerce — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-ecommerce-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-ecommerce-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for industrial suppliers — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-industrial-suppliers-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-industrial-suppliers-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for hotels and hospitality — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-hotels-hospitality-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-hotels-hospitality-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for law firms — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-law-firms-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-law-firms-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for Riyadh — city landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-riyadh`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-riyadh`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for government suppliers — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-government-suppliers-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-government-suppliers-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for schools and education — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-schools-education-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-schools-education-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for construction companies — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-construction-companies-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-construction-companies-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for accounting and financial advisory firms — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-accounting-firms-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-accounting-firms-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for insurance companies and brokers — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-insurance-companies-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-insurance-companies-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for recruitment agencies and staffing firms — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-recruitment-agencies-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-recruitment-agencies-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // AI websites for logistics and freight companies — use-case landing under the digital pillar
    { url: `${BASE}/en/ai-websites-for-logistics-freight-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/ai-websites-for-logistics-freight-saudi-arabia`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How AI changes website projects — practical guide for Saudi clients
    { url: `${BASE}/en/how-ai-changes-website-projects`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/how-ai-changes-website-projects`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    // How to choose the right film for your business — practical guide for Saudi clients
    { url: `${BASE}/en/choose-the-right-film-for-your-business`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/ar/choose-the-right-film-for-your-business`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...serviceUrls,
    ...marketingUrls,
  ]
}
