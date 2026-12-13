'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Mail, Phone, MessageCircle } from 'lucide-react'
import { SERVICES } from '@/config/services'
import { MARKETING_SLUGS, getServiceLabel } from '@/config/marketingServices'

// Cinematic services (first 8) — in display order
const CINEMATIC_SERVICES = SERVICES.slice(0, 8)

// Digital services (remaining 8) — in display order
const DIGITAL_SERVICES = SERVICES.slice(8)

const MARKETING_SHORT_LABELS_EN: Record<string, string> = {
  'social-media-management-saudi': 'Social Media Management',
  'google-ads-saudi': 'Google Ads',
  'facebook-instagram-ads-saudi': 'Facebook & Instagram Ads',
  'snapchat-tiktok-ads-saudi': 'Snapchat & TikTok Ads',
  'seo-saudi': 'SEO',
  'content-production-saudi': 'Content Production',
  'marketing-packages-saudi': 'Marketing Packages',
}

const MARKETING_SHORT_LABELS_AR: Record<string, string> = {
  'social-media-management-saudi': 'إدارة وسائل التواصل الاجتماعي',
  'google-ads-saudi': 'إعلانات Google',
  'facebook-instagram-ads-saudi': 'إعلانات فيسبوك وإنستغرام',
  'snapchat-tiktok-ads-saudi': 'إعلانات سناب شات وتيك توك',
  'seo-saudi': 'تحسين محركات البحث',
  'content-production-saudi': 'إنتاج المحتوى',
  'marketing-packages-saudi': 'باقات التسويق',
}

