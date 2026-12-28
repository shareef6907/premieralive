import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'film-production-company-khobar'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'شركة إنتاج أفلام في الخبر | بريمييرا لايف'
    : 'Film Production Company in Al Khobar | Premiera Live'
  const description = isArabic
    ? 'إنتاج أفلام في الخبر وساحل المنطقة الشرقية للشركات والفنادق والوكالات. مقرنا في الخبر، بلا رسوم سفر ولا تأخير معدات.'
    : 'Film production in Al Khobar and the Eastern Province coast for companies, hotels, and agencies. Based in Al Khobar, so no travel premium.'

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

export default async function FilmProductionKhobarPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'شركة إنتاج أفلام في الخبر' : 'Film Production Company in Al Khobar'

  const h1En = 'Film Production Company in Al Khobar'
  const h1Ar = 'شركة إنتاج أفلام في الخبر'

  const heroEn =
    'Premiera Live is a film production company in Al Khobar. This is our home, not a stop on a schedule: the crew, the camera and lighting package, the sound kit, and the edit suite are all here, and the work travels out from here rather than arriving with us. For clients in Al Khobar, Dhahran, Dammam, and the wider Eastern Province, that changes the practical shape of a production more than any creative decision does. A camera can be on the Corniche in the morning and inside a rehearsal space in Dhahran by the afternoon. A reshoot costs a phone call rather than a flight booking. An equipment failure is solved in an hour because the backup kit is in the same city. And you are working with the team that will edit your film, because post-production is finished in the building behind the crew rather than in a facility on another continent. We shoot the coastline, the hotels and restaurants along it, the corporate campuses, the industrial and energy corridor that runs north, the universities, the clinics, and the events that fill the calendar of the Eastern Province. We produce commercial films, corporate videos, documentaries, professional photography, and event coverage for the organisations that work here.'
  const heroAr =
    'بريمييرا لايف شركة إنتاج أفلام في الخبر. وهذا مقرنا، لا محطة في جدول سفر: الطاقم وحزمة الكاميرات والإضاءة ومعدات الصوت واستوديو المونتاج كلها هنا، والعمل ينطلق من هنا بدل أن يصل معنا. وللعملاء في الخبر والظهران والدمام وأوسع المنطقة الشرقية، يغيّر ذلك الشكل العملي للإنتاج أكثر مما يغيّره أي قرار إبداعي. فالكاميرا تكون على الكورنيش في الصباح وداخل مساحة تدريب في الظهران بعد الظهر. وإعادة التصوير تكلّف مكالمة هاتفية لا حجز رحلة جوية. والعطل في المعدات يُحل في ساعة لأن النسخة الاحتياطية في المدينة نفسها. وتعمل مع الفريق الذي سينتج فيلمك، لأن ما بعد الإنتاج يُنجز في المبنى نفسه الذي يقع فيه الطاقم، لا في منشأة على قارة أخرى. نصوّر الساحل، والفنادق والمطاعم على امتداده، وحرمان الشركات، والممر الصناعي وطاقة الطاقة الممتدة شمالًا، والجامعات، والعيادات، والفعاليات التي تملأ تقويم المنطقة الشرقية. وننتج الأفلام التجارية وأفلام الشركات والوثائقيات والتصوير الاحترافي وتغطية الفعاليات للمنظمات التي تعمل هنا.'

  const regionHeadingEn = 'Filming on the Gulf coast, where the light behaves differently'
  const regionHeadingAr = 'التصوير على ساحل الخليج، حيث يتصرف الضوء على نحو مختلف'

  const regionEn =
    'Al Khobar has its own shooting conditions, and they are not the same ones our crews deal with in Riyadh or Jeddah. The Gulf humidity is heavy, and it does two things to a shoot. First, it softens the light: the sun on the coast is filtered through moisture in the air, so midday contrast is lower than inland and shadows fill in faster. That is a gift for interviews and for any scene with people in it, because skin tones stay natural and nobody is squinting into a hard key. Second, it affects the equipment. A camera body, a lens, and a wireless pack that have been sitting in an air-conditioned room pick up condensation when they are carried out into that air, and condensation on the front element or inside the body is the single most common cause of a soft, hazy shot that looks like a focus problem and is not one. Our crew carries that knowledge the way they carry a lens: the acclimatisation step happens in the vehicle and at the door, not on the beach with a client waiting. The coastal light also has a particular hour. Late afternoon on the Corniche is warm and low-contrast, and the sea and the promenade give a long horizontal band of reflected light that is difficult to recreate inland, which is why so many of the hospitality and real-estate films shot here are built around that band rather than around the open light of noon. And the coast has its own acoustic character: wide, flat, open surfaces facing the water carry wind and traffic noise differently from an inland street, so the sound design for anything shot near the waterfront starts with that rather than with the microphone choice.'
  const regionAr =
    'للخبر ظروف تصوير خاصة، وليست نفس الظروف التي يتعامل معها طاقمنا في الرياض أو جدة. فالرطوبة القادمة من الخليج ثقيلة، ولها أثران على التصوير. أولًا أنها تلطّف الضوء: فالشمس على الساحل تمر عبر رطوبة الهواء، فيقل تباين منتصف النهار مقارنة بالداخل وتمتلئ الظلال أسرع. وهذه هدية للمقابلات ولأي مشهد فيه أشخاص، لأن درجات البشرة تظل طبيعية ولا أحد يضيق عينيه أمام ضوء مفتاح قوي. وثانيًا أنها تؤثر في المعدات. فجسم الكاميرا والعدسة وحزمة الإرسال اللاسلكي التي كانت في غرفة مكيفة تكتسب رطوبة عند نقلها إلى ذلك الهواء، والرطوبة على العنصر الأمامي أو داخل الجسم هي السبب الأكثر شيوعًا لصورة ناعمة ضبابية تبدو كخلل في التركيز وليست كذلك. يحمل طاقمنا هذه المعرفة كما يحملون العدسة: تتم خطوة التأقلم في المركبة وعند الباب، لا على الشاطئ وبانتظار عميل. وللساحل ساعته الخاصة. فالساعة الأخيرة من بعد الظهر على الكورنيش دافئة ومنخفضة التباين، ويمنح البحر والواجهة شريطًا طويلًا أفقيًا من الضوء المنعكس يصعب إعادة إنشائه في الداخل، ولهذا تُبنى كثير من أفلام الضيافة والعقارات التي تُصوَّر هنا حول ذلك الشريط لا حول ضوء الظهيرة المفتوح. وللخبر أيضًا طابعها الصوتي: فالسطوح المفتوحة الواسعة التي تواجه الماء تحمل ضجيج الرياح وحركة المرور على نحو مختلف عن شارع في الداخل، وتصميم الصوت لأي شيء يُصوَّر قرب الواجهة البحرية يبدأ من ذلك لا من اختيار الميكروفون.'

  const clientsHeadingEn = 'Who in Al Khobar actually commissions film work'
  const clientsHeadingAr = 'من يطلب إنتاج الأفلام في الخبر فعليًا'

  const clientsEn =
    'The city and the two districts that read as part of it — Dhahran immediately north and the Dammam side of the metro immediately west — have a buyer mix that is different from anywhere else in the Kingdom. The largest concentration of regional headquarters sits here, so the biggest slice of demand is internal and institutional: annual report films, leadership messages, recruitment films, onboarding content, safety and training material, and internal communications produced in several languages. Around that sits the hospitality and food trade, which is the second big cluster and which buys differently: a beachfront hotel wants a film that sells the stay and the view, a restaurant wants its food made visible, a café wants its coffee and its room shown at the hour people actually visit. Government and public-sector bodies, and the large organisations that run facilities and services around them, buy awareness campaigns, institutional explainers, and event coverage. Healthcare providers buy films that prove a service works, including clinical training content precise enough for a medical team to approve before it is published. The universities, colleges, and training institutes in the metro buy recruitment and orientation films and campus content. Retail, development, and construction businesses buy launch films, site documentation, and the standard corporate catalogue. And a distinct local layer sits underneath all of it: the families and businesses of the Eastern Province diaspora, the charities and community organisations, and the small firms whose first professional film is also their first public statement about what they do. What all of these buyers share is that their film is seen by people who already assume they know what a company in Al Khobar looks like. The work has to be specific, not generic, or it will be dismissed before it is finished.'
  const clientsAr =
    'تضم المدينة والحيّان اللذان يُقرآن معها جزءًا منها — الظهران شمالًا مباشرة والجزء الغربي من نطاق الدمام — خليطًا من المشترين يختلف عن أي مكان آخر في المملكة. فأكبر تجمّع لمقرات إقليمية موجود هنا، وبذلك تكون أكبر شريحة من الطلب داخلية ومؤسسية: أفلام التقارير السنوية، والرسائل القيادية، وأفلام التوظيف، ومحتوى التهيئة، ومواد السلامة والتدريب، والتواصل الداخلي بلغات عدة. وحول ذلك تجتمع تجارة الضيافة والتجارة الغذائية، وهي ثاني أكبر تجمّع وتشتري بطريقة مختلفة: فالفندق على الواجهة البحرية يريد فيلمًا يبيع الإقامة والإطلالة، والمطعم يريد أن يظهر طعامه، والمقهى يريد قهوته وصالته في الساعة التي يزوره فيها الناس فعلًا. وتشتري الجهات الحكومية والقطاع العام، والمنظمات الكبرى التي تدير منشآت وخدمات حولها، حملات توعية وشروحات مؤسسية وتغطية فعاليات. ويشتري مقدمو الرعاية الصحية أفلامًا تثبت أن الخدمة تعمل، ومنها محتوى تدريب سريري دقيق بما يكفي ليوافق عليه فريق طبي قبل نشره. وتشتري الجامعات والكليات ومعاهد التدريب في النطاق أفلام التوظيف والتهيئة ومحتوى الحرم. وتشتري شركات التجارة والتطوير والإنشاء أفلام إطلاق وتوثيق مواقع وكتالوجات الشركات المعتادة. وتحت ذلك كله طبقة محلية مميزة: العائلات وأعمال الجالية، والجمعيات والمنظمات المجتمعية، والشركات الصغيرة التي يكون فيلمها المحترف الأول هو أيضًا أول بيان عام عن نشاطها. وما يشترك فيه جميع مشتريي هذه المدينة أن فيلمهم يُعرض على من يفترض أصلًا أنه يعرف شكل شركة في الخبر، فيجب أن يكون العمل محددًا لا عامًا، وإلا استُبعد قبل أن يكتمل.'

  const servicesHeadingEn = 'What we film in Al Khobar and the Eastern Province coast'
  const servicesHeadingAr = 'ماذا نصوّر في الخبر وساحل المنطقة الشرقية'

  const servicesEn = [
    {
      title: 'Corporate and headquarters films',
      body: 'Annual report films, leadership messages, onboarding and recruitment content, and internal communications for the regional offices and headquarters in Al Khobar, Dhahran, and Dammam.',
    },
    {
      title: 'Safety, training, and operational content',
      body: 'Training films and facility content for industrial, energy, and service operations, produced on site with your team so the work is filmed at operating speed rather than demonstrated for the camera.',
    },
    {
      title: 'Hotels, resorts, and beachfront hospitality',
      body: 'Arrival, the room, the terrace, the sea view, the pool and outdoor area, and the service — built as one guest journey, with the Corniche and the waterfront promenade handled as the location they are.',
    },
    {
      title: 'Restaurants, cafés, and food businesses',
      body: 'Kitchen and preparation filmed at service speed, the grill, the dish, the coffee being poured, the dining room, and the businesses that distribute across the Eastern Province and beyond.',
    },
    {
      title: 'Events, conferences, and exhibitions',
      body: 'Conferences, launches, exhibitions, and awards functions across the Al Khobar venue circuit, with multi-camera coverage, live switching where it is needed, and same-day social cuts when the schedule asks for them.',
    },
    {
      title: 'Commercials, documentaries, and photography',
      body: 'Campaign films for agencies and in-house brand teams, documentary production, and professional photography — executive portraits, headshots, event stills, and campaign images — produced to one visual standard.',
    },
  ]

  const servicesAr = [
    {
      title: 'أفلام الشركات والمقرات الرئيسية',
      body: 'أفلام التقارير السنوية، والرسائل القيادية، ومحتوى التهيئة والتوظيف، والتواصل الداخلي للمكاتب الإقليمية والمقرات الرئيسية في الخبر والظهران والدمام.',
    },
    {
      title: 'أعمال السلامة والتدريب والعمليات',
      body: 'أفلام تدريبية ومحتوى منشآت للعمليات الصناعية وطاقة الطاقة والخدمات، تُنتج في الموقع مع فريقك فيُصوَّر العمل بسرعة التشغيل لا بعرض توضيحي أمام الكاميرا.',
    },
    {
      title: 'الفنادق والمنتجعات والضيافة على الواجهة البحرية',
      body: 'الوصول، والغرفة، والشرفة، والإطلالة على البحر، والمسبح والمكان الخارجي، والخدمة — تُبنى كلها كتسلسل واحد في ظهوره، مع التعامل مع الكورنيش والواجهة البحرية بوصفهما الموقع الذي هما عليه.',
    },
    {
      title: 'المطاعم والمقاهي وأعمال الغذاء',
      body: 'المطبخ والتحضير مصوّران بسرعة الخدمة، والشوي، والطبق، وصب القهوة، وصالة الطعام، والأعمال التي توزّع في المنطقة الشرقية وخارجها.',
    },
    {
      title: 'الفعاليات والمؤتمرات والمعارض',
      body: 'مؤتمرات وإطلاقات ومعارض وحفلات جوائز في قاعات الخبر، مع تغطية متعددة الكاميرات وتبديل مباشر عند الحاجة ومقاطع اجتماعية في اليوم ذاته حين تستوجب الجداول ذلك.',
    },
    {
      title: 'الأفلام الإعلانية والوثائقيات والتصوير',
      body: 'أفلام حملات للوكالات وفرق العلامات الداخلية، وإنتاج الوثائقيات، والتصوير الاحترافي — صور التنفيذيين والصور الشخصية وصور الفعاليات وصور الحملات — بمعيار بصري واحد.',
    },
  ]

  const processHeadingEn = 'How an Al Khobar production runs'
  const processHeadingAr = 'كيف يسير إنتاج في الخبر'

  const processEn = [
    {
      step: 'Brief and scope',
      body: 'A discovery call covers the goal, the audience, where the film will be used, the languages, and the deliverables. We agree the scope and the locations before anything is booked, and we read the local calendar — the season your business is busiest, the event dates already fixed in the city, and the seasonal pattern on the coast — before we fix a date.',
    },
    {
      step: 'Permissions and location clearance',
      body: 'Our producers arrange filming permissions and work with the location’s own team — hotel management, restaurant management, a campus administration office, a government communications office, or a site safety officer — to agree access routes, restricted areas, and the protective equipment the crew must wear. We confirm clearance before the shoot date is fixed.',
    },
    {
      step: 'Scouting and schedule design',
      body: 'A producer walks the location in advance, checking the light at the hour you intend to shoot, the route equipment takes from the gate to the set, power availability, noise limits, where the crew can park, and how the coastal afternoon and the Gulf humidity reshape the running order.',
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
      body: 'تغطي مكالمة تعريفية الهدف والجمهور وأين سيُستخدم الفيلم واللغات والمخرجات. ونتفق على النطاق وعلى المواقع قبل تثبيت أي حجز، ونقرأ التقويم المحلي — وموسم ذروة أعمالك، وتواريخ الفعاليات المثبتة في المدينة مسبقًا، والنمط الموسمي على الساحل — قبل تثبيت التاريخ.',
    },
    {
      step: 'الموافقات وتصريح المواقع',
      body: 'يتولى منتجونا أذونات التصوير ويعملون مع فريق الموقع نفسه — إدارة الفندق أو إدارة المطعم أو إدارة الحرم الجامعي أو مكتب الاتصال في الجهة الحكومية أو مسؤول سلامة الموقع — للاتفاق على مسارات الدخول والمناطق المقيّدة ومعدات الوقاية الشخصية التي يجب أن يرتديها الطاقم. ونؤكد اكتمال الموافقات قبل تثبيت يوم التصوير.',
    },
    {
      step: 'الاستطلاع وتصميم الجدول',
      body: 'يمشي منتج على الموقع مسبقًا، ويتحقق من الضوء في الساعة التي تنوي التصوير فيها، ومن مسار المعدات من البوابة إلى موقع التصوير، ومن توفّر الكهرباء وحدود الضوضاء، ومن مكان توقف الطاقم، ومن أثر ظهيرة الساحل ورطوبة الخليج في ترتيب سير العمل.',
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

  const logisticsHeadingEn = 'Why a local crew changes the numbers'
  const logisticsHeadingAr = 'لماذا يغيّر الطاقم المحلي الأرقام'

  const logisticsEn =
    'Being based in Al Khobar is not a marketing line, it is a production decision with measurable consequences. Nothing has to be shipped in: the camera, lighting, sound, and support equipment are already in the building, and a second unit for a multi-camera event is already in the same city. Nothing has to be flown out either. A reshoot in Al Khobar or Dhahran is scheduled in days rather than weeks, because the same crew, the same kit, and the same edit suite are available and the travel never has to be authorised. For clients outside the province the base is still an advantage, because a local producer can scout a location, check the light, and walk the site in an afternoon and still make a crew call the next morning, which is a rhythm that is difficult to sustain from another city. The practical effect on a client is simple. It shows up in the schedule, because a shoot day in the Eastern Province does not carry the overhead that a travelling shoot carries, and that time can go back into the shoot itself. It shows up in the reshoot, because a correction to a shot is a phone call rather than a new production. And it shows up in the relationship, because the person who scoped your project is the person who is on set and the person who cuts the film, and there is no handover between three suppliers to explain what the film was meant to do.'
  const logisticsAr =
    'إن كان مقرنا في الخبر، فهو قرار إنتاج له نتائج يمكن قياسها، لا عبارة تسويقية. لا شيء يحتاج إلى شحنٍ وارد: الكاميرا والإضاءة والصوت ومعدات الدعم موجودة في المبنى، ووحدة تصوير ثانية لفعالية متعددة الكاميرات موجودة في المدينة نفسها. ولا شيء يحتاج إلى سفر خارج أيضًا. فإعادة التصوير في الخبر أو الظهران تُجدول في أيام لا أسابيع، لأن الطاقم نفسه والمعدات نفسها واستوديو المونتاج نفسه متاحة ولا يحتاج السفر إلى تصديق. وللعملاء خارج المنطقة يبقى المقر ميزة، لأن منتجًا محليًا يستطيع استكشاف الموقع والتحقق من الضوء وسير العمل في أصيل واحد، ولا يزال يستطيع عقد طاقم في صباح اليوم التالي، وهذا إيقاع يصعب الحفاظ عليه من مدينة أخرى. والأثر العملي على العميل بسيط. فهو يظهر في الجدول، لأن يوم تصوير في المنطقة الشرقية لا يحمل ما يحمله التصوير المسافر من وزن إضافي، والوقت الذي كان سيستهلكه التنقل يمكن أن يعود إلى التصوير نفسه. وهو يظهر في إعادة التصوير، لأن تصحيح لقطة يكون مكالمة لا إنتاجًا جديدًا. وهو يظهر في العلاقة، لأن الشخص الذي حدّد نطاق مشروعك هو نفسه من يقف في الموقع ونفسه من ينتج الفيلم، ولا حاجة إلى تسليم المشروع بين ثلاثة موردين لشرح ما كان الفيلم يفترض أن يؤديه.'

  const faqData = [
    {
      qEn: 'Are you based in Al Khobar, or is this a page about a city you travel to?',
      aEn: 'We are based in Al Khobar. This is our home base, not a destination we drive to, and it is the reason we can take on work across the Eastern Province without a travel premium and without the equipment delay that comes with it.',
      qAr: 'هل أنتم متمركزون في الخبر، أم أن هذه صفحة عن مدينة تسافرون إليها؟',
      aAr: 'مقرنا في الخبر. وهذا هو مقرنا الأساسي لا وجهة ننتقل إليها، وهو السبب الذي يمكّننا من قبول العمل في أنحاء المنطقة الشرقية بلا رسوم سفر وبلا تأخير معدات.',
    },
    {
      qEn: 'Do you work with clients in Dhahran and Dammam as well?',
      aEn: 'Yes, and they are part of the same working area. Dhahran sits immediately north of Al Khobar and the Dammam side of the metro is a short drive west, so a single production day can cover locations in more than one of them without the crew changing base.',
      qAr: 'هل تعملون مع عملاء في الظهران والدمام أيضًا؟',
      aAr: 'نعم، وهما ضمن نطاق العمل نفسه. يقع الظهران شمال الخبر مباشرة، والجزء الغربي من نطاق الدمام على مسافة قصيرة بالسيارة غربًا، فيمكن ليوم إنتاج واحد أن يغطي مواقع في أكثر من واحدة منها دون أن يبدّل الطاقم مقره.',
    },
    {
      qEn: 'What is different about filming on the Gulf coast?',
      aEn: 'Three things. The humidity softens the light and lowers midday contrast, which suits interviews and people on camera. Equipment that comes out of an air-conditioned room needs time to acclimatise before it is used outside, because condensation is the usual cause of a soft, hazy image that looks like a focus fault. And the waterfront carries wind and traffic noise differently from an inland street, so sound has to be planned around the location rather than assumed.',
      qAr: 'ما الفرق في التصوير على ساحل الخليج؟',
      aAr: 'ثلاثة أمور. تلطّف الرطوبة الضوء وتخفض التباين في منتصف النهار، وهو ما يناسب المقابلات والمشاهد التي فيها أشخاص. والمعدات التي تخرج من غرفة مكيفة تحتاج وقتًا للتأقلم قبل استخدامها في الخارج، لأن الرطوبة هي السبب المعتاد لصورة ناعمة ضبابية تبدو كخلل في التركيز. كما تحمل الواجهة البحرية ضجيج الرياح وحركة المرور على نحو مختلف عن شارع في الداخل، فيجب تخطيط الصوت حول الموقع لا الافتراض عنه.',
    },
    {
      qEn: 'Can you handle a shoot inside an operating facility?',
      aEn: 'Yes. Training films, safety content, and facility documentation are regular work for us. We plan the sequence with your team in advance so the filming happens at working speed and fits around your operation, and we work under the site’s own safety and access rules.',
      qAr: 'هل تستطيعون التصوير داخل منشأة قيد التشغيل؟',
      aAr: 'نعم. الأفلام التدريبية ومحتوى السلامة وتوثيق المنشآت عمل متكرر بالنسبة لنا. نخطط التسلسل مع فريقك مسبقًا فيتم التصوير بسرعة العمل ويتوافق مع تشغيلكم، ونعمل وفق قواعد السلامة والدخول الخاصة بالموقع.',
    },
    {
      qEn: 'How far in advance should we book a production in Al Khobar?',
      aEn: 'For commercial, hospitality, and event work, two to three weeks is usually enough. Shoots inside a campus, a clinic, a hotel, or a working facility need more lead time, because filming approval, site access, and health and safety clearance have to be arranged with the location before a date can be confirmed. Venues and crew bookings also fill up in the busy periods in the city, so earlier is better than optimistic.',
      qAr: 'قبل كم يومًا يجب أن نحجز إنتاجًا في الخبر؟',
      aAr: 'تكفي أسبوعين إلى ثلاثة أسابيع لمعظم الأعمال التجارية وفنادق الضيافة والفعاليات. أما التصوير داخل حرم جامعي أو عيادة أو فندق أو منشأة قيد التشغيل فيحتاج مهلة أطول، لأن الموافقة على التصوير والدخول إلى الموقع واعتماد السلامة والصحة تُنسّق مع الموقع قبل تأكيد أي تاريخ. كما تمتلئ القاعات وترتيبات الطاقم في مواسم ذروة النشاط في المدينة، فالتقديم أفضل من التفاؤل.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkDammam = isArabic ? 'إنتاج الأفلام في الدمام' : 'film production in Dammam'
  const linkRiyadh = isArabic ? 'إنتاج الأفلام في الرياض' : 'film production in Riyadh'
  const linkJeddah = isArabic ? 'إنتاج الأفلام في جدة' : 'film production in Jeddah'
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

      {/* Why the coast */}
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

      {/* Who commissions in Al Khobar */}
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

      {/* What we film in Al Khobar */}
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

      {/* How an Al Khobar production runs */}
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
            href={`/${locale}/film-production-company-dammam`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkDammam}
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
