import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'film-production-company-makkah'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'شركة إنتاج أفلام في مكة | بريمييرا لايف'
      : 'Film Production Company in Makkah | Premiera Live',
    description: isArabic
      ? 'إنتاج أفلام في مكة للفنادق والمراكز الصحية والمقاولين والجهات. مقرنا في الخبر، ويسافر طاقمنا إلى مكة عبر جدة.'
      : 'Film production in Makkah for hotels, healthcare, contractors, and institutions. Based in Al Khobar, our crew travels to Makkah via Jeddah.',
    alternates: {
      canonical,
      languages: {
        'en-SA': `${DOMAIN}/en/${PATH}`,
        'ar-SA': `${DOMAIN}/ar/${PATH}`,
        'x-default': `${DOMAIN}/en/${PATH}`,
      },
    },
    openGraph: {
      title: isArabic
        ? 'شركة إنتاج أفلام في مكة | بريمييرا لايف'
        : 'Film Production Company in Makkah | Premiera Live',
      description: isArabic
        ? 'إنتاج أفلام في مكة للفنادق والمراكز الصحية والمقاولين والجهات. مقرنا في الخبر، ويسافر طاقمنا إلى مكة عبر جدة.'
        : 'Film production in Makkah for hotels, healthcare, contractors, and institutions. Based in Al Khobar, our crew travels to Makkah via Jeddah.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'شركة إنتاج أفلام في مكة | بريمييرا لايف'
        : 'Film Production Company in Makkah | Premiera Live',
      description: isArabic
        ? 'إنتاج أفلام في مكة للفنادق والمراكز الصحية والمقاولين والجهات. مقرنا في الخبر، ويسافر طاقمنا إلى مكة عبر جدة.'
        : 'Film production in Makkah for hotels, healthcare, contractors, and institutions. Based in Al Khobar, our crew travels to Makkah via Jeddah.',
    },
  }
}