export default function Footer() {
  const locale = useLocale()
  const isArabic = locale === 'ar'
  const pathname = usePathname()
  const target = isArabic ? 'en' : 'ar'
  const segments = pathname.split('/')
  segments[1] = target
  const localeSwitchHref = segments.join('/') || `/${target}`

  const marketingLinksEn = MARKETING_SLUGS.map((slug) => ({
    href: `/en/marketing/${slug}`,
    label: MARKETING_SHORT_LABELS_EN[slug] ?? slug,
  }))
  const marketingLinksAr = MARKETING_SLUGS.map((slug) => ({
    href: `/ar/marketing/${slug}`,
    label: MARKETING_SHORT_LABELS_AR[slug] ?? slug,
  }))

  const whatsappUrl = `https://wa.me/966500440235?text=${encodeURIComponent(
    isArabic ? 'مرحباً، أريد التواصل مع Premiera Live' : "Hi, I'd like to get in touch with Premiera Live"
  )}`

  return (
    <footer
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--card-border)',
        padding: '4rem clamp(1.5rem, 5vw, 4rem) 2rem',
        direction: isArabic ? 'rtl' : 'ltr',
        overflowX: 'hidden',
      }}
    >
      {/* ── Logo row ── */}
      <div style={{ marginBottom: '2.5rem' }}>
        <Image
          src={`${process.env.NEXT_PUBLIC_MEDIA_BASE || 'https://premiera-live-media.s3.us-east-1.amazonaws.com'}/premiera-live-white.png`}
          alt="Premiera Live"
          width={180}
          height={120}
          className="footer-logo-img"
          style={{ height: '120px', width: 'auto' }}
        />
      </div>

      {/* ── 4-column grid ── */}
      <div
        style={{
          display: 'grid',
          gap: '3rem 2.5rem',
          marginBottom: '3rem',
        }}
        className="footer-grid"
      >
        {/* Col 1 — Filming */}
        <div>
          <Link
            href={`/${locale}/film-production-company-saudi-arabia`}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--eyebrow)',
              color: 'var(--color-gold)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '1rem',
              display: 'block',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
          >
            {isArabic ? 'الإنتاج السينمائي' : 'Filming'}
          </Link>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link
              href={`/${locale}/film-production-company-saudi-arabia`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
                fontWeight: 600,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'شركة إنتاج الأفلام' : 'Film Production Company'}
            </Link>
            <Link
              href={`/${locale}/podcast-production-saudi-arabia`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'إنتاج البودكاست' : 'Podcast Production'}
            </Link>
            <Link
              href={`/${locale}/training-video-production-saudi-arabia`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'إنتاج فيديوهات التدريب' : 'Training Video Production'}
            </Link>
            <Link
              href={`/${locale}/corporate-film-production-saudi-arabia`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'إنتاج الأفلام المؤسسية' : 'Corporate Film Production'}
            </Link>
            <Link
              href={`/${locale}/event-coverage-film-production-saudi-arabia`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'تصوير تغطية الفعاليات' : 'Event Coverage Filming'}
            </Link>
            <Link
              href={`/${locale}/how-to-brief-a-film-production-company`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'كيف تكتب بريف إنتاج فيلم' : 'How to Brief a Production Company'}
            </Link>
            <Link
              href={`/${locale}/prepare-location-for-film-shoot`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'كيف تجهّز موقعك لتصوير فيلم' : 'How to Prepare a Film Shoot Location'}
            </Link>
            <Link
              href={`/${locale}/choose-video-production-company-saudi-arabia`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'كيف تختار شركة إنتاج فيديو' : 'How to Choose a Video Production Company'}
            </Link>
            <Link
              href={`/${locale}/tv-commercial-production-saudi-arabia`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'rgba(245,244,240,0.55)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                lineHeight: 1.6,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
            >
              {isArabic ? 'إنتاج الإعلانات التلفزيونية' : 'TV Commercial Production'}
            </Link>
            {CINEMATIC_SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/${locale}/services/${s.slug}`}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--body-sm)',
                  color: 'rgba(245,244,240,0.55)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  lineHeight: 1.6,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
              >
                {isArabic ? s.nameAr.replace(' في السعودية', '') : s.nameEn.replace(' in Saudi Arabia', '')}
              </Link>
            ))}
          </div>
        </div>

        {/* Col 2 — Digital */}
        <div>
          <Link
            href={`/${locale}/digital`}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--eyebrow)',
              color: 'var(--color-gold)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '1rem',
              display: 'block',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
          >
            {isArabic ? 'التجارب الرقمية' : 'Digital'}
          </Link>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {DIGITAL_SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/${locale}/services/${s.slug}`}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--body-sm)',
                  color: 'rgba(245,244,240,0.55)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  lineHeight: 1.6,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
              >
                {isArabic ? s.nameAr.replace(' في السعودية', '') : s.nameEn.replace(' in Saudi Arabia', '')}
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3 — Marketing */}
        <div>
          <Link
            href={`/${locale}/marketing`}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--eyebrow)',
              color: 'var(--color-gold)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '1rem',
              display: 'block',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
          >
            {isArabic ? 'خدمات التسويق' : 'Marketing'}
          </Link>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {(isArabic ? marketingLinksAr : marketingLinksEn).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--body-sm)',
                  color: 'rgba(245,244,240,0.55)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  lineHeight: 1.6,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* ── Contact + Credentials (below the 3-column grid) ── */}
      <div
        style={{
          borderTop: '1px solid var(--card-border)',
          paddingTop: '2rem',
          marginTop: '2rem',
        }}
      >
        {/* Contact links — centered */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          <a
            href="mailto:ceo@premieralive.com"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--body-sm)',
              color: 'rgba(245,244,240,0.55)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
          >
            <Mail size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
            ceo@premieralive.com
          </a>
          <a
            href="tel:+966500440235"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--body-sm)',
              color: 'rgba(245,244,240,0.55)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
          >
            <Phone size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
            +966 50 044 0235
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--body-sm)',
              color: 'rgba(245,244,240,0.55)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,244,240,0.55)')}
          >
            <MessageCircle size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
            {isArabic ? 'واتساب' : 'WhatsApp'}
          </a>
        </div>

        {/* Credentials block — centered, muted */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)',
              color: 'rgba(245,244,240,0.35)',
              lineHeight: 1.7,
            }}
          >
            {isArabic ? 'شركة بريمييرا لايف' : 'Premiera Live Company'} | {isArabic ? 'سجل تجاري' : 'CR'}: 7054807941
            <br />
            Spaces Ajdan Walk, Corniche 5, PO Box 34414, Al Khobar, Kingdom of Saudi Arabia
          </p>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        style={{
          paddingTop: '1.25rem',
        }}
      >

        {/* Copyright + language toggle + About link */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'var(--text-faint)',
                margin: 0,
              }}
            >
              &copy; 2026 Premiera Live
            </p>
            <Link
              href={`/${locale}/about`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--body-sm)',
                color: 'var(--text-faint)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-faint)')}
            >
              {isArabic ? 'عن الشركة' : 'About'}
            </Link>
          </div>
          <Link
            href={localeSwitchHref}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.72rem',
              letterSpacing: '0.15em',
              color: 'var(--text-faint)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
          >
            {locale === 'en' ? 'عربي' : 'English'}
          </Link>
        </div>
      </div>

      <style>{`
        .footer-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        @media (max-width: 1023px) {
          .footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 639px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 767px) {
          .footer-logo-img { height: 96px !important; }
        }
      `}</style>
    </footer>
  )
}
