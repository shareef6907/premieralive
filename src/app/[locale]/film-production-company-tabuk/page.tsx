import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'film-production-company-tabuk'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'شركة إنتاج أفلام في تبوك | بريمييرا لايف'
    : 'Film Production Company in Tabuk | Premiera Live'
  const description = isArabic
    ? 'إنتاج أفلام في تبوك للفنادق والمطاعم والزراعة والمؤسسات التعليمية. مقرنا في الخبر، ويسافر طاقمنا إلى تبوك ومنطقة نيوم.'
    : 'Film production in Tabuk for hotels, restaurants, agriculture, and institutions. Based in Al Khobar, our crew travels to Tabuk and the NEOM region.'

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'en-SA': `${DOMAIN}/en/${PATH}`,
        'ar-SA': `${DOMAIN}/ar/${PATH}`,
        'x-default': `${DOMAIN}/en/${PATH}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function FilmProductionTabukPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'شركة إنتاج أفلام في تبوك' : 'Film Production Company in Tabuk'

  const h1En = 'Film Production Company in Tabuk'
  const h1Ar = 'شركة إنتاج أفلام في تبوك'

  const heroEn =
    'Premiera Live produces films in Tabuk and the wider Tabuk region for hotels and guest houses on the Red Sea coast, restaurants and food businesses, agricultural producers and packers, universities and schools, healthcare providers, and the companies supplying all of them. Our base is in Al Khobar, and Tabuk is a flown production for us: the crew, the camera and lighting package, and the sound kit travel to the job, and the edit and grade are finished back in Al Khobar. The region has its own subject matter that we do not want to flatten into generic corporate imagery — a coastline that behaves differently from every other coast in the Kingdom, a plain that grows produce under irrigation, a border economy, a young population that studies in the region, and a construction and hospitality cycle running alongside the NEOM corridor. Cameras, lighting, sound, editing, and colour are ours, and nothing is handed to a third party.'
  const heroAr =
    'تنتج بريمييرا لايف الأفلام في تبوك ومنطقة تبوك الأوسع للفنادق والنزلاء على ساحل البحر الأحمر، والمطاعم وشركات الأغذية، ومنتجي الزراعة وتجارها، والجامعات والمدارس، ومقدمي الرعاية الصحية، والشركات التي تخدمهم جميعًا. ومقرنا في الخبر، وتبوك إنتاج يتطلب سفرًا بالنسبة لنا: يتنقل فيه الطاقم وحزمة الكاميرات والإضاءة ومعدات الصوت إلى موقع العمل، ويُنجز المونتاج وتصحيح الألوان في الخبر. وللمنطقة موضوعاتها الخاصة التي لا نريد أن نذيبها في صور مؤسسية عامة — ساحلًا يختلف عن ساحلي المملكة، وسهولًا تنتج محاصيل بالري، واقتصادًا حدوديًا، وشبابًا يدرسون في المنطقة، ودورة بناء وضيافة تسير بالتوازي مع ممر نيوم. أما الكاميرات والإضاءة والصوت والمونتاج وتصحيح الألوان فكلها لنا، ولا يُسلَّم شيء إلى طرف ثالث.'

  const regionHeadingEn = 'Tabuk is the north-west, and it does not film like the coast or the interior'
  const regionHeadingAr = 'تبوك هي الشمال الغربي، وهي لا تُصوَّر كالساحل ولا كالداخل'

  const regionEn =
    'The first thing to understand about a Tabuk shoot is that the light and the landscape here do not match the rest of the Kingdom. The northwest has a Mediterranean climate, not a desert one: winters are cool and wet, summers are hot but drier than the Eastern Province, and the plain inland from the city is dark volcanic basalt and fertile soil rather than sand. That produces a different set of images from a production — olive groves on terraced land, fields worked by people rather than by machine at the scale you see elsewhere, stone that gives the frame a weight the coast cannot. It also produces a different schedule. Winter rain can end an exterior day without warning, which means the day has to be built so that the rain is a contingency rather than a catastrophe, and summer light, while harder than on the coast, is still nothing like the flat overhead glare of the central desert. The coast at Shallal and the harbour area near the city behaves in a third way again: sea haze in the morning, a strong sun that comes in low off the water in the late afternoon, and a background that is never neutral, because the mountains behind Tabuk rise abruptly and give the frame a backdrop you cannot fake. On the production side, the result is that a Tabuk schedule is not a Jeddah schedule with different scenery. The exterior work is placed against the light that actually exists, and the interiors — hotel rooms, clinics, university halls, packing facilities — carry the middle of the day. Sound needs planning as well. The city is a working city with traffic, market activity and aircraft noise on approach to a regional airfield, so a controlled interview is a more realistic setup than a large crew on an open square.'
  const regionAr =
    'أول ما ينبغي فهمه في تصوير داخل تبوك أن الضوء والمنظر هنا لا يشبهان ما في بقية المملكة. فالشمال الغربي له مناخ متوسطي لا صحراوي: فالشتاء بارد وممطر، والصيف حار لكنه أكثر جفافًا من المنطقة الشرقية، والسهل الداخل من المدينة تربة بازلتية سوداء خصبة لا رملية. ينتج عن ذلك صور مختلفة في الإنتاج — بساتين زيتون على أراضٍ مدرّجة، وحقول يعملها الناس قبل الآلات بالمقياس الذي تراه في أماكن أخرى، وحجر يمنح الإطار ثقلًا لا تمنحه الساحل. وينتج كذلك جدولًا مختلفًا. فمطر الشتاء قد ينهي يومًا خارجيًا دون إنذار، وهذا يعني أن اليوم يُبنى بحيث يكون المطر احتمالًا مُدارًا لا كارثة، وأضواء الصيف، وهي أشد من الساحل، ليست أبدًا كشمس صحراء وسط البلاد. أما الساحل في شعلل وميناء المدينة فيسلك طريقة ثالثة: ضباب بحري في الصباح، وشمس قوية تدخل منخفضة من الماء في وقت متأخر من النهار، وخلفية لا تكون محايدة أبدًا، لأن الجبال خلف تبوك ترتفع فجأة وتمنح الإطار خلفية لا يمكن اختلاقها. والنتيجة على مستوى الإنتاج أن جدول تبوك ليس جدول جدة بمنظر مختلف. فالعمل الخارجي يُوضع أمام الضوء الموجود فعلًا، والداخلي — غرف الفنادق والعيادات وقاعات الجامعات ومرافق التغليف — يحمل منتصف اليوم. والصوت يحتاج تخطيطًا كذلك. فالمدينة مدينة عاملة فيها حركة مرور ونشاط أسواق وضجيج طائرات في مراحل الهبوط إلى مطار إقليمي، فيكون الإعداد المقيد للحوار أكثر واقعية من طاقم كبير في ساحة مفتوحة.'

  const clientsHeadingEn = 'Who in Tabuk actually commissions film work'
  const clientsHeadingAr = 'من يطلب إنتاج الأفلام في تبوك فعليًا'

  const clientsEn =
    'Tabuk splits into buyer groups that have almost nothing in common with each other, and each one buys a different kind of film. Coastal hotels and guest houses buy films that sell a stay — the approach along the water, the room with the light coming off the sea, the pool and terrace in the late afternoon, the service, and short-form cuts cut for the booking decision rather than for the website. Restaurants and food businesses buy films that make the kitchen and the produce visible: the preparation at speed, the grill, the dish at the pass, and the packing line for those who also deliver. Agricultural producers, olive and date packers, and greenhouse growers buy films that show a process and a standard, and they often buy them because the buyer is elsewhere in the Kingdom and the film is the explanation. Universities, colleges, and schools buy recruitment, orientation, and programme films, and healthcare providers buy films that prove a service works — reception, access, diagnostics, staff recruitment, and clinical training that has to be accurate enough for the medical team to sign off. Public bodies, non-profits, and local associations buy awareness campaigns and event coverage, and the commercial and construction companies working the region buy the standard range of institutional films, site safety content, and launch films. What all of them share is that the film is shown to people who never saw the place, so every claim in it has to be one the client can defend and every frame has to hold up when someone reviews it later with no context at all.'
  const clientsAr =
    'تنقسم تبوك إلى مجموعات مشترين لا تشترك في شيء تقريبًا، وكل مجموعة تشتري نوعًا مختلفًا من الفيلم. تشتري الفنادق والنزلاء الساحلية أفلامًا تبيع إقامةً — الوصول منارًا على الماء، والغرفة والضوء قادم من البحر، والمسبح والشرفة في وقت متأخر من النهار، والخدمة، ومقاطع قصيرة تُصنع لقرار الحجز لا للموقع. وتشتري المطاعم وشركات الأغذية أفلامًا تُظهر المطبخ والمنتج: التحضير بسرعة، والشوي، والطبق عند التوزيع، وخط التغليف لمن يديرون التوصيل أيضًا. ويشتري المنتجون الزراعيون ومصاّب الزيتون والتمور ومنتجو البيوت البلاستيكية أفلامًا تُظهر عملية ومقيارًا، وغالبًا ما يشترونها لأن المشتري في مكان آخر من المملكة فيكون الفيلم هو الشرح. وتشتري الجامعات والكليات والمدارس أفلامًا للتوظيف والتهيئة والبرامج، ويشتري مقدمو الرعاية الصحية أفلامًا تثبت أن الخدمة تعمل — الاستقبال والدخول وخدمات التشخيص وتوظيف الكوادر وتدريبًا سريريًا لا بد أن يكون دقيقًا بما يكفي ليوافق عليه الفريق الطبي. وتشتري الجهات العامة والجمعيات الأهلية حملات التوعية وتغطية الفعاليات، وتشتري شركات الإنشاء والتجارة العاملة في المنطقة المجموعة المعتادة من الأفلام المؤسسية ومحتوى سلامة المواقع وأفلام الإطلاق. وما يشترك فيه جميعًا أن الفيلم سيُعرض على من لم يَرَ المكان، فيجب أن يكون كل ادعاء فيه قابلًا للدفاع عنه من العميل، وأن تصمد كل لقطة عند مراجعتها لاحقًا دون أي سياق.'

  const servicesHeadingEn = 'What we film in Tabuk and the north-west'
  const servicesHeadingAr = 'ماذا نصوّر في تبوك والشمال الغربي'

  const servicesEn = [
    {
      title: 'Coastal hotel and resort films',
      body: 'Arrival, room and terrace, the sea-facing pool, service, and the wellness side of a stay — built as one guest journey so the film shows the whole experience rather than a set of disconnected views.',
    },
    {
      title: 'Restaurant and food business films',
      body: 'Kitchen and preparation filmed at service speed, the grill, the dish, the dining room, and the packaging and delivery side of a food business that also distributes across the region.',
    },
    {
      title: 'Agriculture, olive, and greenhouse films',
      body: 'Harvest, grading, packing, and quality content filmed on site with the grower, so the process and the standard are shown instead of narrated over stock footage.',
    },
    {
      title: 'University, school, and education films',
      body: 'Recruitment, orientation, programme introductions, and campus films for institutions in Tabuk, produced with the access rules the campus applies to filming.',
    },
    {
      title: 'Healthcare and clinical films',
      body: 'Service-line introductions, reception and wayfinding journeys, staff recruitment content, and clinical training produced under the provider’s own patient-privacy policy.',
    },
    {
      title: 'Project and construction documentation',
      body: 'Progress films, site safety and induction content, and stakeholder updates for the construction and hospitality work running along the north-west corridor and towards NEOM.',
    },
  ]

  const servicesAr = [
    {
      title: 'أفلام الفنادق والمنتجعات الساحلية',
      body: 'الوصول، والغرفة والشرفة، والمسبح المطل على البحر، والخدمة، وجانب العافية في الإقامة — تُبنى كلها كتسلسل واحد فيظهر الفيلم التجربة كاملة بدل مجموعة مشاهد متفرقة.',
    },
    {
      title: 'أفلام المطاعم وشركات الأغذية',
      body: 'المطبخ والتحضير مصوّران بسرعة الخدمة، والشوي، والطبق، وصالة الطعام، والتغليف والتوصيل في شركة أغذية توزّع على المنطقة أيضًا.',
    },
    {
      title: 'أفلام الزراعة الزيتون والبيوت المحمية',
      body: 'الحصاد والفرز والتغليف ومحتوى الجودة، تُصوَّر في الموقع مع المزارع، فيُرى الإنتاج والمقيار بدل أن يُشرحان فوق مشاهد عامة.',
    },
    {
      title: 'أفلام الجامعات والمدارس والتعليم',
      body: 'التوظيف والتهيئة وتقديم البرامج وأفلام الحرم الجامعي للمؤسسات في تبوك، وتُنتج وفق قواعد الدخول التي يطبّقها الحرم على التصوير.',
    },
    {
      title: 'أفلام الرعاية الصحية والعيادات',
      body: 'تقديم خطوط الخدمة، ورحلة الاستقبال وتوجيه الزوار، ومحتوى توظيف الكوادر، وتدريب سريري يُنتج وفق سياسة مقدم الخدمة في خصوصية المرضى.',
    },
    {
      title: 'توثيق المشاريع ومواقع البناء',
      body: 'أفلام متابعة العمل، ومحتوى سلامة المواقع والتأهيل، وتحديثات أصحاب المصلحة لأعمال البناء والضيافة العاملة على ممر الشمالغرب باتجاه نيوم.',
    },
  ]

  const processHeadingEn = 'How a Tabuk production runs'
  const processHeadingAr = 'كيف يسير إنتاج في تبوك'

  const processEn = [
    {
      step: 'Brief and scope',
      body: 'A discovery call covers the goal, the audience, where the film will be used, the languages, and the deliverables. We agree the scope and the locations before anything is booked, and we read the regional calendar — the winter rains, the season the businesses you are filming are busiest, and anything already fixed in the city — before we fix a date.',
    },
    {
      step: 'Permissions and location clearance',
      body: 'Our producers arrange filming permissions and work with the location’s own team — hotel management, restaurant management, campus administration, site safety, or a public body’s events office — to agree access routes, restricted areas, and the protective equipment the crew must wear. We confirm clearance before the shoot date is fixed.',
    },
    {
      step: 'Scouting and schedule design',
      body: 'A producer walks the location in advance, checking the light at the hour you intend to shoot, the route equipment takes from the gate to the set, power availability, noise limits, where the crew can park, and how the season and the weather reshape the running order.',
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
      body: 'تغطي مكالمة تعريفية الهدف والجمهور وأين سيُستخدم الفيلم واللغات والمخرجات. ونتفق على النطاق وعلى المواقع قبل تثبيت أي حجز، ونقرأ تقويم المنطقة — أمطار الشتاء، وموسم ذروة الأعمال التي تصوّرها، وما هو مثبّت في المدينة مسبقًا — قبل تثبيت التاريخ.',
    },
    {
      step: 'الموافقات وتصريح المواقع',
      body: 'يتولى منتجونا أذونات التصوير ويعملون مع فريق الموقع نفسه — إدارة الفندق أو إدارة المطعم أو إدارة الحرم الجامعي أو فريق السلامة أو مكتب الفعاليات في الجهة العامة — للاتفاق على مسارات الدخول والمناطق المقيّدة ومعدات الوقاية الشخصية التي يجب أن يرتديها الطاقم. ونؤكد اكتمال الموافقات قبل تثبيت يوم التصوير.',
    },
    {
      step: 'الاستطلاع وتصميم الجدول',
      body: 'يمشي منتج على الموقع مسبقًا — ويتحقق من الضوء في الساعة التي تنوي التصوير فيها، ومن مسار المعدات من البوابة إلى موقع التصوير، ومن توفّر الكهرباء وحدود الضوضاء، ومن مكان توقف الطاقم، ومن أثر الموسم والطقس في ترتيب سير العمل.',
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

  const logisticsHeadingEn = 'Getting the crew and the equipment to Tabuk'
  const logisticsHeadingAr = 'إيصال الطاقم والمعدات إلى تبوك'

  const logisticsEn =
    'Al Khobar and Tabuk sit on opposite sides of the Kingdom, so a Tabuk job is a national production and we budget it as one. The road distance runs to roughly one thousand and fifty kilometres, which makes the journey a full day of driving and usually an overnight either side of the shoot. The practical answer is to fly: our crew goes from the Eastern Province to Tabuk airport, where scheduled flights arrive, and the city is then a short drive from there. The same arrangement covers the wider region, since the north-west corridor and the NEOM area are reached from the same base rather than from a separate office. Equipment follows the shape of the job — a small interview setup can travel as checked baggage, while a full camera and lighting package for a multi-location campaign is more often moved on our own vehicles or pre-positioned so the crew is not waiting on freight. That separation is deliberate, because the thing that most often delays a shoot is not the filming. It is the equipment arriving somewhere else. Once the crew is on the ground, the working pattern stays the same as any other shoot: a producer on location from the prep day through the wrap, accommodation and local transport arranged in advance, and a clear plan for the parts of the day that cannot be filmed outdoors.'
  const logisticsAr =
    'يقع الخبر وتبوك في طرفَي المملكة، ولذلك يكون العمل في تبوك إنتاجًا وطنيًا ونحسبه كذلك. فالمسافة برًا تبلغ نحو ألف وخمسين كيلومترًا، ما يجعل الرحلة يومًا كاملًا من القيادة ومبيتًا عادةً قبل التصوير وبعده. والجواب العملي المعتاد هو السفر بالطيران: ينتقل طاقمنا من المنطقة الشرقية إلى مطار تبوك حيث تصل الرحلات المجدولة، ثم تكون المدينة مسافة قصيرة بالسيارة من هناك. وينطبق الترتيب نفسه على المنطقة الأوسع، لأن ممر الشمال الغربي ومنطقة نيوم يُوصَلان من القاعدة نفسها لا من مكتب منفصل. وتسير المعدات بحسب شكل العمل — فيسافر إعداد حوار صغير ضمن الأمتعة المسجّلة، بينما تُنقل حزمة الكاميرات والإضاءة الكاملة لحلقة متعددة المواقع غالبًا على سياراتنا الخاصة أو تُهيَّأ مسبقًا بحيث لا ينتظر الطاقم على شحنة. وهذا الفصل مقصود، لأن أكثر ما يؤخر التصوير ليس التصوير نفسه، بل وصول المعدات إلى مكان آخر. وبعد وصول الطاقم إلى الموقع يبقى نمط العمل كما هو في أي تصوير: منتج في الموقع من يوم التحضير حتى يوم الختام، وترتيب الإقامة والنقل المحلي مسبقًا، وخطة واضحة للأجزاء التي لا يمكن تصويرها في الهواء الطلق.'

  const faqData = [
    {
      qEn: 'Are you based in Tabuk, or do you travel in from Al Khobar?',
      aEn: 'We are based in Al Khobar, and that is where the crew, the equipment, and the edit suite live. Tabuk and the north-west region are part of the regular working area for our team, so you get the same team and the same standards there as you do anywhere else — not an imported crew assembled for one job.',
      qAr: 'هل أنتم متمركزون في تبوك أم تصلون من الخبر؟',
      aAr: 'مقرنا في الخبر، وهناك تقيم الطاقم والمعدات واستوديو المونتاج. وتبوك ومنطقة الشمال الغربي جزء من نطاق العمل المعتاد لفريقنا، فتحصل على الفريق نفسه والمعيار نفسه هناك كما في أي مكان آخر — لا على طاقم مستورد يُجمع لهذا العمل وحده.',
    },
    {
      qEn: 'How do you plan a shoot around the north-west weather?',
      aEn: 'Winter rain in the north-west can end an exterior day without warning, so we design the running order so that the weather is a contingency rather than a failure. In practice that means identifying the exteriors that have to happen on a given morning, holding the interiors for the middle of the day, and keeping a second set of locations that work in the rain. We agree the plan with you in advance so the day does not depend on a forecast being right.',
      qAr: 'كيف تخططون للتصوير في ضوء طقس الشمال الغربي؟',
      aAr: 'مطر الشتاء في الشمال الغربي قد ينهي يومًا خارجيًا دون إنذار، فنصمم ترتيب اليوم بحيث يكون الطقس احتمالًا مُدارًا لا فشلًا. ومن ذلك عمليًا: تحديد اللقطات الخارجية التي يجب أن تتم في صباح معيّن، وتخصيص الداخل لمنتصف اليوم، والاحتفاظ بموقع بديل يناسب وقت المطر. ونتفق معك على هذه الخطة مسبقًا حتى لا يعتمد اليوم على صحة التوقعات.',
    },
    {
      qEn: 'Can you film an agricultural operation or a packing facility properly?',
      aEn: 'Yes, and it is work we do rather than something we improvise on the day. We plan the sequence with your agronomy or production team beforehand, film at working speed, and keep the equipment light enough to move around a live line without stopping it. If the film has to be used to show a standard to a buyer, every claim in it has to be one your team would put their name to.',
      qAr: 'هل تصوّرون عملية زراعية أو مرفق تغليف كما يجب؟',
      aAr: 'نعم، وهذا عمل نمارسه لا نبتكره أمام الكاميرا في يوم التصوير. نخطط التسلسل مع فريق الزراعة أو الإنتاج عندك مسبقًا، ونصوّر بسرعة العمل، ونُبقي المعدات خفيفة بما يكفي لتتحرك حول خط قائم دون إيقافه. وإذا كان الفيلم سيُستخدم لعرض مقيار على مشترٍ، فيجب أن يكون كل ادعاء فيه قابلًا للتوقيع عليه من فريقك.',
    },
    {
      qEn: 'Do you cover the NEOM area and the wider north-west corridor?',
      aEn: 'We shoot the north-west corridor and the wider region from our Al Khobar base, so a project in that area is planned and staffed the same way as any other. We do not claim an office in any city other than Al Khobar, so if a project needs a local crew, local fixers, or a specific site arrangement, we will tell you what we can cover and what we will need to arrange with you.',
      qAr: 'هل تغطون منطقة نيوم وممر الشمال الغربي الأوسع؟',
      aAr: 'نصوّر ممر الشمال الغربي والمنطقة الأوسع انطلاقًا من قاعدةنا في الخبر، فالمشروع في تلك المنطقة يُخطط ويُؤمَّن الفريق له بالطريقة نفسها كأي مشروع آخر. ولا ندّعي وجود مكتب في أي مدينة غير الخبر، فإن احتاج المشروع طاقمًا محليًا أو منفّعين محليين أو ترتيبًا خاصًا بموقع بعينه، فسنقول لك ما نستطيع تغطيته وما سنحتاج إلى ترتيبه معك.',
    },
    {
      qEn: 'Can you produce a film in Arabic and English at the same time?',
      aEn: 'Yes. Bilingual productions are our normal. We script natively in both languages, record voiceover in either, and deliver subtitles or captions for whichever channels you publish on.',
      qAr: 'هل تنتجون فيلمًا بالعربية والإنجليزية معًا؟',
      aAr: 'نعم. الإنتاج ثنائي اللغة هو عملنا المعتاد. نكتب السيناريو أصالةً باللغتين، ونسجل التعليق الصوتي بأي منهما، ونسلّم ترجمة أو نصًا فرعيًا للقنوات التي ستنشر فيها.',
    },
    {
      qEn: 'How far in advance should we book a Tabuk shoot?',
      aEn: 'Three to four weeks works for most commercial, hospitality, and event work. Site shoots inside a campus, a clinic, a hotel, or a working packing facility need more lead time, because access approval, filming policy, and health and safety clearance have to be arranged with the location before a date can be confirmed.',
      qAr: 'قبل كم يجب أن نحجز تصويرًا في تبوك؟',
      aAr: 'تكفي ثلاثة إلى أربعة أسابيع لمعظم الأعمال التجارية وفنادق الضيافة والفعاليات. أما التصوير داخل حرم جامعي أو عيادة أو فندق أو مرفق تغليف عامل فيحتاج مهلة أطول، لأن الموافقة على الدخول وسياسة التصوير واعتماد السلامة والصحة تُنَسَّق مع الموقع قبل تأكيد أي تاريخ.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkRiyadh = isArabic ? 'إنتاج الأفلام في الرياض' : 'film production in Riyadh'
  const linkJeddah = isArabic ? 'إنتاج الأفلام في جدة' : 'film production in Jeddah'
  const linkMadinah = isArabic ? 'إنتاج الأفلام في المدينة' : 'film production in Madinah'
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

      {/* Why Tabuk */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? regionHeadingAr : regionHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? regionAr : regionEn}
        </p>
      </Section>

      {/* Who commissions in Tabuk */}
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

      {/* What we film in Tabuk */}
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

      {/* How a Tabuk production runs */}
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
            href={`/${locale}/film-production-company-riyadh`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkRiyadh}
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
            href={`/${locale}/film-production-company-madinah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkMadinah}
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
