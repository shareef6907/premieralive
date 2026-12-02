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
      ? 'شركة إنتاج أفلام في السعودية | بريمييرا لايف'
      : 'Film Production Company in Saudi Arabia | Premiera Live',
    description: isArabic
      ? 'شركة إنتاج أفلام في السعودية مقرها الخبر: أفلام تجارية ومؤسسية ووثائقيات وتغطية فعاليات وبث مباشر، بطاقم واحد من التصوير إلى المونتاج.'
      : 'Film production company in Saudi Arabia based in Al Khobar — commercials, corporate films, documentaries, event coverage and live streaming.',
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
        ? 'شركة إنتاج أفلام في السعودية | بريمييرا لايف'
        : 'Film Production Company in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'شركة إنتاج أفلام في السعودية مقرها الخبر: أفلام تجارية ومؤسسية ووثائقيات وتغطية فعاليات وبث مباشر، بطاقم واحد من التصوير إلى المونتاج.'
        : 'Premiera Live is a film production company in Al Khobar producing commercial films, corporate videos, documentaries, event coverage and live broadcasts across Saudi Arabia.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'شركة إنتاج أفلام في السعودية | بريمييرا لايف'
        : 'Film Production Company in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'شركة إنتاج أفلام في السعودية مقرها الخبر: أفلام تجارية ومؤسسية ووثائقيات وتغطية فعاليات وبث مباشر، بطاقم واحد من التصوير إلى المونتاج.'
        : 'Premiera Live is a film production company in Al Khobar producing commercial films, corporate videos, documentaries, event coverage and live broadcasts across Saudi Arabia.',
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
  const heroEn = 'Premiera Live is a film production company based in Al Khobar, producing commercial films, corporate videos, documentaries, professional photography, and animation for businesses across Saudi Arabia. Every frame is shot by our own crew, on our own cinema cameras, and finished in-house — no subcontracted freelancers, no coordination layers, one team accountable from the first call to the final delivery.'
  const heroAr = 'تعمل بريمييرا لايف شركةَ إنتاج أفلام من مقرها في الخبر، وننتج الأفلام التجارية وأفلام الشركات والوثائقيات والتصوير الاحترافي والرسوم المتحركة للشركات في أنحاء السعودية. يصوّر طاقمنا كل لقطة بكاميراتنا السينمائية، وننهي كل شيء داخليًا — بلا مصوّرين مستقلين من الباطن، وبلا طبقات تنسيق، وبفريق واحد مسؤول من أول مكالمة حتى التسليم النهائي.'
  const produceHeadingEn = 'What we produce'
  const produceHeadingAr = 'ما الذي ننتجه'
  const whyHeadingEn = 'Why a production company, not an agency'
  const whyHeadingAr = 'لماذا شركة إنتاج، لا وكالة'
  const whyEn = 'Agencies coordinate. Production companies produce. When you hire an agency, your film is briefed to a freelancer the agency has never filmed with; when the freelancer is busy, your shoot slips, and when the result disappoints, the layers blame each other.\nWe own every stage — direction, cameras, lighting, sound, edit, colour, and delivery — with the same team on every project. That is why the work holds a consistent standard, why timelines hold, and why one phone number is responsible for the outcome. And because we also build websites and run marketing in-house, the film you invest in is planned for where it will actually live: your site, your campaigns, your channels.'
  const whyAr = 'تنسّق الوكالات، وتُنتج شركات الإنتاج. حين تتعاقد مع وكالة، يُرسل فيلمك بريفًا إلى مصوّر مستقل لم تصوّر معه الوكالة من قبل؛ وحين ينشغل، يتأخر تصويرك؛ وحين تخيّب النتيجة، تتبادل الطبقات اللوم.\nنملك كل مرحلة — الإخراج والكاميرات والإضاءة والصوت والمونتاج والألوان والتسليم — بالفريق نفسه في كل مشروع. لهذا يحافظ العمل على مستوى ثابت، وتصمد الجداول، ويتحمّل رقم هاتف واحد مسؤولية النتيجة. ولأننا نبني المواقع وندير التسويق داخليًا أيضًا، نخطط الفيلم الذي تستثمر فيه للمكان الذي سيعيش فيه فعلًا: موقعك وحملاتك وقنواتك.'
  const citiesHeadingEn = 'Where we film'
  const citiesHeadingAr = 'أين نصوّر'
  const citiesEn = "We are the Eastern Province's local production company — Al Khobar, Dammam, Dhahran, and Jubail are home ground, with no travel premium and no imported crews. We also produce across Riyadh, Jeddah, and the wider Kingdom, and our team has filmed throughout the Gulf for over fifteen years."
  const citiesAr = 'نعمل من الخبر بوصفنا شركة الإنتاج المحلية للمنطقة الشرقية — الخبر والدمام والظهران والجبيل أرضنا، بلا رسوم سفر وبلا طواقم مستوردة. وننتج أيضًا في الرياض وجدة وبقية مناطق المملكة، وقد صوّر فريقنا في أنحاء الخليج لأكثر من خمسة عشر عامًا.'

  // ── NEW: who across the Kingdom commissions film work ──────────────────────
  const buyersHeadingEn = 'Who across Saudi Arabia commissions film work'
  const buyersHeadingAr = 'من يطلب إنتاج الأفلام في أنحاء السعودية'

  const buyersEn =
    'A Kingdom-wide client list is not one market with one buyer. The organisations commissioning film work in Saudi Arabia fall into distinct groups, and the film each group needs is genuinely different in scope, in tone, and in where it has to work. Industrial and energy operators commission films for internal and external audiences at once — safety inductions, plant walkthroughs, competency films, contractor onboarding content, and films about a facility that has to withstand scrutiny from people who were not on the site that day. That work is governed, precise, and unforgiving of imprecision. Healthcare providers commission films that must be accurate enough for a clinical team to approve and a regulator to read without objection: service-line introductions, patient journeys through reception and diagnostics, multilingual assistance, staff recruitment, and training. Hospitality, retail and property operators commission films that sell a place — arrival sequences, amenity tours, sales gallery films, destination introductions, and a rolling supply of short-form edits produced from a single shoot day rather than a shoot day per edit. Government bodies, public institutions and corporate headquarters commission films with a different constraint again: the tone must stay factual, every claim must be one the organisation can defend, and the film usually has to survive being shown to someone who was not in the room when it was made. Financial, professional and B2B service firms commission films that replace a dense written explanation with something people will actually watch — how a service works, how a process runs, what working with the firm is like, and the specific competence that separates it from a generalist. Educational and training providers commission films that replace a training day with a repeatable asset, including orientation content and course material that has to stay consistent as the material changes. And media, cultural and event producers commission the hardest work of all — documentaries, live multi-camera broadcasts, and event coverage where the schedule cannot slip and there is no second take.\n\nWhat links them is not the sector. It is the requirement that the film holds up when it is shown to somebody who was not on set, and that it still holds up a year later when the organisation has changed. That is why our process does not change shape between a documentary and a safety induction. Same crew, same cameras, same edit suite, same standard of proof.'
  const buyersAr =
    'قائمة العملاء في أنحاء المملكة ليست سوقًا واحدًا ومشترٍ واحدًا. فالجهات التي تطلب إنتاج الأفلام في السعودية تنتمي إلى مجموعات متمايزة، والفيلم الذي يحتاجه كل منها يختلف فعليًا في النطاق والنبرة ومكان العرض. فالجهات الصناعية والطاقة تطلب أفلامًا لجمهور داخلي وخارجي معًا — تأهيل السلامة، وجولات في المنشأة، وأفلام الكفاءة، ومحتوى تأهيل المقاولين، وأفلام عن منشأة يجب أن تصمد أمام من لم يكونوا في الموقع يوم التصوير. وهذا العمل منضبط ودقيق ولا يحتمل عدم الدقة. ويطلب مقدمو الرعاية الصحية أفلامًا يجب أن تكون دقيقة بما يكفي ليوافق عليها فريق سريري ويقرأها جهة رقابية دون اعتراض: تقديم خطوط الخدمة، ورحلة المريض عبر الاستقبال والتشخيص، والمساعدة متعددة اللغات، وتوظيف الكوادر، والتدريب. ويطلب مشغّلو الضيافة والتجزئة والعقارات أفلامًا تبيع مكانًا — تسلسل الوصول، وجولات المرافق، وأفلام صالات البيع، وتقديم الوجهات، ومجرى مستمر من المقاطع القصيرة يُنتج من يوم تصوير واحد بدل يوم تصوير لكل مقطع. أما الجهات الحكومية والمؤسسات العامة والشركات القابئة فتطلب أفلامًا بقيد مختلف: يجب أن تبقى النبرة واقعية، وأن يكون كل ادعاء تستطيع الجهة الدفاع عنه، وأن يصمد الفيلم عادةً أمام من لم يكن في القاعة حين صُنع. وتطلب شركات المالية والخدمات المهنية والأعمال بين الشركات أفلامًا تحل محل شرح مكتوب كثيف بشيء يشاهده الناس فعلًا — كيف تعمل الخدمة، وكيف يسير الإجراء، وما معنى العمل مع الشركة، والكفاءة المحددة التي تفصلها عن غيرها. وتطلب المؤسسات التعليمية والتدريبية أفلامًا تستبدل يوم تدريب بأصل قابل للتكرار، بما في ذلك محتوى التوجيه ومحتوى الدورات الذي يجب أن يبقى متسقًا مع تغيّر المادة. وأما الجهات الإعلامية والثقافية ومنظورو الفعاليات فيطلبون أصعب العمل على الإطلاق — الأفلام الوثائقية، والبث المباشر متعدد الكاميرات، وتغطية الفعاليات حيث الجدول لا يحتمل التأخير ولا توجد محاولة ثانية.\n\nوالذي يجمعهم ليس القطاع، بل شرط واحد: أن يصمد الفيلم أمام من لم يكن حاضرًا عند التصوير، وأن يظل صامدًا بعد عام حين تكون الجهة قد تغيّرت. ولهذا لا يتغير شكل عمليتنا بين فيلم وثائقي وفيلم تأهيل سلامة. الطاقم نفسه، والكاميرات نفسها، واستوديو المونتاج نفسه، ومعيار الإثبات نفسه.'

  // ── NEW: what we actually shoot, by service line ───────────────────────────
  const workHeadingEn = 'What we shoot, service by service'
  const workHeadingAr = 'ماذا نصوّر بحسب نوع الخدمة'

  const workEn = [
    {
      title: 'Commercial and campaign films',
      body: 'Concept, script, storyboards, production, and delivery for brand campaigns, cut in versions for television, streaming, and the short-form feeds your audience actually uses. Bilingual deliverables are standard, not an upgrade.',
      href: '/services/commercial-film-production-saudi-arabia',
    },
    {
      title: 'Corporate and institutional films',
      body: 'Company films, executive interviews, service introductions, and internal communication — the films that have to explain an organisation to people who already work there and to people who do not yet know it exists.',
      href: '/services/corporate-video-production-saudi-arabia',
    },
    {
      title: 'Documentary and brand story films',
      body: 'Long-form and short-form documentary work built around real people and real operations, where the interview carries the film and the footage gives it weight. We shoot and edit it as a documentary, not as a narrated montage.',
      href: '/services/documentary-production-saudi-arabia',
    },
    {
      title: 'Event coverage and multi-camera live streaming',
      body: 'Conferences, exhibitions, launches, and corporate gatherings, covered with planned camera positions and delivered as a highlight reel, speaker edits, and same-day social cuts. Live broadcasts switch between cameras in real time.',
      href: '/services/event-coverage-saudi-arabia',
    },
    {
      title: 'Podcast and interview production',
      body: 'Multi-camera interview and podcast recording, including a mobile setup that travels to your location, plus the edit, the sound mix, and the show notes that make an episode publishable rather than merely recorded.',
      href: '/podcast-production-saudi-arabia',
    },
    {
      title: 'Photography and commercial stills',
      body: 'Photography produced on the same schedule and with the same crew as a film shoot, so stills for a report, a press release, or a campaign can be captured on a single visit instead of a second one.',
      href: '/services/professional-photography-saudi-arabia',
    },
    {
      title: 'Animation, CGI and product visualisation',
      body: 'Explainer films, product visualisation, idents, and commercial animation, produced in-house for projects where the subject cannot be filmed or the process needs to be shown more clearly than a camera can show it.',
      href: '/services/animation-cgi-studio-saudi-arabia',
    },
    {
      title: 'Training, safety and industrial films',
      body: 'Site inductions, competency films, task-based safety briefings, and equipment operation content — made on a live site, from that site’s own procedures as the source material.',
      href: '/training-video-production-saudi-arabia',
    },
  ]

  const workAr = [
    {
      title: 'أفلام تجارية وحملات إعلانية',
      body: 'الفكرة والسيناريو واللوحات والإنتاج والتسليم لحملات العلامات، بنسخ مخصصة للتلفزيون والبث المباشر وخلاصات القصيرة التي يستخدمها جمهورك فعلًا. والمخرجات ثنائية اللغة أمر معياري لا إضافة.',
      href: '/services/commercial-film-production-saudi-arabia',
    },
    {
      title: 'أفلام مؤسسية ومؤسساتية',
      body: 'أفلام الشركات ومقابلات التنفيذيين وتقديم الخدمات ومراسلات الاتصال الداخلي — الأفلام التي يجب أن تشرح جهة لمن يعمل فيها أصلًا ومن لا يعرفها بعد.',
      href: '/services/corporate-video-production-saudi-arabia',
    },
    {
      title: 'أفلام وثائقية وقصص علامات',
      body: 'أعمال وثائقية طويلة وقصيرة مبنية على أشخاص حقيقيين وعمليات حقيقية، حيث تحمل المقابلة الفيلم وتمنحه المقاطع ثقله. نصوّره وننتجه كوثائقي لا كمقطع مركّب مع تعليق صوتي.',
      href: '/services/documentary-production-saudi-arabia',
    },
    {
      title: 'تغطية الفعاليات والبث المباشر متعدد الكاميرات',
      body: 'المؤتمرات والمعارض والإطلاقات والمناسبات الشركات، بتغطية بمواقع كاميرات مخطط لها وتُسلَّم كشريط لأبرز اللحظات ومقتطفات للمتحدثين ومقاطع اجتماعية في اليوم ذاته. ويجرى البث المباشر بالتبديل بين الكاميرات في الوقت الحقيقي.',
      href: '/services/event-coverage-saudi-arabia',
    },
    {
      title: 'إنتاج البودكاست والمقابلات',
      body: 'تسجيل المقابلات والبودكاست بعدة كاميرات، بما في ذلك إعداد متنقل ينتقل إلى موقعك، إضافة إلى المونتاج ومزج الصوت وملاحظات الحلقة التي تجعل الحلقة جاهزة للنشر لا مصوَّرة فحسب.',
      href: '/podcast-production-saudi-arabia',
    },
    {
      title: 'التصوير الفوتوغرافي والصور التجارية',
      body: 'تصوير فوتوغرافي يُنتج بالجدول نفسه والطاقم نفسه الذي ينتج الفيلم، فتُلتقط الصور لتقرير أو بيان صحفي أو حملة في زيارة واحدة بدل زيارة ثانية.',
      href: '/services/professional-photography-saudi-arabia',
    },
    {
      title: 'الرسوم المتحركة وCGI وتخزين المنتجات',
      body: 'أفلام توضيحية، وتصوير ثلاثي الأبعاد للمنتجات، وهويات بصرية متحركة، ورسوم تجارية، تُنتج داخليًا للمشاريع التي لا يمكن تصوير موضوعها أو التي تحتاج العملية إلى بيان أوضح مما تُظهره الكاميرا.',
      href: '/services/animation-cgi-studio-saudi-arabia',
    },
    {
      title: 'أفلام التدريب والسلامة والصناعة',
      body: 'تأهيل المواقع وأفلام الكفاءة وإحاطات السلامة المرتبطة بالمهام ومحتوى تشغيل المعدات — تُنتج في موقع عامل وتُبنى على إجراءات الموقع نفسه بوصفها المادة المصدر.',
      href: '/training-video-production-saudi-arabia',
    },
  ]

  // ── NEW: what to expect when you work with us ──────────────────────────────
  const expectHeadingEn = 'What working with us actually looks like'
  const expectHeadingAr = 'ما الذي يعنيه العمل معنا فعليًا'

  const expectEn =
    'The first conversation is about the purpose, not the format. We ask where the film will run, who will decide they liked it, what the audience has to understand by the end, and whether anything in the plan needs to be approved by someone whose day job is not film. That last question changes more schedules than any other, because an approval step that nobody budgeted for is the most common reason a shoot slips by a week.\n\nThe second conversation is about scope, written down. Deliverables, languages, versions, lengths, and the format each one has to be delivered in. This is where most production disputes actually start — not on the day, not over quality, but because two people had different versions of the same brief in their heads. A written scope means the thing that gets delivered is the thing that was agreed, and it means the edit list is a short conversation rather than a long argument.\n\nOn the production day our producer runs the schedule and the set, our director works with the people on camera, and our camera and sound crew handle the image and the track. You are not asked to manage any of it. If the weather changes, if a space has to be cleared, if a speaker arrives late, or if the light turns out not to work in the room we planned for, that is our problem to solve in the moment — it is what the schedule was built to absorb.\n\nAfter the shoot the edit starts from the rushes and the agreed scope, not from a mood. You get a version to react to, we take the feedback, and we deliver the final films in every format your channels need, in Arabic and English as standard. The raw footage is yours and available on request, because the footage belongs to you even when the film belongs to us to make.\n\nWhat you do not get is a production company that sells you footage you did not ask for, or one that pads a reel with work that has nothing to do with the brief. If a smaller job serves you better, we will say so.'
  const expectAr =
    'المحادثة الأولى عن الغرض لا عن الشكل. نسأل أين سيُعرض الفيلم، ومن سيقرر أنه أعجبه، وما الذي يجب أن يفهمه الجمهور في نهايته، وهل يحتاج أي جزء من الخطة إلى موافقة من شخص لا عمله تصوير الأفلام. وآخر هذه الأسئلة يغيّر الجداول أكثر من غيرها، لأن خطوة الموافقة التي لم يُخطَّط لها هي السبب الأكثر شيوعًا لتأخر التصوير أسبوعًا.\n\nوالمحادثة الثانية عن النطاق، مكتوبًا. المخرجات واللغات والنسخ والأطوال وصيغة تسليم كل واحد منها. وهنا تبدأ معظم الخلافات في الإنتاج فعليًا — لا في يوم التصوير ولا حول الجودة، بل لأن شخصين يحملان في رأسهما نسختين مختلفتين من البريف نفسه. والنطاق المكتوب يعني أن ما يُسلَّم هو ما اتُّفق عليه، ويعني أن قائمة المونتاج محادثة قصيرة لا نقاشًا طويلًا.\n\nوفي يوم الإنتاج يدير منتجنا الجدول وموقع التصوير، ويتولى مخرجنا العمل مع الأشخاص أمام الكاميرا، ويتولى طاقم التصوير والصوت الصورة والصوت. ولا يُطلب منك إدارة أي من ذلك. فإذا تغيّر الطقس، أو استدعي المكان الإخلاء، أو تأخر متحدث، أو اتضح أن الضوء لا يعمل في الغرفة التي خططنا لها، فذلك مشكلتنا نحلّها في اللحظة — وهو ما بُني عليه الجدول لاستيعابه.\n\nوبعد التصوير يبدأ المونتاج من اللقطات ومن النطاق المتفق عليه، لا من مزاج. تحصل على نسخة للرد عليها، ونستقبل ملاحظاتك، ونسلّم الأفلام النهائية بكل الصيغ التي تحتاجها قنواتك، بالعربية والإنجليزية بشكل معياري. والمواد الخام ملك لك ومتاحة عند الطلب، لأن المواد المصوّرة ملك لك حتى حين يكون الفيلم مهمتنا نحن أن نصنعه.\n\nوما لن تحصل عليه هو شركة إنتاج تبيعك لقطات لم تطلبها، أو تضيف إلى ملف أعمالها ما لا صلة له بالبريف. وإذا كان عمل أصغر يفي بحاجتك، فسنقول لك ذلك.'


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
    {
      qEn: 'Which cities do you travel to for shoots?',
      aEn: 'Al Khobar is our base and the Eastern Province is home ground, but we produce across Riyadh, Jeddah, Makkah, Tabuk, Abha, and other cities in the Kingdom. Our crew travels with the full kit wherever the shoot is.',
      qAr: 'إلى أي مدين تسافرون للتصوير؟',
      aAr: 'الخبر مقرنا والمنطقة الشرقية أرضنا، لكننا ننتج في الرياض وجدة ومكة وتبوك وأبها ومدن أخرى في المملكة. وينتقل طاقمنا بكامل المعدات إلى أي موقع تصوير.',
    },
    {
      qEn: 'Do you work with client approval and compliance teams?',
      aEn: 'Yes, and we plan for it from the start. If a film needs sign-off from legal, regulatory, clinical, or safety teams, we agree who reviews what, and by when, before the shoot date is fixed.',
      qAr: 'هل تعملون مع فرق الاعتماد والامتثال لدى العملاء؟',
      aAr: 'نعم، ونخطّط لذلك من البداية. إذا كان الفيلم يحتاج اعتمادًا من فريق قانوني أو تنظيمي أو سريري أو للسلامة، نتفق على من يراجع ماذا ومتى قبل تثبيت يوم التصوير.',
    },
    {
      qEn: 'Can one shoot day produce content for several channels?',
      aEn: 'That is usually the plan. A single production day is designed to cover the campaign film, the short-form edits, the interview material, and the stills, so your channels are not each paying for their own shoot.',
      qAr: 'هل يمكن ليوم تصوير واحد أن ينتج محتوى لعدة قنوات؟',
      aAr: 'هذا هو المخطط المعتاد. يُصمَّم يوم الإنتاج الواحد ليغطي فيلم الحملة والمقاطع القصيرة ومادة المقابلات والصور، فلا تدفع كل قناة منك يوم تصوير خاصًا بها.',
    },
    {
      qEn: 'Do you handle filming permits and location clearances?',
      aEn: 'Our producers arrange filming permissions and work with your site team — hotel management, hospital administration, site safety, or your event office — to agree access routes, restricted areas, and required protective equipment before the date is confirmed.',
      qAr: 'هل تتولون أذونات التصوير وتصاريح المواقع؟',
      aAr: 'يتولى منتجونا أذونات التصوير ويعملون مع فريق موقعك — إدارة الفندق أو إدارة المستشفى أو فريق السلامة أو مكتب الفعاليات — للاتفاق على مسارات الدخول والمناطق المقيّدة ومعدات الوقاية المطلوبة قبل تثبيت التاريخ.',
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

      {/* Who across Saudi Arabia commissions film work */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? buyersHeadingAr : buyersHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
          whiteSpace: 'pre-line',
        }}>
          {isArabic ? buyersAr : buyersEn}
        </p>
      </Section>

      {/* What we shoot, service by service */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? workHeadingAr : workHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? workAr : workEn).map((w, i) => (
            <div key={i} style={{
              padding: '1.5rem',
              background: 'var(--color-card)',
              border: '1px solid var(--color-card-border)',
              borderRadius: 'var(--radius)',
            }}>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                color: 'var(--color-text)',
                lineHeight: 1.2,
                marginBottom: '0.75rem',
                letterSpacing: '0.01em',
              }}>
                <Link
                  href={`/${locale}${w.href}`}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  {w.title}
                </Link>
              </p>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
                color: 'var(--color-text-dim)', lineHeight: 1.7,
              }}>
                {w.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* What working with us actually looks like */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? expectHeadingAr : expectHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
          whiteSpace: 'pre-line',
        }}>
          {isArabic ? expectAr : expectEn}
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
            href={`/${locale}/podcast-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {isArabic ? 'إنتاج البودكاست' : 'podcast production'}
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
