import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'film-production-company-madinah'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'شركة إنتاج أفلام في المدينة | بريمييرا لايف'
      : 'Film Production Company in Madinah | Premiera Live',
    description: isArabic
      ? 'إنتاج أفلام في المدينة المنورة للفنادق والمطاعم والقطاع الصحي والمؤسسات التعليمية. مقرنا في الخبر، ويسافر طاقمنا إلى المدينة.'
      : 'Film production in Madinah for hotels, restaurants, healthcare, and institutions. Based in Al Khobar, our crew travels to Madinah.',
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
        ? 'شركة إنتاج أفلام في المدينة | بريمييرا لايف'
        : 'Film Production Company in Madinah | Premiera Live',
      description: isArabic
        ? 'إنتاج أفلام في المدينة المنورة للفنادق والمطاعم والقطاع الصحي والمؤسسات التعليمية. مقرنا في الخبر، ويسافر طاقمنا إلى المدينة.'
        : 'Film production in Madinah for hotels, restaurants, healthcare, and institutions. Based in Al Khobar, our crew travels to Madinah.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'شركة إنتاج أفلام في المدينة | بريمييرا لايف'
        : 'Film Production Company in Madinah | Premiera Live',
      description: isArabic
        ? 'إنتاج أفلام في المدينة المنورة للفنادق والمطاعم والقطاع الصحي والمؤسسات التعليمية. مقرنا في الخبر، ويسافر طاقمنا إلى المدينة.'
        : 'Film production in Madinah for hotels, restaurants, healthcare, and institutions. Based in Al Khobar, our crew travels to Madinah.',
    },
  }
}

