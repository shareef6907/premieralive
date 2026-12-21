import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'film-production-company-abha'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'شركة إنتاج أفلام في أبها | بريمييرا لايف'
    : 'Film Production Company in Abha | Premiera Live'
  const description = isArabic
    ? 'إنتاج أفلام في أبها ومرتفعات عسير للفنادق والضيافة والفرق الحكومية والمؤسسات. مقرنا في الخبر، ويسافر طاقمنا إلى أبها.'
    : 'Film production in Abha and the Asir highlands for hotels, hospitality, government teams and institutions. Based in Al Khobar, our crew travels to Abha.'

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

export default async function FilmProductionAbhaPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'شركة إنتاج أفلام في أبها' : 'Film Production Company in Abha'

  const h1En = 'Film Production Company in Abha'
  const h1Ar = 'شركة إنتاج أفلام في أبها'

  const heroEn =
    'Premiera Live produces films in Abha and across the Asir highlands for hotels and resorts on the Abha plateau, restaurants and cafés, coffee and honey producers, government and municipal teams, universities and colleges, healthcare providers, and the companies that serve them. Our base is in Al Khobar, and Abha is a flown production for us: the crew, the camera and lighting package, and the sound kit travel to the job, and the edit and grade are finished back in Al Khobar. The highlands do not photograph like the coast and they do not photograph like the desert, and that difference is the whole reason the city deserves its own page rather than a line in a Kingdom-wide list. The light is cooler and softer, the elevation changes the way a day runs, the architecture carries a distinct local craft in its shutters and stone, and there is a heritage and agricultural layer here that has no equivalent anywhere else in the country. Cameras, lighting, sound, editing, and colour are ours, and nothing is handed to a third party.'
  const heroAr =
    'تنتج بريمييرا لايف الأفلام في أبها وعسير المرتفعات للفنادق والمنتجعات في هضبة أبها، والمطاعم والمقاهي، ومنتجي البن والعسل، والفرق الحكومية والبلدية، والجامعات والكليات، ومقدمي الرعاية الصحية، والشركات التي تخدمهم جميعًا. ومقرنا في الخبر، وأبها إنتاج يتطلب سفرًا بالنسبة لنا: يتنقل فيه الطاقم وحزمة الكاميرات والإضاءة ومعدات الصوت إلى موقع العمل، ويُنجز المونتاج وتصحيح الألوان في الخبر. فالمرتفعات لا تُصوَّر كما الساحل ولا كما الصحراء، وهذا الاختلاف هو السبب كله في أن تستحق هذه المدينة صفحة خاصة بها بدل سطرًا في قائمة تغطي المملكة. فالضوء هنا أبرد وأنعم، والارتفاع يغيّر سير اليوم، والعمارة تحمل حرفًا محليًا مميزًا في مصاريعها وحجارها، وهناك طبقة تراثية وزراعية هنا لا لها نظير في أي مكان آخر في المملكة. أما الكاميرات والإضاءة والصوت والمونتاج وتصحيح الألوان فكلها لنا، ولا يُسلَّم شيء إلى طرف ثالث.'

  const regionHeadingEn = 'Abha is a highland city, and the camera behaves differently there'
  const regionHeadingAr = 'أبها مدينة مرتفعة، والكاميرا تتصرف هناك على نحو مختلف'

  const regionEn =
    'The first thing a crew has to unlearn in Abha is the light they came to expect. The Eastern Province and the coast deliver hard, direct sun most of the year, and a production there is built around controlling it. Abha sits high, and the air is cooler and thinner, which softens the sun and keeps a level of ambient fill in the frame that a coastal shoot does not get for free. Cloud can build over the ridgeline in the afternoon and stay there, which is useful and unpredictable at the same time. It means the day is not a straight race from sunrise to sunset; it has a variable light section in the middle, and the schedule has to be written to take advantage of that rather than to complain about it. The other thing that changes is movement. Abha is built on hills, and hills mean that every location is a different altitude from the last. You drive twenty minutes and the light is different, the temperature is different, and the sky in the background is different. A producer who has scouted properly can use that. A producer who has not ends up with a film whose shots do not belong to one another. Sound carries differently in a highland city too, where the air is drier, the streets are steep, and the reverberation inside a traditional stone or mud-brick building is not what it is in a glass-fronted coastal venue. We scout for all of it. The heritage villages in the Asir region, where houses carry the distinctive Asir latticework, are a particular case: they are beautiful, they hold light in a way modern interiors do not, and they need the shot list designed around what the building can hold rather than around what a location scout would fill in on a form.'
  const regionAr =
    'أول ما ينبغي أن يتخلص منه الطاقم في أبها هو الضوء الذي اعتاد عليه. فالمنطقة الشرقية والساحل يقدّمان شمسًا قوية مباشرة معظم العام، والإنتاج هناك يُبنى حول ضبطها. أما أبها فمرتفعة، والهواء فيها أبرد وأخف، فيصبح الضوء ألين ويحتفظ الإطار بدرجة من الإضاءة المحيطة لا تأتيه من تلقاء نفسها كما في التصوير الساحلي. وقد تتجمع السحب فوق خط الجبال في فترة الظهيرة وتبقى هناك، وهذا مفيد ومتوقع في الوقت نفسه. فاليوم ليس سباقًا متصلًا من الشروق إلى الغروب، بل له قسم متغير من الضوء في المنتصف، ويجب أن يُكتب الجدول للاستفادة من ذلك لا للشكوى منه. والأمر الثاني الذي يتغير هو الحركة. فأبها مبنية على تلال، والتلال تعني أن كل موقع على ارتفاع مختلف عن الذي قبله. تقود عشرين دقيقة فيتغير الضوء، وتغير الحرارة، وتغير السماء في الخلفية. والمنتج الذي استكشف الموقع جيدًا يستطيع استثمار ذلك، أما الذي لم يستكشف فيخرج بفيلم لا تنتمي لقطاته إلى بعضها. كما أن انتقال الصوت يختلف في مدينة مرتفعة، لأن الهواء فيها أكثر جفافًا والشوارع شديدة الانحدار، والصدى داخل مبنى حجري أو من الطين التقليدي ليس كما هو في قاعة ساحلية زجاجية. ونستكشف كل ذلك. أما القرى التراثية في منطقة عسير، حيث تحمل البيوت شبك عسير المميز، فهي حالة خاصة: فهي جميلة، وتحفظ الضوء بطريقة لا تحفظها المباني الحديثة، وتحتاج تصميم قائمة اللقطات حول ما يحتمله المبنى لا حول ما يعبّئه مسؤول استكشاف المواقع في نموذج.'
  const clientsHeadingEn = 'Who in Abha actually commissions film work'
  const clientsHeadingAr = 'من يطلب إنتاج الأفلام في أبها فعليًا'

  const clientsEn =
    'Abha splits into buyer groups that buy genuinely different things. Hotels and resorts on the plateau buy films that sell a stay in cooler weather — the terrace in the evening, the view over the mountains, the room in the late afternoon, the service, and short-form cuts made for the booking decision rather than for the website. Restaurants and cafés buy films that make the food visible: the preparation, the grill, the dish, the coffee being poured, the pastry case. Coffee roasters and honey producers in the region buy films that show a process and a standard, and often buy them precisely because the buyer is elsewhere in the Kingdom and the film has to do the explaining. Government and municipal teams buy institutional films, awareness campaigns, and event coverage, and they need them in a register that is formal without being stiff. Universities, colleges, and schools buy recruitment and orientation films. Healthcare providers buy films that prove a service works, including clinical training content accurate enough for a medical team to approve. The construction, hospitality development, and retail businesses working the region buy launch films, site documentation, and the standard range of institutional content. What all of them share is that the film is shown to people who have never seen Abha, so every claim in it has to be defensible and every frame has to hold up when someone reviews it later with no context at all.'
  const clientsAr =
    'تنقسم أبها إلى مجموعات مشترين تشتري أشياء مختلفة فعلًا. فالفنادق والمنتجعات في الهضبة تشتري أفلامًا تبيع إقامةً في جو معتدل — الشرفة في المساء، والإطلالة على الجبال، والغرفة في وقت متأخر من النهار، والخدمة، ومقاطع قصيرة صُنعت لقرار الحجز لا للموقع. وتشتري المطاعم والمقاهي أفلامًا تُظهر الطعام: التحضير، والشوي، والطبق، وصب القهوة، وواجهة الحلويات. ويشتري محمّصو البن ومنتجو العسل في المنطقة أفلامًا تُظهر عملية ومقيارًا، وغالبًا ما يشترونها تحديدًا لأن المشتري في مكان آخر من المملكة فيحتاج الفيلم إلى أن يقوم مقام الشرح. وتشتري الفرق الحكومية والبلدية أفلامًا مؤسسية وحملات توعية وتغطية فعاليات، وتحتاجها بلغة رسمية دون تصلّب. وتشتري الجامعات والكليات والمدارس أفلامًا للتوظيف والتهيئة. ويشتري مقدمو الرعاية الصحية أفلامًا تثبت أن الخدمة تعمل، ومنها محتوى تدريب سريري دقيق بما يكفي ليوافق عليه فريق طبي. وتشتري شركات الإنشاء وتطوير الضيافة والتجزئة العاملة في المنطقة أفلام إطلاق وتوثيق مواقع والمحتوى المؤسسي المعتاد. وما يشترك فيه جميعًا أن الفيلم سيُعرض على من لم يَرَ أبها قط، فيجب أن يكون كل ادعاء فيه قابلًا للدفاع عنه، وأن تصمد كل لقطة عند مراجعتها لاحقًا دون أي سياق.'

  const servicesHeadingEn = 'What we film in Abha and the Asir region'
  const servicesHeadingAr = 'ماذا نصوّر في أبها ومنطقة عسير'

  const servicesEn = [
    {
      title: 'Hotel, resort, and highland hospitality films',
      body: 'Arrival, the room, the terrace, the mountain view, the pool and outdoor area, and the service — built as one guest journey so the film shows the whole stay rather than a set of disconnected views.',
    },
    {
      title: 'Restaurant, café, and coffee films',
      body: 'Kitchen and preparation filmed at service speed, the grill, the dish, the coffee being roasted and poured, the dining room, and the food businesses that also distribute across the region.',
    },
    {
      title: 'Coffee, honey, and agricultural producer films',
      body: 'Harvest, grading, roasting, packing, and quality content filmed on site with the producer, so the process and the standard are shown instead of narrated over stock footage.',
    },
    {
      title: 'Government, municipal, and institutional films',
      body: 'Institutional films, awareness campaigns, service explainers, and event coverage produced in a formal register that still reads clearly to the public it addresses.',
    },
    {
      title: 'University, college, and school films',
      body: 'Recruitment, orientation, programme introductions, and campus films for institutions in Abha, produced within the access rules the campus applies to filming.',
    },
    {
      title: 'Healthcare and clinical films',
      body: 'Service-line introductions, reception and wayfinding journeys, staff recruitment content, and clinical training produced under the provider’s own patient-privacy policy.',
    },
  ]

  const servicesAr = [
    {
      title: 'أفلام الفنادق والمنتجعات والضيافة الجبلية',
      body: 'الوصول، والغرفة، والشرفة، والإطلالة على الجبال، والمسبح والمكان الخارجي، والخدمة — تُبنى كلها كتسلسل واحد فيظهر الفيلم الإقامة كاملة بدل مجموعة مشاهد متفرقة.',
    },
    {
      title: 'أفلام المطاعم والمقاهي والبن',
      body: 'المطبخ والتحضير مصوّران بسرعة الخدمة، والشوي، والطبق، وتحميص البن وصبّه، وصالة الطعام، وشركات الأغذية التي توزّع على المنطقة أيضًا.',
    },
    {
      title: 'أفلام البن والعسل والمنتجين الزرعيين',
      body: 'الحصاد والفرز والتحميص والتغليف ومحتوى الجودة، تُصوَّر في الموقع مع المنتج، فيُرى الإنتاج والمقيار بدل أن يُشرحان فوق مشاهد عامة.',
    },
    {
      title: 'أفلام الجهات الحكومية والبلدية والمؤسسات',
      body: 'أفلام مؤسسية وحملات توعية وشروحات للخدمات وتغطية فعاليات، تُنتج بلغة رسمية تبقى واضحة لجمهورها العام.',
    },
    {
      title: 'أفلام الجامعات والكليات والمدارس',
      body: 'التوظيف والتهيئة وتقديم البرامج وأفلام الحرم الجامعي للمؤسسات في أبها، وتُنتج وفق قواعد الدخول التي يطبّقها الحرم على التصوير.',
    },
    {
      title: 'أفلام الرعاية الصحية والعيادات',
      body: 'تقديم خطوط الخدمة، ورحلة الاستقبال وتوجيه الزوار، ومحتوى توظيف الكوادر، وتدريب سريري يُنتج وفق سياسة مقدم الخدمة في خصوصية المرضى.',
    },
  ]

  const processHeadingEn = 'How an Abha production runs'
  const processHeadingAr = 'كيف يسير إنتاج في أبها'

  const processEn = [
    {
      step: 'Brief and scope',
      body: 'A discovery call covers the goal, the audience, where the film will be used, the languages, and the deliverables. We agree the scope and the locations before anything is booked, and we read the local calendar — the season your business is busiest, the festival and event dates already fixed in the city, and the weather pattern of the highlands — before we fix a date.',
    },
    {
      step: 'Permissions and location clearance',
      body: 'Our producers arrange filming permissions and work with the location’s own team — hotel management, restaurant management, campus administration, a government team’s communications office, or a site safety officer — to agree access routes, restricted areas, and the protective equipment the crew must wear. We confirm clearance before the shoot date is fixed.',
    },
    {
      step: 'Scouting and schedule design',
      body: 'A producer walks the location in advance, checking the light at the hour you intend to shoot, the route equipment takes from the gate to the set, power availability, noise limits, where the crew can park, and how the elevation and the changing midday cloud reshape the running order.',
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
      body: 'تغطي مكالمة تعريفية الهدف والجمهور وأين سيُستخدم الفيلم واللغات والمخرجات. ونتفق على النطاق وعلى المواقع قبل تثبيت أي حجز، ونقرأ التقويم المحلي — وموسم ذروة أعمالك، وتواريخ المهرجانات والفعاليات المثبتة في المدينة مسبقًا، ونمط طقس المرتفعات — قبل تثبيت التاريخ.',
    },
    {
      step: 'الموافقات وتصريح المواقع',
      body: 'يتولى منتجونا أذونات التصوير ويعملون مع فريق الموقع نفسه — إدارة الفندق أو إدارة المطعم أو إدارة الحرم الجامعي أو مكتب الاتصال في الجهة الحكومية أو مسؤول سلامة الموقع — للاتفاق على مسارات الدخول والمناطق المقيّدة ومعدات الوقاية الشخصية التي يجب أن يرتديها الطاقم. ونؤكد اكتمال الموافقات قبل تثبيت يوم التصوير.',
    },
    {
      step: 'الاستطلاع وتصميم الجدول',
      body: 'يمشي منتج على الموقع مسبقًا، ويتحقق من الضوء في الساعة التي تنوي التصوير فيها، ومن مسار المعدات من البوابة إلى موقع التصوير، ومن توفّر الكهرباء وحدود الضوضاء، ومن مكان توقف الطاقم، ومن أثر الارتفاع وتغيّر السحب عند الظهيرة في ترتيب سير العمل.',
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

  const logisticsHeadingEn = 'Getting the crew and the equipment to Abha'
  const logisticsHeadingAr = 'إيصال الطاقم والمعدات إلى أبها'

  const logisticsEn =
    'Al Khobar and Abha sit at opposite ends of the Kingdom, so an Abha job is a national production and we budget it as one. The practical answer is to fly: our crew goes from the Eastern Province to Abha airport, where scheduled flights arrive, and the city is then a short drive from there. The same arrangement covers the wider Asir region, because the highlands are reached from the same base rather than from a separate office. Equipment follows the shape of the job — a small interview setup can travel as checked baggage, while a full camera and lighting package for a multi-location campaign is more often moved on our own vehicles or pre-positioned so the crew is not waiting on freight. That separation is deliberate, because the thing that most often delays a shoot is not the filming. It is the equipment arriving somewhere else. Once the crew is on the ground, the working pattern stays the same as any other shoot: a producer on location from the prep day through the wrap, accommodation and local transport arranged in advance, and a clear plan for the parts of the day that cannot be filmed outdoors. For shoots that move between the city and the heritage villages or agricultural sites outside it, we build the travel time into the day rather than discovering it on the schedule.'
  const logisticsAr =
    'يقع الخبر وأبها في طرفَي المملكة، ولذلك يكون العمل في أبها إنتاجًا وطنيًا ونحسبه كذلك. والجواب العملي المعتاد هو السفر بالطيران: ينتقل طاقمنا من المنطقة الشرقية إلى مطار أبها حيث تصل الرحلات المجدولة، ثم تكون المدينة مسافة قصيرة بالسيارة من هناك. وينطبق الترتيب نفسه على منطقة عسير الأوسع، لأن المرتفعات تُوصَل من القاعدة نفسها لا من مكتب منفصل. وتسير المعدات بحسب شكل العمل — فيسافر إعداد حوار صغير ضمن الأمتعة المسجّلة، بينما تُنقل حزمة الكاميرات والإضاءة الكاملة لحلقة متعددة المواقع غالبًا على سياراتنا الخاصة أو تُهيَّأ مسبقًا بحيث لا ينتظر الطاقم على شحنة. وهذا الفصل مقصود، لأن أكثر ما يؤخر التصوير ليس التصوير نفسه، بل وصول المعدات إلى مكان آخر. وبعد وصول الطاقم إلى الموقع يبقى نمط العمل كما هو في أي تصوير: منتج في الموقع من يوم التحضير حتى يوم الختام، وترتيب الإقامة والنقل المحلي مسبقًا، وخطة واضحة للأجزاء التي لا يمكن تصويرها في الهواء الطلق. وللتصويرات التي تنتقل بين المدينة والقرى التراثية أو المواقع الزراعية خارجها، نُدخل زمن التنقل في اليوم بدل أن نكتشفه في الجدول.'

  const faqData = [
    {
      qEn: 'Are you based in Abha, or do you travel in from Al Khobar?',
      aEn: 'We are based in Al Khobar, and that is where the crew, the equipment, and the edit suite live. Abha and the Asir region are part of the regular working area for our team, so you get the same team and the same standards there as you do anywhere else — not an imported crew assembled for one job.',
      qAr: 'هل أنتم متمركزون في أبها أم تصلون من الخبر؟',
      aAr: 'مقرنا في الخبر، وهناك تقيم الطاقم والمعدات واستوديو المونتاج. وأبها ومنطقة عسير جزء من نطاق العمل المعتاد لفريقنا، فتحصل على الفريق نفسه والمعيار نفسه هناك كما في أي مكان آخر — لا على طاقم مستورد يُجمع لهذا العمل وحده.',
    },
    {
      qEn: 'What is different about filming in a highland city like Abha?',
      aEn: 'Three things, and they change how the day is built. The light is cooler and softer, and cloud can build over the ridgeline in the afternoon, so the middle of the day is not a fixed light condition. The elevation means every location sits at a different height, so the sky, the temperature, and the background change between one location and the next. And the reverberation inside traditional stone and mud-brick buildings is different from a glass-fronted coastal venue, so sound has to be planned rather than assumed.',
      qAr: 'ما الفرق في التصوير في مدينة مرتفعة مثل أبها؟',
      aAr: 'ثلاثة أمور، وهي تغيّر طريقة بناء اليوم. فالضوء أبرد وأنعم، وقد تتجمع السحب فوق خط الجبال في فترة الظهيرة، فليس منتصف اليوم حالة ضوء ثابتة. والارتفاع يجعل كل موقع على ارتفاع مختلف، فتتغير السماء والحرارة والخلفية بين موقع وآخر. والصدى داخل المباني الحجرية والطينية التقليدية يختلف عن القاعة الساحلية الزجاجية، فيجب تخطيط الصوت لا الافتراض عنه.',
    },
    {
      qEn: 'Can you film in the heritage villages and on agricultural sites around Abha?',
      aEn: 'Yes. These are among the strongest images in the region and they need specific handling. We design the shot list around what the building can actually hold rather than fitting it to a generic location list, and on production sites we plan the sequence with your team in advance so the filming happens at working speed without stopping the operation. We are clear about what we can cover and what we would need to arrange with you.',
      qAr: 'هل تصوّرون في القرى التراثية وفي المواقع الزراعية حول أبها؟',
      aAr: 'نعم. هذه من أقوى الصور في المنطقة وتحتاج إلى معالجة خاصة. فنصمم قائمة اللقطات حول ما يحتمله المبنى فعلًا لا حول ملاءمته لقائمة مواقع عامة، وفي المواقع الإنتاجية نخطط التسلسل مع فريقك مسبقًا ليتم التصوير بسرعة العمل دون إيقاف العملية. ونحن واضحون بشأن ما نستطيع تغطيته وما سنحتاج إلى ترتيبه معك.',
    },
    {
      qEn: 'Do you work with government and institutional clients in the region?',
      aEn: 'We do, and institutional and public-sector work is part of what we produce. It needs a formal register without being stiff, a clear structure, and enough care with wording and representation that the client can stand behind the film when it is shown outside the organisation. We do not make claims about approvals, licences, or regulatory status that are not ours to make.',
      qAr: 'هل تعملون مع جهات حكومية ومؤسسات في المنطقة؟',
      aAr: 'نعم، والعمل المؤسسي وما يقدّمه القطاع الحكومي هو جزء مما ننتجه. وهو يحتاج إلى لغة رسمية دون تصلّب، وبنية واضحة، وعناية كافية في الصياغة والتمثيل يقف خلفها العميل عند عرض الفيلم خارج مؤسسته. ونحن لا ندّعي أي شيء عن الموافقات أو التراخيص أو الوضع النظامي ليس من صلاحية المطالبة به.',
    },
    {
      qEn: 'Can you produce a film in Arabic and English at the same time?',
      aEn: 'Yes. Bilingual productions are our normal. We script natively in both languages, record voiceover in either, and deliver subtitles or captions for whichever channels you publish on.',
      qAr: 'هل تنتجون فيلمًا بالعربية والإنجليزية معًا؟',
      aAr: 'نعم. الإنتاج ثنائي اللغة هو عملنا المعتاد. نكتب السيناريو أصالةً باللغتين، ونسجل التعليق الصوتي بأي منهما، ونسلّم ترجمة أو نصًا فرعيًا للقنوات التي ستنشر فيها.',
    },
    {
      qEn: 'How far in advance should we book an Abha shoot?',
      aEn: 'Three to four weeks works for most commercial, hospitality, and event work. Site shoots inside a campus, a clinic, a hotel, or a working production facility need more lead time, because access approval, filming policy, and health and safety clearance have to be arranged with the location before a date can be confirmed. Flights and crew accommodation also fill up around the busy periods in the city, so earlier is better than optimistic.',
      qAr: 'قبل كم يجب أن نحجز تصويرًا في أبها؟',
      aAr: 'تكفي ثلاثة إلى أربعة أسابيع لمعظم الأعمال التجارية وفنادق الضيافة والفعاليات. أما التصوير داخل حرم جامعي أو عيادة أو فندق أو مرفق إنتاج عامل فيحتاج مهلة أطول، لأن الموافقة على الدخول وسياسة التصوير واعتماد السلامة والصحة تُنسّق مع الموقع قبل تأكيد أي تاريخ. كما تمتلئ الرحلات الجوية وترتيبات إقامة الطاقم في مواسم ذروة النشاط في المدينة، فالتقديم أفضل من التفاؤل.',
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
  const linkDammam = isArabic ? 'إنتاج الأفلام في الدمام' : 'film production in Dammam'
  const linkCorporate = isArabic ? 'أفلام الشركات' : 'corporate video'
  const linkEvent = isArabic ? 'تغطية الفعاليات' : 'event coverage filming'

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

      {/* Why Abha */}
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

      {/* Who commissions in Abha */}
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

      {/* What we film in Abha */}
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

      {/* How an Abha production runs */}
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
            href={`/${locale}/film-production-company-dammam`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkDammam}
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
            href={`/${locale}/event-coverage-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkEvent}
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