export default async function FilmProductionMakkahPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'شركة إنتاج أفلام في مكة' : 'Film Production Company in Makkah'

  const h1En = 'Film Production Company in Makkah'
  const h1Ar = 'شركة إنتاج أفلام في مكة'

  const heroEn =
    'Premiera Live produces films in Makkah for hotels, healthcare providers, contractors, developers, retailers, transport operators, and the institutions that serve the city. Our base is in Al Khobar, and Makkah is a national production for us — a cross-country move west, with the crew, the equipment, and the edit suite all travelling to the job. We film what the city actually is: hospitality and service at scale, healthcare built for residents and visitors at once, construction sites where the urban expansion is visible, and a pilgrim economy that runs on movement, welcome, and care. Cameras, lighting, sound, editing, and colour are ours, and post-production is finished in-house in Al Khobar rather than handed to a third party.'
  const heroAr =
    'تنتج بريمييرا لايف الأفلام في مكة للفنادق ومقدمي الخدمات الصحية والمقاولين والمطورين والموزعين ومشغلي النقل والجهات التي تخدم المدينة. ومقرنا في الخبر، ومكة عمل إنتاج وطني عندنا — انتقال عبر البلاد غربًا، يتنقل معه الطاقم والمعدات واستوديو المونتاج إلى موقع العمل. ونصوّر ما عليه المدينة فعلًا: الضيافة والخدمة على نطاق واسع، والرعاية الصحية المبنية للسكان والزوار معًا، ومواقع البناء حيث يكون التوسع الحضري واضحًا، واقتصاد الحج الذي يقوم على الحركة والترحيب والعناية. أما الكاميرات والإضاءة والصوت والمونتاج وتصحيح الألوان فكلها لنا، وتُنجز أعمال ما بعد الإنتاج داخليًا في الخبر لا أن تُسلَّم إلى طرف ثالث.'

  const makkahHeadingEn = 'Makkah is a city that has to be planned around, not filmed on arrival'
  const makkahHeadingAr = 'مكة مدينة يجب التخطيط لها لا التصوير فيها عند الوصول'

  const makkahEn =
    'A Makkah shoot is decided long before anyone turns a camera on. The city sits in a mountainous desert basin in the west of the Kingdom, so the light is hard and high and the days are long, and the heat is the first thing that has to be built into the schedule rather than suffered through it. Exterior work belongs at the edges of the day — early, and again late — while the middle of the day goes to interiors that are actually better for it: hotel lobbies and corridors, hospital reception and consultation rooms, sales galleries, meeting rooms, production offices, and shaded courtyards. That single scheduling decision usually shapes the whole shoot, and it is the opposite of how a Gulf coastal shoot runs, where the middle of the day is often the strongest light of the day. Sound is the other difference. Dense central districts carry announcements, traffic, service activity, and reverberant stone surfaces, so a controlled interview or a tight documentary frame is a more realistic setup than a large crew on an open square. And there is a working rhythm here that has nothing to do with production: Makkah runs on pilgrimage seasons that move on the Islamic calendar, and those seasons change who is in the city, when streets are busiest, when hotels are full, when a client needs campaign assets urgently, and when the sensible answer is to reschedule. We treat that rhythm as part of the planning, not as an obstacle to it.'
  const makkahAr =
    'يُحسم أمر التصوير في مكة قبل أن يلوّ أحد الكاميرا. فالمدينة تقع في حوض صحراوي محيط بالجبال في غرب المملكة، ولذلك يكون الضوء قويًا مرتفعًا والنهار طويلًا، والحرارة أول ما يجب إدراجه في الجدول لا ما يُتحمَّل بعده. ينتمي العمل الخارجي إلى طرفي اليوم — في البداية ثم في نهايته — بينما يذهب منتصف اليوم إلى الداخل الذي هو أصلح له: بهو الفنادق والممرات، واستقبال المستشفيات وغرف الاستشارة، وصالات البيع وقاعات الاجتماعات، ومكاتب الإنتاج، والأفنية المظللة. وقرار الجدولة هذا يحدد التصوير كله في الغالب، وهو عكس ما يجري في تصوير ساحل الخليج حيث يكون منتصف اليوم غالبًا أقوى ضوء في اليوم. والصوت هو الاختلاف الآخر. فالمناطق المركزية الكثيفة تحمل الإذاعات وحركة المرور ونشاط الخدمات وأسطح الحجر ذات الارتداد، فيكون الإعداد المقيد لحوار أو إطار وثائقي ضيق أكثر واقعية من طاقم كبير في ساحة مفتوحة. وهناك إيقاع عمل في المدينة لا علاقة له بالإنتاج: تعمل مكة على مواسم الحج التي تتغير مع التقويم الهجري، وهذه المواسم تغيّر من يوجد في المدينة ومتى تزدحم الشوارع ومتى تمتلئ الفنادق ومتى يحتاج عميل إلى مواد حملة على عجل ومتى تكون الإجابة الحسنة هي إعادة الجدولة. نتعامل مع هذا الإيقاع كجزء من التخطيط لا كعائق أمامه.'

  const clientsHeadingEn = 'Who in Makkah actually commissions film work'
  const clientsHeadingAr = 'من يطلب إنتاج الأفلام في مكة فعليًا'

  const clientsEn =
    'Makkah has a year-round commercial base that is easy to overlook, because the city is usually described only through its pilgrim seasons. The year-round client list is broader than that, and each group buys something different. Hospitality operators buy films that sell a room, a service, and a season — arrival sequences, amenity walkthroughs, food and beverage preparation, conference facilities, and the kind of short-form cut that reaches someone deciding where to book. Healthcare providers buy films that prove a service works: reception and wayfinding, consultation and diagnostic access, multilingual assistance, pharmacy collection, staff recruitment, and clinical training that has to be accurate enough for the medical team to approve. Contractors and developers buy films that keep thousands of people working to the same procedure — site inductions, task-based safety films, equipment operation briefings, and progress films that give an investor or a subcontractor a clear picture of where the project stands. Retail operators and shopping centres buy launch films, destination introductions, and a steady flow of social edits built from one shoot day. Transport and pilgrimage-service operators buy films that explain a journey without filming anything that is off limits — vehicle walkarounds, airport and terminal transfers, staff and driver introductions, and onboarding content for people new to the operation. Municipal and public institutions buy explanatory and awareness content, where the tone has to stay factual and every claim has to be one the client can defend. What these buyers have in common is that they are not all in the same industry, but they are all in the same city with the same heat, the same seasonal calendar, and the same need for a film that holds up when it is shown to someone who was not on set.'
  const clientsAr =
    'لمكة قاعدة تجارية تعمل طوال العام يسهل إغفالها، لأن المدينة تُوصف عادةً عبر مواسم الحج وحدها. لكن قائمة العملاء السنوية أوسع من ذلك، ولكل مجموعة ما تشتريه بعينه. يشتري مشغّلو الضيافة أفلامًا تبيع غرفة وخدمة وموسمًا — تسلسل الوصول، وجولة في المرافق، وتحضير الطعام والشراب، ومرافق المؤتمرات، والمقطع القصير الذي يصل إلى من يقرر مكان الحجز. ويشتري مقدمو الرعاية الصحية أفلامًا تثبت أن الخدمة تعمل: الاستقبال والتوجيه، والوصول إلى الاستشارة والتشخيص، والمساعدة متعددة اللغات، واستلام الأدوية، وتوظيف الكوادر، وتدريبًا سريريًا لا بد أن يكون دقيقًا بما يكفي ليوافق عليه الفريق الطبي. ويشتري المقاولون والمطورون أفلامًا تُبقي آلاف العمال على إجراء واحد — تأهيل المواقع، وأفلام السلامة المرتبطة بالمهام، وإحاطات تشغيل المعدات، وأفلام الإنجاز التي تمنح المستثمر أو المقاول الباطن صورة واضحة عن موقع المشروع. ويشتري مشغّلو التجزئة والمجمعات التجارية أفلام إطلاق وتقديم وجهات ومجرى مستمر من المقاطع الاجتماعية يبنى من يوم تصوير واحد. ويشغل مشغّلو النقل وخدمات الحج أفلامًا تشرح رحلة دون تصوير ما هو خارج المسموح — جولات في المركبات، ونقل من المطار والمطارات، وتقديم الموظفين والسائقين، ومحتوى تهيئة للعاملين الجدد. وتشتري الجهات البلدية والمؤسسات العامة محتوى تفسيريًا وتوعويًا، يجب أن يبقى نبرته واقعية وأن يكون كل ادعاء يستطيع العميل الدفاع عنه. وما يشترك فيه هؤلاء المشترون أنهم ليسوا في قطاع واحد، لكنهم جميعًا في المدينة نفسها بالحرارة نفسها والتقويم الموسمي نفسه والحاجة نفسها إلى فيلم يصمد أمام من لم يكن حاضرًا عند التصوير.'

  const servicesHeadingEn = 'What we film in Makkah'
  const servicesHeadingAr = 'ماذا نصوّر في مكة'

  const servicesEn = [
    {
      title: 'Hotel and hospitality films',
      body: 'Arrival, check-in, room and amenity walkthroughs, food and beverage service, wellness areas, conference spaces, and event coverage — built as one sequence so the film shows the whole guest journey rather than a set of disconnected rooms.',
    },
    {
      title: 'Healthcare and clinical films',
      body: 'Institutional films, service-line introductions, reception and wayfinding journeys, and staff recruitment content, produced with the provider’s own policies on patient privacy and with every factual claim reviewed before it is filmed.',
    },
    {
      title: 'Construction and industrial safety films',
      body: 'Site inductions, task-based safety films, equipment operation briefings, and progress films made on a live site with the site’s procedures as the source material and the safety team’s rules applied on the day.',
    },
    {
      title: 'Developer and real-estate films',
      body: 'Architectural walkthroughs, amenity films, location-context films, and construction progress updates for developers, with every claim about views, access, and amenities verified by the developer before filming.',
    },
    {
      title: 'Commercials and seasonal campaigns',
      body: 'Campaigns for hospitality, retail, and service brands, cut in versions for television, social, and trade audiences, with bilingual deliverables and a seasonal production window that respects the city’s calendar.',
    },
    {
      title: 'Event and conference coverage',
      body: 'Conferences, exhibitions, cultural programmes, and corporate gatherings, filmed with planned camera positions and delivered as a highlight reel, speaker edits, and same-day social cuts when the schedule requires them.',
    },
  ]

  const servicesAr = [
    {
      title: 'أفلام الفنادق والضيافة',
      body: 'الوصول والاستلام وجولة في الغرف والمرافق وخدمة الطعام ومناطق العافية ومساحات المؤتمرات وتغطية الفعاليات — تُبنى كلها كتسلسل واحد فيظهر الفيلم رحلة الضيف كاملة بدل مجموعة غرف متفرقة.',
    },
    {
      title: 'أفلام الرعاية الصحية والعيادات',
      body: 'أفلام مؤسسية وتقديم خطوط الخدمة ورحلة الاستقبال وتوجيه الزوار ومحتوى توظيف الكوادر، تُنتج وفق سياسات مقدم الخدمة في خصوصية المرضى ويُراجع كل ادعاء واقعي قبل تصويره.',
    },
    {
      title: 'أفلام سلامة البناء والصناعة',
      body: 'أفلام تأهيل المواقع وأفلام السلامة المرتبطة بالمهام وإحاطات تشغيل المعدات وأفلام الإنجاز، تُنتج في موقع عامل وتُبنى على إجراءات الموقع نفسه بوصفها المادة المصدر مع تطبيق قواعد فريق السلامة في يوم التصوير.',
    },
    {
      title: 'أفلام المطورين والعقارات',
      body: 'جولات معمارية وأفلام مرافق وأفلام سياق الموقع وتحديثات الإنجاز للمطورين، ويُتحقق من كل ادعاء عن الإطلالات والخدمات والمرافق من المطور قبل التصوير.',
    },
    {
      title: 'الإعلانات والحملات الموسمية',
      body: 'حملات للعلامات في الضيافة والتجزئة والخدمات، بنسخ مخصصة للتلفزيون والمنصات الاجتماعية والجمهور التجاري، بمخرجات ثنائية اللغة ونافذة إنتاج موسمية تحترم تقويم المدينة.',
    },
    {
      title: 'تغطية الفعاليات والمؤتمرات',
      body: 'مؤتمرات ومعارض وبرامج ثقافية ومناسبات شركات، تُصوَّر بمواقع كاميرات مخطط لها وتُسلَّم كشريط لأبرز اللحظات ومقتطفات للمتحدثين ومقاطع اجتماعية في اليوم ذاته حين تستوجب الجداول ذلك.',
    },
  ]

  const processHeadingEn = 'How a Makkah production runs'
  const processHeadingAr = 'كيف يسير إنتاج في مكة'

  const processEn = [
    {
      step: 'Brief and scope',
      body: 'A discovery call covers the goal, the audience, where the film will be used, the languages, and the deliverables. We agree the scope and the locations before anything is booked, and we check the city’s seasonal calendar before we fix a date.',
    },
    {
      step: 'Permissions and location clearance',
      body: 'Our producers arrange filming permissions and work with the location’s own team — hotel management, hospital administration, site safety, or the client’s event office — to agree access routes, restricted areas, and the protective equipment the crew must wear. We confirm clearance before the shoot date is fixed.',
    },
    {
      step: 'Scouting and schedule design',
      body: 'A producer walks the location in advance, checking the light at the hour you intend to shoot, the route equipment takes from the gate to the set, power availability, noise limits, where the crew can park, and how the day’s heat reshapes the running order.',
    },
    {
      step: 'Production day',
      body: 'The crew arrives with cameras, lighting, and sound. Your team focuses on the work and the people on camera; we run the set, the schedule, the heat breaks, and the contingency for access restrictions, shifting light, or a space that must be cleared before we can set up.',
    },
    {
      step: 'Post-production and delivery',
      body: 'Edit, colour grade, sound mix, and graphics are finished in-house in Al Khobar. Final films are delivered in every format your channels need, in Arabic and English as standard.',
    },
  ]

  const processAr = [
    {
      step: 'الاجتماع وتحديد النطاق',
      body: 'تغطي مكالمة تعريفية الهدف والجمهور وأين سيُستخدم الفيلم واللغات والمخرجات. ونتفق على النطاق وعلى المواقع قبل تثبيت أي حجز، ونتأكد من تقويم المدينة الموسمي قبل تثبيت التاريخ.',
    },
    {
      step: 'الموافقات وتصريح المواقع',
      body: 'يتولى منتجونا أذونات التصوير ويعملون مع فريق الموقع نفسه — إدارة الفندق أو إدارة المستشفى أو فريق السلامة أو مكتب الفعاليات لدى العميل — للاتفاق على مسارات الدخول والمناطق المقيّدة ومعدات الوقاية الشخصية التي يجب أن يرتديها الطاقم. ونؤكد اكتمال الموافقات قبل تثبيت يوم التصوير.',
    },
    {
      step: 'الاستطلاع وتصميم الجدول',
      body: 'يمشي منتج على الموقع مسبقًا — ويتحقق من الضوء في الساعة التي تنوي التصوير فيها، ومن مسار المعدات من البوابة إلى موقع التصوير، ومن توفّر الكهرباء وحدود الضوضاء، ومن مكان توقف الطاقم، ومن أثر حرارة اليوم في ترتيب سير العمل.',
    },
    {
      step: 'يوم الإنتاج',
      body: 'يصل الطاقم بالكاميرات والإضاءة والصوت. يركّز فريقك على العمل وعلى الأشخاص أمام الكاميرا، وندير نحن المجموعة والجدول وفترات الراحة من الحرارة والاستجابة لقيود الدخول وتغيّر الضوء أو مساحة تحتاج إخلاء قبل أن نبدأ التركيب.',
    },
    {
      step: 'ما بعد الإنتاج والتسليم',
      body: 'يُنجز المونتاج وتصحيح الألوان ومزج الصوت والجرافيك داخليًا في الخبر. وتُسلَّم الأفلام النهائية بكل الصيغ التي تحتاجها قنواتك، بالعربية والإنجليزية بشكل معياري.',
    },
  ]

  const logisticsHeadingEn = 'Getting the crew and the equipment to Makkah'
  const logisticsHeadingAr = 'إيصال الطاقم والمعدات إلى مكة'

  const logisticsEn =
    'Al Khobar and Makkah are at opposite ends of the Kingdom, so a Makkah job is a national production and we budget it as one. The distance by road runs to roughly nine hundred kilometres, which makes the journey a full day of driving and usually an overnight either side of the shoot. The usual practical answer is to fly: our crew goes from the Eastern Province to Jeddah, where scheduled flights arrive, and Makkah is then reached by road from there. Equipment follows the same principle in the shape of the job — a small interview setup can travel as checked baggage, while a full camera and lighting package for a multi-location campaign is more often moved on our own vehicles or pre-positioned so the crew is not waiting on freight. That separation is deliberate, because the thing that most often delays a shoot is not the filming. It is the equipment arriving somewhere else. Once the crew is on the ground, the working pattern stays the same as any other shoot: a producer on location from the prep day through the wrap, accommodation and local transport arranged in advance, and a clear plan for the parts of the day that cannot be filmed outdoors.'
  const logisticsAr =
    'يقع الخبر ومكة في طرفَي المملكة، ولذلك يكون العمل في مكة إنتاجًا وطنيًا ونحسبه كذلك. فالمسافة برًا تبلغ نحو تسعمئة كيلومتر، ما يجعل الرحلة يومًا كاملًا من القيادة ومبيتًا عادةً قبل التصوير وبعده. والجواب العملي المعتاد هو السفر بالطيران: ينتقل طاقمنا من المنطقة الشرقية إلى جدة حيث تصل الرحلات المجدولة، ثم تُقطع مكة برًا من هناك. وتتبع المعدات المبدأ نفسه بحسب شكل العمل — فيسافر إعداد حوار صغير ضمن الأمتعة المسجّلة، بينما تُنقل حزمة الكاميرات والإضاءة الكاملة لحلقة متعددة المواقع غالبًا على سياراتنا الخاصة أو تُهيَّأ مسبقًا بحيث لا ينتظر الطاقم على شحنة. وهذا الفصل مقصود، لأن أكثر ما يؤخر التصوير ليس التصوير نفسه، بل وصول المعدات إلى مكان آخر. وبعد وصول الطاقم إلى الموقع يبقى نمط العمل كما هو في أي تصوير: منتج في الموقع من يوم التحضير حتى يوم الختام، وترتيب الإقامة والنقل المحلي مسبقًا، وخطة واضحة للأجزاء التي لا يمكن تصويرها في الهواء الطلق.'

  const faqData = [
    {
      qEn: 'Are you based in Makkah, or do you travel in from elsewhere?',
      aEn: 'We are based in Al Khobar, and that is where the crew, the equipment, and the edit suite live. Makkah is part of the regular working area for our team, which is why we can produce there without an imported crew or a travel premium.',
      qAr: 'هل أنتم متمركزون في مكة أم تصلون من مكان آخر؟',
      aAr: 'مقرنا في الخبر، وهناك تقيم الطاقم والمعدات واستوديو المونتاج. ومكة جزء من نطاق العمل المعتاد لفريقنا، ولذلك ننتج فيها دون طاقم مستورد وبلا رسوم سفر.',
    },
    {
      qEn: 'How does your crew travel to Makkah, and how long does it take?',
      aEn: 'Al Khobar and Makkah sit at opposite ends of the Kingdom. The crew usually flies to Jeddah and then transfers to Makkah by road, which is faster than driving the whole distance. The equipment travels the same way as the job needs, and for a full camera and lighting package we move it on our own vehicles or position it in advance.',
      qAr: 'كيف يسافر طاقمنا إلى مكة، وكم يستغرق ذلك؟',
      aAr: 'يقع الخبر ومكة في طرفَي المملكة. يسافر الطاقم عادةً بالطيران إلى جدة ثم ينتقل برًا إلى مكة، وهو أسرع من قيادة المسافة كاملة. وتسير المعدات بحسب ما يقتضيه العمل، وفي حزمة الكاميرات والإضاءة الكاملة ننقلها على سياراتنا الخاصة أو نهيئها مسبقًا.',
    },
    {
      qEn: 'Can you film inside the Haram or right next to it?',
      aEn: 'Not as a routine commercial booking. Filming in and around the Haram is subject to official authorisation and to site, security, and worship-related restrictions that we do not control, so access is never something we promise in advance. What we do reliably is shoot the wider city — hotels, healthcare sites, commercial streets, developments, and venues — where the film is usually meant to be seen anyway.',
      qAr: 'هل تصوّرون داخل الحرم أو بجواره مباشرة؟',
      aAr: 'ليس بحجز تجاري معتاد. فالتصوير في محيط الحرم وخارجه مشروط بتصريح رسمي وبقيود الموقع والأمن والعبادة التي لا نتحكم فيها، ولذلك لا نعد سلفًا بالوصول. وما نضمنه هو التصوير في المدينة الأوسع — الفنادق والمراكز الصحية والشوارع التجارية والمشاريع والقاعات — حيث يُفترض أن يُشاهد الفيلم.',
    },
    {
      qEn: 'How do you plan a shoot day around Makkah’s heat?',
      aEn: 'Exterior work is scheduled at the start and the end of the day, and the middle is given to interiors — hotel spaces, hospital areas, meeting rooms, and other controlled environments that are better in the heat anyway. The running order is built around that, with breaks and shade planned in rather than added when the crew is already tired.',
      qAr: 'كيف تخططون ليوم تصوير في مكة في ظل الحرارة؟',
      aAr: 'يُجدول العمل الخارجي في بداية اليوم وفي نهايته، ويُخصَّص منتصف اليوم للداخل — مساحات الفنادق ومناطق المستشفيات وقاعات الاجتماعات وغيرها من البيئات المضبوطة التي هي أصلح في الحرارة. وتُبنى ترتيبات اليوم على هذا الأساس، فتُخطَّط الاستراحات والظلال قبل التعب لا بعده.',
    },
    {
      qEn: 'Can you produce a film in Arabic and English at the same time?',
      aEn: 'Yes. Bilingual productions are our normal. We script natively in both languages, record voiceover in either, and deliver subtitles or captions for whichever channels you publish on.',
      qAr: 'هل تنتجون فيلمًا بالعربية والإنجليزية معًا؟',
      aAr: 'نعم. الإنتاج ثنائي اللغة هو عملنا المعتاد. نكتب السيناريو أصالةً باللغتين، ونسجل التعليق الصوتي بأي منهما، ونسلّم ترجمة أو نصًا فرعيًا للقنوات التي ستنشر فيها.',
    },
    {
      qEn: 'How far in advance should we book a Makkah shoot?',
      aEn: 'Three to four weeks works for most commercial, hospitality, and event work. Site shoots inside a construction site, a hospital, or a hotel need more lead time, because safety clearance, access approval, and filming policy have to be arranged with the location before a date can be confirmed.',
      qAr: 'قبل كم يجب أن نحجز تصويرًا في مكة؟',
      aAr: 'تكفي ثلاثة إلى أربعة أسابيع لمعظم الأعمال التجارية وفنادق الضيافة والفعاليات. أما التصوير داخل موقع بناء أو مستشفى أو فندق فيحتاج مهلة أطول، لأن اعتماد السلامة والموافقة على الدخول وسياسة التصوير تُنَسَّق مع الموقع قبل تأكيد أي تاريخ.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const ctaLabel = isArabic ? 'اتصل بنا للنقاش' : 'Call to Discuss'
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkCorporate = isArabic ? 'أفلام الشركات' : 'corporate video'
  const linkTraining = isArabic ? 'إنتاج فيديوهات التدريب' : 'training video production'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkJeddah = isArabic ? 'إنتاج الأفلام في جدة' : 'film production in Jeddah'
  const linkRiyadh = isArabic ? 'إنتاج الأفلام في الرياض' : 'film production in Riyadh'
  const linkMadinah = isArabic ? 'إنتاج الأفلام في المدينة' : 'film production in Madinah'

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
              { '@type': 'ListItem', name: cornerLabel, item: `https://www.premieralive.com/${locale}/${PATH}`, position: 2 },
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
        <Link href={`/${locale}/film-production-company-saudi-arabia`} style={{ color: 'inherit', textDecoration: 'none' }}>
          {isArabic ? 'إنتاج الأفلام' : 'Film Production'}
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--color-text-dim)' }}>{cornerLabel}</span>
      </div>

      {/* H1 + Hero */}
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

      {/* Why Makkah */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? makkahHeadingAr : makkahHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? makkahAr : makkahEn}
        </p>
      </Section>

      {/* Who commissions in Makkah */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? clientsHeadingAr : clientsHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? clientsAr : clientsEn}
        </p>
      </Section>

      {/* What we film in Makkah */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? servicesHeadingAr : servicesHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? servicesAr : servicesEn).map((s, i) => (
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
                {s.title}
              </p>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
                color: 'var(--color-text-dim)', lineHeight: 1.7,
              }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* How a Makkah production runs */}
      <Section elevated>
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
          {(isArabic ? processAr : processEn).map((s, i) => (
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
                {String(i + 1).padStart(2, '0')} — {s.step}
              </p>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
                color: 'var(--color-text-dim)', lineHeight: 1.6,
              }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Logistics */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? logisticsHeadingAr : logisticsHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? logisticsAr : logisticsEn}
        </p>
      </Section>

      {/* FAQ */}
      <Section elevated>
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
          <span style={{ color: 'var(--color-text-dim)' }}>{relatedLabel}{' '}</span>
          <Link
            href={`/${locale}/film-production-company-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPillar}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/corporate-video-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkCorporate}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/training-video-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkTraining}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-jeddah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkJeddah}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-riyadh`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkRiyadh}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-madinah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkMadinah}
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