export default async function FilmProductionMadinahPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'شركة إنتاج أفلام في المدينة' : 'Film Production Company in Madinah'

  const h1En = 'Film Production Company in Madinah'
  const h1Ar = 'شركة إنتاج أفلام في المدينة'

  const heroEn =
    'Premiera Live produces films in Madinah for hotels, restaurants and food businesses, healthcare providers, educational and public institutions, and the companies that supply them. Our base is in Al Khobar, and Madinah is a cross-country production for us — the crew, the equipment, and the edit suite all travel to the job. We film what the city actually is: hospitality operating on a religious calendar, a food and agriculture economy built on the date palm, healthcare serving a resident and a visiting population at once, and a civic and educational life of its own. Cameras, lighting, sound, editing, and colour are ours, and post-production is finished in-house in Al Khobar rather than handed to a third party.'
  const heroAr =
    'تنتج بريمييرا لايف الأفلام في المدينة المنورة للفنادق والمطاعم وشركات الأغذية ومقدمي الخدمات الصحية والمؤسسات التعليمية والعامة والشركات التي تخدمهم. ومقرنا في الخبر، والمدينة عمل إنتاج عبر البلاد عندنا — يتنقل فيه الطاقم والمعدات واستوديو المونتاج إلى موقع العمل. ونصوّر ما عليه المدينة فعلًا: ضيافة تعمل بتقويم ديني، واقتصاد غذاء وزراعة يقوم على النخلة، ورعاية صحية تخدم السكان والزائرين معًا، وحياة مدنية وتعليمية لها أصولها الخاصة. أما الكاميرات والإضاءة والصوت والمونتاج وتصحيح الألوان فكلها لنا، وتُنجز أعمال ما بعد الإنتاج داخليًا في الخبر لا أن تُسلَّم إلى طرف ثالث.'

  const cityHeadingEn = 'Madinah runs on two calendars at once, and a shoot has to respect both'
  const cityHeadingAr = 'المدينة تعمل بتقويمين في وقت واحد، والتصوير يجب أن يحترم كليهما'

  const cityEn =
    'Two rhythms shape production here, and they do not always agree. The first is the religious calendar: the months around the pilgrim season change who is in the city, when hotels are full, when restaurants are working at their busiest, when the streets are loud, and when a client needs campaign assets urgently rather than on a chosen date. Filming a hotel room at full occupancy is a different job from filming an empty floor, and the difference is decided by the calendar, not by the creative team. The second is the year-round commercial rhythm, which is substantial and is often underestimated because the city is described mainly through the pilgrim months. That year-round business — food production and distribution, healthcare, education, construction, and the institutions that supply them — is what films continuously and what films a company should actually be buying. On the production side, the light and the heat behave like the rest of the inland west: hard, high, and long, which means exterior work belongs at the edges of the day and the middle of the day belongs to interiors that are better for it. But the city is also cooler than the open desert around it, and its built areas have shade, arcades, and covered passages that change what a day can look like. A producer who has not worked the city will plan for the heat and be surprised by the architecture; a producer who has worked it plans for both. Sound has its own rules too. The dense commercial streets and the large public spaces carry traffic, announcements, and service activity, so a controlled interview or a tight documentary frame is a more realistic setup than a large crew on an open plaza.'
  const cityAr =
    'إيقاعان يشكّلان الإنتاج هنا، وهما لا يتفقان دائمًا. الأول هو التقويم الديني: فالشهور التي تسبق موسم الحج وتليه تغيّر من يوجد في المدينة ومتى تمتلئ الفنادق ومتى تعمل المطاعم بكثافة ومتى تصير الشوارع صاخبة ومتى يحتاج عميل إلى مواد حملة على عجل بدل أن يختار تاريخًا. بتصوير غرفة فندق وهي ممتلئة عمل مختلف عن تصوير طابق فارغ، والفارق يحسمه التقويم لا الفريق الإبداعي. والثاني هو الإيقاع التجاري السنوي، وهو كبير ويقلَّل من شأنه غالبًا لأن المدينة تُوصف أساسًا عبر أشهر الحج. لكن هذا العمل السنوي — إنتاج وتوزيع الغذاء، والصحة، والتعليم، والإنشاء، والمؤسسات التي تخدمها — هو ما يُصوَّر باستمرار، وهو ما يجب أن تشتريه شركة فعلًا. وعلى مستوى الإنتاج، يسلك الضوء والحرارة كما في بقية الغرب الداخلي: قوي ومرتفع وطويل، فيعود العمل الخارجي إلى طرفي اليوم ويذهب منتصف اليوم إلى الداخل. لكن المدينة أبرد من الصحراء المفتوحة حولها، ومناطقها المبنية فيها ظلال وأروقة وممرات مغطاة تغيّر شكل اليوم. ومنتج لم يعمل في المدينة سيخطط للحرارة فيفاجئه المعمار، ومنتج عمل فيها يخطط لكليهما. والصوت له قواعده كذلك: فالشوارع التجارية الكثيفة والساحات العامة الكبيرة تحمل حركة المرور والإذاعات ونشاط الخدمات، فيكون الإعداد المقيد لحوار أو إطار وثائقي ضيق أكثر واقعية من طاقم كبير في ساحة مفتوحة.'

  const clientsHeadingEn = 'Who in Madinah actually commissions film work'
  const clientsHeadingAr = 'من يطلب إنتاج الأفلام في المدينة فعليًا'

  const clientsEn =
    'Madinah has a commercial base that runs all year, and it divides into distinct buyer groups with distinct needs. Hotels and serviced apartments buy films that sell a room and a season — arrival sequences, room and amenity walkthroughs, food service, wellness and relaxation areas, and short-form cuts made for the booking decision. Restaurants and food businesses buy films that make a kitchen visible — preparation filmed properly rather than staged badly, the pass, the grill, the dish at the moment it leaves the kitchen, the dining room at service time, and the packaging and delivery side of a food business that many of them also run. Date palm producers, juice and date packers, and agricultural suppliers buy films that show a process and a standard, usually because the buyer is not in the city and the film has to do the explaining. Healthcare providers buy films that prove a service works — reception and wayfinding, consultation access, diagnostic services, staff recruitment, and clinical training that has to be accurate enough for the medical team to approve. Educational institutions buy recruitment and orientation content, and commercial entities buy the standard range — institutional films, safety and induction content for construction sites, product and launch films, and event coverage. What these buyers share is that they are all buying a film that will be shown to people who were not there, so the standard we hold is that every claim in the film must be one the client can defend and every shot must hold up when it is reviewed later by someone who only sees the picture.'
  const clientsAr =
    'للمدينة قاعدة تجارية تعمل طوال العام، وتنقسم إلى مجموعات مشترين لكل منها حاجات مختلفة. تشتري الفنادق والشقق المخدومة أفلامًا تبيع غرفة وموسمًا — تسلسل الوصول، وجولة في الغرف والمرافق، وخدمة الطعام، ومناطق العافية والاسترخاء، ومقاطع قصيرة تُصنع لقرار الحجز. وتشتري المطاعم وشركات الأغذية أفلامًا تُظهر المطبخ — تحضيرًا مصوّرًا بإتقان لا ثقةً بشكل سيئ، وخط التجهيز والشوي، والطبق لحظة خروجه من المطبخ، وصالة الطعام في وقت الخدمة، إلى جانب التغليف والتوصيل في شركات الأغذية التي يديرها كثير منهم. ويشتري منتجو النخيل ومصانع العصير والتمور والموردون الزراعيون أفلامًا تُظهر عملية ومقيارًا، غالبًا لأن المشتري ليس في المدينة، فيكون الفيلم هو الذي يجب أن يشرح. ويشتري مقدمو الرعاية الصحية أفلامًا تثبت أن الخدمة تعمل — الاستقبال والتوجيه، والوصول إلى الاستشارة، وخدمات التشخيص، وتوظيف الكوادر، وتدريبًا سريريًا لا بد أن يكون دقيقًا بما يكفي ليوافق عليه الفريق الطبي. وتشتري المؤسسات التعليمية محتوى توظيف وتهيئة، وتشتري الشركات التجارية المجموعة المعتادة — أفلام مؤسسية، ومحتوى سلامة وتأهيل لمواقع البناء، وأفلام منتجات وإطلاق، وتغطية فعاليات. وما يشترك فيه هؤلاء المشترون أنهم جميعًا يشترون فيلمًا سيُعرض على من لم يكن حاضرًا، والمعيار الذي نلتزم به هو أن يكون كل ادعاء في الفيلم قابلًا للدفاع عنه من العميل، وأن يصمد كل لقطة عند مراجعتها لاحقًا من يرى الصورة فقط.'

  const servicesHeadingEn = 'What we film in Madinah'
  const servicesHeadingAr = 'ماذا نصوّر في المدينة'

  const servicesEn = [
    {
      title: 'Hotel and hospitality films',
      body: 'Arrival, check-in, room and amenity walkthroughs, food and beverage service, wellness areas, and conference spaces — built as one sequence so the film shows the whole guest journey rather than a set of disconnected rooms.',
    },
    {
      title: 'Restaurant and food production films',
      body: 'Kitchen and preparation filmed at service speed, the pass, the dish, the dining room, and the packaging and delivery side of a food business — produced so the food looks the way it tastes and behaves.',
    },
    {
      title: 'Healthcare and clinical films',
      body: 'Institutional films, service-line introductions, reception and wayfinding journeys, and staff recruitment content, produced with the provider’s own policies on patient privacy and with every factual claim reviewed before it is filmed.',
    },
    {
      title: 'Agricultural and date industry films',
      body: 'Harvest and packing process films, quality and grading content, and producer introductions filmed on site, so the process and the standard are shown rather than described in narration.',
    },
    {
      title: 'Corporate and institutional films',
      body: 'Headquarters films, leadership messages, internal communication, and recruitment content for organisations that need the work to carry one consistent tone across departments and audiences.',
    },
    {
      title: 'Event and conference coverage',
      body: 'Conferences, exhibitions, cultural programmes, and corporate gatherings, filmed with planned camera positions and delivered as a highlight reel, speaker edits, and same-day social cuts when the schedule requires them.',
    },
  ]

  const servicesAr = [
    {
      title: 'أفلام الفنادق والضيافة',
      body: 'الوصول والاستلام وجولة في الغرف والمرافق وخدمة الطعام ومناطق العافية ومساحات المؤتمرات — تُبنى كلها كتسلسل واحد فيظهر الفيلم رحلة الضيف كاملة بدل مجموعة غرف متفرقة.',
    },
    {
      title: 'أفلام المطاعم وإنتاج الغذاء',
      body: 'المطبخ والتحضير مصوّران بسرعة الخدمة، وخط التجهيز، والطبق، وصالة الطعام، والتغليف والتوصيل في شركة أغذية — تُنتج بحيث يبدو الطعام كما يُذاق لا كما يُصوَّر على عجل.',
    },
    {
      title: 'أفلام الرعاية الصحية والعيادات',
      body: 'أفلام مؤسسية وتقديم خطوط الخدمة ورحلة الاستقبال وتوجيه الزوار ومحتوى توظيف الكوادر، تُنتج وفق سياسات مقدم الخدمة في خصوصية المرضى ويُراجع كل ادعاء واقعي قبل تصويره.',
    },
    {
      title: 'أفلام الزراعة وصناعة التمور',
      body: 'أفلام الحصاد والتغليف ومحتوى الجودة والفرز وتقديم المنتجين، تُصوَّر في الموقع، فيُرى الإنتاج والمقيار بدل أن يُشرحان في تعليق صوتي.',
    },
    {
      title: 'أفلام الشركات والمؤسسات',
      body: 'أفلام المقر الرئيسي والرسائل القيادية والتواصل الداخلي ومحتوى التوظيف للمؤسسات التي تحتاج العمل ليحمل نبرة واحدة متسقة عبر الأقسام والجمهور.',
    },
    {
      title: 'تغطية الفعاليات والمؤتمرات',
      body: 'مؤتمرات ومعارض وبرامج ثقافية ومناسبات شركات، تُصوَّر بمواقع كاميرات مخطط لها وتُسلَّم كشريط لأبرز اللحظات ومقتطفات للمتحدثين ومقاطع اجتماعية في اليوم ذاته حين تستوجب الجداول ذلك.',
    },
  ]

  const processHeadingEn = 'How a Madinah production runs'
  const processHeadingAr = 'كيف يسير إنتاج في المدينة'

  const processEn = [
    {
      step: 'Brief and scope',
      body: 'A discovery call covers the goal, the audience, where the film will be used, the languages, and the deliverables. We agree the scope and the locations before anything is booked, and we read the city’s calendar — including the pilgrim season and the client’s own peak trading periods — before we fix a date.',
    },
    {
      step: 'Permissions and location clearance',
      body: 'Our producers arrange filming permissions and work with the location’s own team — hotel management, restaurant management, hospital administration, site safety, or the client’s event office — to agree access routes, restricted areas, and the protective equipment the crew must wear. We confirm clearance before the shoot date is fixed.',
    },
    {
      step: 'Scouting and schedule design',
      body: 'A producer walks the location in advance, checking the light at the hour you intend to shoot, the route equipment takes from the gate to the set, power availability, noise limits, where the crew can park, and how the day’s heat and the calendar reshape the running order.',
    },
    {
      step: 'Production day',
      body: 'The crew arrives with cameras, lighting, and sound. Your team focuses on the work and the people on camera; we run the set, the schedule, the breaks, and the contingency for access restrictions, shifting light, or a space that must be cleared before we can set up.',
    },
    {
      step: 'Post-production and delivery',
      body: 'Edit, colour grade, sound mix, and graphics are finished in-house in Al Khobar. Final films are delivered in every format your channels need, in Arabic and English as standard.',
    },
  ]

  const processAr = [
    {
      step: 'الاجتماع وتحديد النطاق',
      body: 'تغطي مكالمة تعريفية الهدف والجمهور وأين سيُستخدم الفيلم واللغات والمخرجات. ونتفق على النطاق وعلى المواقع قبل تثبيت أي حجز، ونقرأ تقويم المدينة — بما فيه موسم الحج ومواسم ذروة عميلك — قبل تثبيت التاريخ.',
    },
    {
      step: 'الموافقات وتصريح المواقع',
      body: 'يتولى منتجونا أذونات التصوير ويعملون مع فريق الموقع نفسه — إدارة الفندق أو إدارة المطعم أو إدارة المستشفى أو فريق السلامة أو مكتب الفعاليات لدى العميل — للاتفاق على مسارات الدخول والمناطق المقيّدة ومعدات الوقاية الشخصية التي يجب أن يرتديها الطاقم. ونؤكد اكتمال الموافقات قبل تثبيت يوم التصوير.',
    },
    {
      step: 'الاستطلاع وتصميم الجدول',
      body: 'يمشي منتج على الموقع مسبقًا — ويتحقق من الضوء في الساعة التي تنوي التصوير فيها، ومن مسار المعدات من البوابة إلى موقع التصوير، ومن توفّر الكهرباء وحدود الضوضاء، ومن مكان توقف الطاقم، ومن أثر حرارة اليوم والتقويم في ترتيب سير العمل.',
    },
    {
      step: 'يوم الإنتاج',
      body: 'يصل الطاقم بالكاميرات والإضاءة والصوت. يركّز فريقك على العمل وعلى الأشخاص أمام الكاميرا، وندير نحن المجموعة والجدول وفترات الراحة والاستجابة لقيود الدخول وتغيّر الضوء أو مساحة تحتاج إخلاء قبل أن نبدأ التركيب.',
    },
    {
      step: 'ما بعد الإنتاج والتسليم',
      body: 'يُنجز المونتاج وتصحيح الألوان ومزج الصوت والجرافيك داخليًا في الخبر. وتُسلَّم الأفلام النهائية بكل الصيغ التي تحتاجها قنواتك، بالعربية والإنجليزية بشكل معياري.',
    },
  ]

  const logisticsHeadingEn = 'Getting the crew and the equipment to Madinah'
  const logisticsHeadingAr = 'إيصال الطاقم والمعدات إلى المدينة'

  const logisticsEn =
    'Al Khobar and Madinah sit at opposite ends of the Kingdom, so a Madinah job is a national production and we budget it as one. The road distance runs to roughly eight hundred and fifty kilometres, which makes the journey a full day of driving and usually an overnight either side of the shoot. The practical answer is to fly: our crew goes from the Eastern Province to Medina airport, where scheduled flights arrive, and the city is then a short drive from there. Equipment follows the shape of the job — a small interview setup can travel as checked baggage, while a full camera and lighting package for a multi-location campaign is more often moved on our own vehicles or pre-positioned so the crew is not waiting on freight. That separation is deliberate, because the thing that most often delays a shoot is not the filming. It is the equipment arriving somewhere else. Once the crew is on the ground, the working pattern stays the same as any other shoot: a producer on location from the prep day through the wrap, accommodation and local transport arranged in advance, and a clear plan for the parts of the day that cannot be filmed outdoors.'
  const logisticsAr =
    'يقع الخبر والمدينة المنورة في طرفَي المملكة، ولذلك يكون العمل في المدينة إنتاجًا وطنيًا ونحسبه كذلك. فالمسافة برًا تبلغ نحو ثمانمئة وخمسين كيلومترًا، ما يجعل الرحلة يومًا كاملًا من القيادة ومبيتًا عادةً قبل التصوير وبعده. والجواب العملي المعتاد هو السفر بالطيران: ينتقل طاقمنا من المنطقة الشرقية إلى مطار المدينة المنورة حيث تصل الرحلات المجدولة، ثم تكون المدينة مسافة قصيرة بالسيارة من هناك. وتسير المعدات بحسب شكل العمل — فيسافر إعداد حوار صغير ضمن الأمتعة المسجّلة، بينما تُنقل حزمة الكاميرات والإضاءة الكاملة لحلقة متعددة المواقع غالبًا على سياراتنا الخاصة أو تُهيَّأ مسبقًا بحيث لا ينتظر الطاقم على شحنة. وهذا الفصل مقصود، لأن أكثر ما يؤخر التصوير ليس التصوير نفسه، بل وصول المعدات إلى مكان آخر. وبعد وصول الطاقم إلى الموقع يبقى نمط العمل كما هو في أي تصوير: منتج في الموقع من يوم التحضير حتى يوم الختام، وترتيب الإقامة والنقل المحلي مسبقًا، وخطة واضحة للأجزاء التي لا يمكن تصويرها في الهواء الطلق.'

  const faqData = [
    {
      qEn: 'Are you based in Madinah, or do you travel in from Al Khobar?',
      aEn: 'We are based in Al Khobar, and that is where the crew, the equipment, and the edit suite live. Madinah is part of the regular working area for our team, so you get the same team and the same standards there as you do anywhere else — not an imported crew assembled for one job.',
      qAr: 'هل أنتم متمركزون في المدينة أم تصلون من الخبر؟',
      aAr: 'مقرنا في الخبر، وهناك تقيم الطاقم والمعدات واستوديو المونتاج. والمدينة جزء من نطاق العمل المعتاد لفريقنا، فتحصل على الفريق نفسه والمعيار نفسه هناك كما في أي مكان آخر — لا على طاقم مستورد يُجمع لهذا العمل وحده.',
    },
    {
      qEn: 'How do you plan around the pilgrim season?',
      aEn: 'The pilgrim season changes who is in the city and how full the hotels are, so we check the calendar before we fix a date and we plan the running order around what the city looks like on the day we are shooting. If the footage you need requires an empty floor or a quiet dining room, that is scheduled outside the busiest weeks, and we tell you that before the booking rather than after.',
      qAr: 'كيف تخططون حول موسم الحج؟',
      aAr: 'موسم الحج يغيّر من يوجد في المدينة ومدى امتلاء الفنادق، لذلك نتحقق من التقويم قبل تثبيت التاريخ، ونبني ترتيب اليوم على ما عليه المدينة يوم التصوير. وإذا كانت اللقطات التي تحتاجها تتطلب طابقًا فارغًا أو صالة طعام هادئة، فتُجدول خارج أكثر الأسابيع ازدحامًا، ونقول لك ذلك قبل الحجز لا بعده.',
    },
    {
      qEn: 'Can you film a kitchen and food service properly?',
      aEn: 'Yes. Food filming is a specific craft and it needs a small crew, controlled light, and a rhythm that matches service rather than fighting it. We plan the menu and the sequence with your kitchen team in advance, shoot at service speed, and keep the equipment light enough to move around a working line.',
      qAr: 'هل تصوّرون المطبخ وخدمة الطعام كما يجب؟',
      aAr: 'نعم. تصوير الطعام حرفية محددة تحتاج طاقمًا صغيرًا وإضاءة مضبوطة وإيقاعًا يطابق الخدمة لا ينازعها. نخطط القائمة والتسلسل مع فريق مطبخك مسبقًا، ونصوّر بسرعة الخدمة، ونُبقي المعدات خفيفة بما يكفي لتتحرك حول خط عمل قائم.',
    },
    {
      qEn: 'How do you handle heat and light in Madinah?',
      aEn: 'Exterior work is scheduled at the start and the end of the day, and the middle is given to interiors — hotel spaces, hospital areas, meeting rooms, and other controlled environments. The city is cooler than the open desert around it and its arcades and covered passages give usable shade, so the running order takes both into account rather than assuming one rule for the whole day.',
      qAr: 'كيف تتعاملون مع الحرارة والضوء في المدينة؟',
      aAr: 'يُجدول العمل الخارجي في بداية اليوم وفي نهايته، ويُخصَّص منتصف اليوم للداخل — مساحات الفنادق ومناطق المستشفيات وقاعات الاجتماعات وغيرها. والمدينة أبرد من الصحراء المفتوحة حولها، ولها أروقة وممرات مغطاة توفّر ظلًا صالحًا للاستخدام، فتأخذ ترتيبات اليوم كلاهما بالحسبان بدل افتراض قاعدة واحدة لليوم كله.',
    },
    {
      qEn: 'Can you produce a film in Arabic and English at the same time?',
      aEn: 'Yes. Bilingual productions are our normal. We script natively in both languages, record voiceover in either, and deliver subtitles or captions for whichever channels you publish on.',
      qAr: 'هل تنتجون فيلمًا بالعربية والإنجليزية معًا؟',
      aAr: 'نعم. الإنتاج ثنائي اللغة هو عملنا المعتاد. نكتب السيناريو أصالةً باللغتين، ونسجل التعليق الصوتي بأي منهما، ونسلّم ترجمة أو نصًا فرعيًا للقنوات التي ستنشر فيها.',
    },
    {
      qEn: 'How far in advance should we book a Madinah shoot?',
      aEn: 'Three to four weeks works for most commercial, hospitality, and event work. Site shoots inside a hospital, a hotel, or a working kitchen need more lead time, because access approval, filming policy, and health and safety clearance have to be arranged with the location before a date can be confirmed.',
      qAr: 'قبل كم يجب أن نحجز تصويرًا في المدينة؟',
      aAr: 'تكفي ثلاثة إلى أربعة أسابيع لمعظم الأعمال التجارية وفنادق الضيافة والفعاليات. أما التصوير داخل مستشفى أو فندق أو مطبخ عامل فيحتاج مهلة أطول، لأن الموافقة على الدخول وسياسة التصوير واعتماد السلامة والصحة تُنَسَّق مع الموقع قبل تأكيد أي تاريخ.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const ctaLabel = isArabic ? 'اتصل بنا للنقاش' : 'Call to Discuss'
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkMakkah = isArabic ? 'إنتاج الأفلام في مكة' : 'film production in Makkah'
  const linkJeddah = isArabic ? 'إنتاج الأفلام في جدة' : 'film production in Jeddah'
  const linkTraining = isArabic ? 'إنتاج فيديوهات التدريب' : 'training video production'
  const linkCorporate = isArabic ? 'أفلام الشركات' : 'corporate video'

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

      {/* Why Madinah */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? cityHeadingAr : cityHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? cityAr : cityEn}
        </p>
      </Section>

      {/* Who commissions in Madinah */}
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

      {/* What we film in Madinah */}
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

      {/* How a Madinah production runs */}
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
            href={`/${locale}/film-production-company-makkah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkMakkah}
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
            href={`/${locale}/training-video-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkTraining}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/corporate-video-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkCorporate}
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
