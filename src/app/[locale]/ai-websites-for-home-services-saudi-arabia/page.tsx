import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-home-services-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي للخدمات المنزلية | بريمييرا لايف'
      : 'AI Websites for Home Services | Premiera Live',
    description: isArabic
      ? 'مواقع ثنائية اللغة لشركات التكييف والسباكة والكهرباء في السعودية — جدولة الزيارات، مطابقة الفنيين، وعروض أسعار موثقة.'
      : 'Bilingual websites for Saudi HVAC, plumbing and electrical companies — dispatch, technician matching and documented quotes.',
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
        ? 'مواقع الذكاء الاصطناعي للخدمات المنزلية | بريمييرا لايف'
        : 'AI Websites for Home Services | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة لشركات الخدمات المنزلية في السعودية.'
        : 'We build bilingual websites for home service companies across Saudi Arabia.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي للخدمات المنزلية | بريمييرا لايف'
        : 'AI Websites for Home Services | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة للخدمات المنزلية في السعودية.'
        : 'Bilingual websites for Saudi home service companies.',
    },
  }
}

export default async function AIWebsitesHomeServicesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع الذكاء الاصطناعي للخدمات المنزلية'
    : 'AI Websites for Home Services in Saudi Arabia'

  const h1En = 'AI Websites for Home Service Companies in Saudi Arabia'
  const h1Ar = 'مواقع الذكاء الاصطناعي لشركات الخدمات المنزلية في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for home service companies operating across Saudi Arabia — air conditioning contractors, plumbers, electricians, and the multi-trade maintenance firms that carry all three. The home services trade has a problem that no brochure can solve: the customer is not shopping, they are in trouble. A split unit has stopped in the middle of a July afternoon. A pipe has burst in a villa in Al Khobar and there is water on the marble. A distribution board in a Jeddah apartment has tripped for the third time this month and nobody has diagnosed why. In each of those cases the customer wants three things in this order: to know whether you are coming, to know when, and to know what it will cost. The industry answer to all three has traditionally been a phone number that rings into a shared call box, where a message is taken by whoever is free, written on a pad, and read back to a customer the following morning. That is not a customer service failure. It is a design failure, and it is baked into the website, because the website is a set of pages with a contact form, while the real business runs on a dispatch board nobody outside the company can see. We build the site as the front of that dispatch system rather than as a brochure about it. A request arrives as a job with the address, the service type, the equipment, the symptom in the customer\'s own words, and a stated time window, already structured enough to be assigned to the right technician with the right tools. The customer gets a confirmation they can open on a phone, and the crew gets the same job in the same structure. The quote is documented against the work, the history follows the equipment, and the assistant answers the questions that repeat on every single call. Our base is in Al Khobar, and we build for home service businesses across the Kingdom.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي لشركات الخدمات المنزلية العاملة في أنحاء السعودية — مقاولو التكييف، وسبّاكو المياه، وكهربائيو المنازل، وشركات الصيانة متعددة التخصصات التي تجمع الثلاثة. ولقطاع الخدمات المنزلية مشكلة لا يحلّها أي كتيّب: فالمشتري ليس في وضع تسوّق، بل في وضع المشكلة. وحدة تكييف متوقفة في عز ظهيرة يوليو. أو انفجرت ماسورة في فيلا في الخبر وفيها ماء على الرخام. أو انفصل قاطع كهرباء في شقة بجدة ثالث مرة هذا الشهر ولم يشخّص أحد السبب. وفي كل هذه الحالات يريد العميل ثلاثة أشياء بهذا الترتيب: أن يعرف هل ستأتون، ومتى، وكم التكلفة. وجواب القطاع المعتاد على الأسئلة الثلاثة هو رقم هاتف يصل إلى صندوق مكالمات مشترك، حيث يتلقّى رسالة من أي موظف متفرّغ، تُكتب في دفتر، وتُعاد إلى العميل صباح اليوم التالي. وهذه ليست مشكلة في خدمة العملاء، بل مشكلة في التصميم وهي متجذّرة في الموقع، لأن الموقع مجموعة صفحات فيها نموذج تواصل، بينما العمل الحقيقي يجري على لوحة توزيع لا يراها أحد خارج الشركة. نبني الموقع كواجهة لذلك نظام التوزيع، لا ككتيّب عنه. يدخل الطلب إلى النظام كمهمة تحمل العنوان ونوع الخدمة والجهاز والعطل بصياغة العميل نفسه ونافذة زمنية محدّدة، ومنظّمة بما يكفي لإسنادها إلى الفني المناسب بالأدوات المناسبة. ويحصل العميل على تأكيد يفتحه على هاتفه، ويحصل الطاقم على المهمة نفسها بالبنية نفسها. وتُوثَّق الفاتورة مقابل العمل، ويتبع تاريخ الجهاز، ويجيب المساعد عن الأسئلة التي تتكرر في كل مكالمة. قاعدتنا في الخبر، ونبني لشركات الخدمات المنزلية في أنحاء المملكة.'

  const whyHeadingEn = 'Why a home services website is a dispatch problem, not a brochure problem'
  const whyHeadingAr = 'لماذا موقع الخدمات المنزلية مشكلة توزيع لا مشكلة كتيّب'

  const whyEn =
    'Most home service websites in Saudi Arabia were built to look like a company that someone should call, rather than to work like a company that actually shows up on time. There is a hero image, a list of services, a map, a set of opening hours, and a contact form that opens an email client. The customer fills in the form, and then begins the part that matters: waiting. They call to check the form arrived. They call because they do not know whether the technician is coming today or next week. They call because the price was quoted verbally by a man standing in their kitchen and the number exists nowhere else. And they call, very often, because the person who booked the visit speaks Arabic and the person who arrives to do the work speaks English, or because the booking was made by a household member, a driver, or a housemaid who could not describe the problem in technical terms. Every one of those calls is a question the website should have answered. The second structural problem is the address. A Saudi home address is not a point on a map. It is a compound, a district, a street, a building, a floor, and often an apartment reached by a code that the gate guard holds and the technician does not. A booking form that asks a customer to drop a pin loses the technician more often than it saves them, because the pin lands on the compound boundary while the house is at the far end of it. The third is the quote. In this trade the price depends on what is found. A customer who is quoted before anyone has looked will either refuse the visit or accept it and then argue on site, and both outcomes cost the technician time that was already committed. A customer who sends photographs, describes the symptom, and receives a written scope before the visit treats the arrival differently, because the number is no longer a surprise. The fourth is history. The same compressor, the same water heater, the same consumer unit has a service history, and it lives in the memory of the technician who served it or in a book on a shelf in the office. A website that keeps that history with the equipment changes what the third visit looks like, because the technician arrives knowing whether the problem is new or recurring. And the fifth is language, which in this trade is not a marketing preference but an operational one. The customer who needs a technician at nine in the morning and the technician who works on the road are almost never the same person, and the request has to survive the journey between them without losing the detail that identifies the fault.'
  const whyAr =
    'صُممت معظم مواقع الخدمات المنزلية في السعودية لتبدو كشركة ينبغي الاتصال بها، لا لتعمل كشركة تحضر في الوقت المحدد. فهناك صورة رئيسية، وقائمة خدمات، وخريطة، وساعات عمل، ونموذج تواصل يفتح برنامج بريد. يملأ العميل النموذج، ثم يبدأ الجزء المهم: الانتظار. فيتصل ليتأكد من وصول النموذج. ويتصل لأنه لا يعرف إن كان الفني سيأتي اليوم أم الأسبوع المقبل. ويتصل لأن السعر قيل شفهيًا من رجل واقف في مطبخه ولا يوجد في أي مكان آخر. ويتصل كثيرًا لأن من حجز الزيارة يتحدث العربية ومن يأتي لتنفيذ العمل يتحدث الإنجليزية، أو لأن الحجز جرى من أحد أفراد الأسرة أو السائق أو العاملة المنزلية الذين لا يستطيعون وصف العطل بمصطلحات فنية. وكل هذه المكالمات أسئلة كان يجب أن يجيب عنها الموقع. والمشكلة البنيوية الثانية هي العنوان. فالعنوان المنزلي السعودي ليس نقطة على خريطة، بل مجمع، وحي، وشارع، ومبنى، وطابق، وغالبًا شقة يصل إليها عبر رمز لدى حارس البوابة لا يعرفه الفني. ونموذج الحجز الذي يطلب من العميل إسقاط دبوس على الخريطة يفقد الفني أكثر مما يوفّره، لأن الدبوس يقع على حدود المجمع بينما البيت في آخره. والمشكلة الثالثة هي الفاتورة. فالسعر في هذا القطاع يعتمد على ما يُكتشف عند المعاينة. والعميل الذي يُسعَّر قبل أن ينظر أحد إلى العطل إما يرفض الزيارة أو يقبلها ثم يجادل في الموقع، وكلاهما يكلّف الفني وقتًا كان مخصصًا أصلًا. أما العميل الذي يرسل صورًا ويصف العطل ويتلقى نطاق عمل مكتوبًا قبل الزيارة، فيتعامل مع لحظة الوصول على نحو مختلف، لأن الرقم لم يعد مفاجأة. والمشكلة الرابعة هي التاريخ. فالضاغطة نفسها، والسخان نفسه، ولوحة التوزيع نفسها لها تاريخ خدمة، وهو يعيش في ذاكرة الفني الذي خدمها أو في دفتر على رف في المكتب. والموقع الذي يحتفظ بهذا التاريخ مع الجهاز يغيّر شكل الزيارة الثالثة، لأن الفني يصل ويعرف إن كانت المشكلة جديدة أم متكررة. أما الخامسة فهي اللغة، وهي في هذا القطاع تفضيل تسويقي لا خيار تشغيلي. فالعميل الذي يحتاج فنيًا في التاسعة صباحًا والفني الذي يعمل في الطريق ليسا الشخص نفسه تقريبًا، ولا بد أن يبقى الطلب سليمًا في الرحلة بينهما دون أن يفقد التفصيل الذي يميّز العطل.'

  const whyAr2 =
    'ومن المهم هنا أن نكون دقيقين في حدود ما نعد به. نحن نبني موقعًا يعمل، لا نظام إدارة ميداني للخدمات، ولا نبحث له عن بديل. نبني الطبقة التي يلمسها العميل: استقبال الطلب، وتحديد النافذة الزمنية، وتوثيق العرض، وتتبع الجهاز، والمساعد. وما يمرّ إلى نظامكم القائم يمرّ كما يمرّ اليوم، لكن عبر قناة واحدة بدل قنوات متفرقة.'

  const capabilitiesHeadingEn = 'What we build into the site'
  const capabilitiesHeadingAr = 'ماذا نُدمج في الموقع'

  const capabilitiesEn = [
    {
      title: 'A request that arrives as a job, not a message',
      body: 'The booking form captures the service type, the equipment or system involved, the symptom described in the customer\'s own words, photographs, the address broken into compound, district, building and floor, and the time window the customer can actually accept. What lands in the dispatch queue is structured enough to be assigned, not a paragraph someone has to interpret before they can start.',
    },
    {
      title: 'Urgency handled as a first-class field, not a keyword',
      body: 'A stopped split unit in July and a yearly filter service are not the same request, and a system that treats them the same either drops the urgent one or over-prioritises the routine one. The site separates emergency work, same-day work and scheduled work, routes each to its own path, and states plainly what the response will be — which is the single thing the customer most wants to hear and the thing a static site cannot say.',
    },
    {
      title: 'Technician matching that reaches the person who can do the work',
      body: 'A split system, a ducted unit, a chiller, a water heater, a booster pump and a distribution board are not the same job, and not the same technician. The site routes by trade and by equipment type, and it can carry the access details the technician needs — the compound, the gate, the floor, the parking — so the visit starts at the right place with the right tools instead of at the wrong building with the wrong equipment.',
    },
    {
      title: 'A quote documented before the visit, not renegotiated on site',
      body: 'The customer sends photographs and a description, and receives a written scope of what the visit will cover, what it will cost, and what is not included. When the technician arrives, the number is a known quantity rather than a negotiation. Where the fault is genuinely hidden, the on-site finding is recorded against the same job, so the customer sees the change and the reason for it rather than a second unexplained figure.',
    },
    {
      title: 'Service history kept with the equipment',
      body: 'Each unit the company has served gets a record: what was done, when, what was replaced, and what the customer was told. The next visit starts from that record, so a recurring fault is recognised as recurring rather than diagnosed from scratch, and the customer can see what has been done to their home before anyone arrives.',
    },
    {
      title: 'An assistant grounded in your service rules and your coverage',
      body: 'An assistant trained on the services you take, the equipment you work on, the areas you cover, the way your pricing is structured, and the situations you send to a person instead of handling. It answers the questions that repeat on every call, it tells a customer plainly when the work is outside your coverage, and it hands over with the job context attached rather than starting a blank conversation.',
    },
  ]
  const capabilitiesAr = [
    {
      title: 'طلب يصل كمهمة لا كرسالة',
      body: 'يلتقط نموذج الحجز نوع الخدمة، والجهاز أو النظام المعني، والعطل بصياغة العميل نفسه، والصور، والعنوان مقسّمًا إلى مجمع وحي ومبنى وطابق، والنافذة الزمنية التي يستطيع العميل قبولها. وما يصل إلى قائمة التوزيع منظّم بما يكفي لإسناده، لا فقرة يضطر أحدهم إلى تفسيرها قبل أن يبدأ.',
    },
    {
      title: 'الاستعجال يُعالَج كحقل أساسي لا ككلمة مفتاحية',
      body: 'وحدة تكييف متوقفة في يوليو وخدمة فلتر سنوية ليسا الطلب نفسه، والنظام الذي يعاملهما معًا إمّا يُهمل العاجل أو يُعطّل الروتيني. يفصل الموقع بين العمل الطارئ، وعمل اليوم، والعمل المجدول، ويوجّه كل مسار إلى طريقه، ويوضّح ما الذي سيحدث — وهو الشيء الوحيد الذي يريد العميل سماعه، وهو ما تعجز عنه أي صفحة ساكنة.',
    },
    {
      title: 'مطابقة الفني بالشخص الذي يستطيع تنفيذ العمل',
      body: 'وحدة سبليت، ووحدة مغلقة، ومبرّد، وسخان ماء، ومضخة ضغط، ولوحة توزيع ليست عملًا واحدًا ولا فنيًا واحدًا. يوجّه الموقع حسب التخصص ونوع الجهاز، ويحمل تفاصيل الوصول التي يحتاجها الفني — المجمع، والبوابة، والطابق، ومواقف السيارات — فتبدأ الزيارة في المكان الصحيح بالأدوات الصحيحة لا في المبنى الخطأ بالعدّة الخطأ.',
    },
    {
      title: 'عرض موثّق قبل الزيارة لا يُعاد التفاوض عليه في الموقع',
      body: 'يرسل العميل صورًا ووصفًا، ويتلقى نطاق عمل مكتوبًا يوضّح ما ستغطيه الزيارة، وكم تكلّف، وما ليس مشمولًا. فيكون الرقم عند وصول الفني معلومًا لا موضع مساومة. وحين يكون العطل مخفيًا فعلًا، يُسجَّل ما وُجد في الموقع ضمن المهمة نفسها، فيرى العميل التغيير وسببه بدل رقم ثانٍ غير مفسَّر.',
    },
    {
      title: 'سجل خدمة محفوظ مع الجهاز',
      body: 'كل وحدة خدمتها الشركة تحصل على سجل: ما الذي أُنجز، ومتى، وما الذي استُبدل، وما الذي أُخبر به العميل. تبدأ الزيارة التالية من هذا السجل، فيُعرف العطل المتكرر على أنه متكرر بدل أن يُشخَّص من الصفر، ويستطيع العميل رؤية ما أُنجز في منزله قبل وصول أحد.',
    },
    {
      title: 'مساعد مبني على قواعد خدمتك ومناطق تغطيتك',
      body: 'مساعد مبني على الخدمات التي تقبلها، والأجهزة التي تعمل عليها، والمناطق التي تغطيها، وطريقة بناء تسعيرك، والحالات التي تحوّلها إلى شخص بدلًا من معالجتها. يجيب عن الأسئلة التي تتكرر في كل مكالمة، ويقول للعميل بوضوح إذا كان العمل خارج تغطيتك، ثم يحوّل وهو يحمل سياق المهمة، لا بمحادثة تبدأ من فراغ.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for home service businesses whose customers already decided to call them and are waiting to hear back. That includes the air conditioning contractor with vans and a growing maintenance book, whose summer demand triples the pressure on a phone line that was sized for a quiet month; the plumbing and drainage company that handles emergency bursts and scheduled installations on the same board and currently cannot tell them apart once the messages are written on a pad; the electrician whose work ranges from a consumer unit upgrade to a lighting and automation install, and who needs the site to make the difference obvious before the visit is booked; the small multi-trade maintenance firm that serves compounds and villas under one contract and currently has no way to show a customer what is covered and what is not; and the independent operator who is good at the work and has a website that looks like a template from a directory. It also suits a company that has outgrown a single branch and needs the requests to reach the crew that can actually take them, a company preparing to take on a new service line and needing a site that can carry it without a rebuild, and a business that wants its Arabic and English versions to be genuinely equal rather than one being a translation of the other. The common thread is a business where the customer is making an expensive, inconvenient decision in a hurry, with no second choice and no patience for a message that is not answered.'
  const fitAr =
    'نبني هذه المواقع لشركات الخدمات المنزلية التي قرّر عملاؤها الاتصال بها بالفعل وينتظرون الرد. ويشمل ذلك مقاول التكييف الذي له شاحنات وسجل صيانة يكبر، ويتضاعف الضغط على خط الهاتف في الصيف ثلاثة أضعاف ما صُمم له في شهر هادئ؛ وشركة السباكة والصرف التي تتعامل مع انفجارات طارئة وتثبيات مجدولة على اللوحة نفسها، ولا تستطيع الآن تمييز بينهما بعد كتابة الرسائل في دفتر؛ والكهربائي الذي يمتد عمله من تحديث لوحة التوزيع إلى تركيب الإضاءة والأتمتة، ويحتاج الموقع إلى أن يظهر الفرق بوضوح قبل حجز الزيارة؛ وشركة الصيانة متعددة التخصصات الصغيرة التي تخدم المجمعات والفلل بعقد واحد، ولا تملك وسيلة تُظهر للعميل ما يشمله العقد وما لا يشمله؛ والمحرر المستقل الذي متين في عمله وموقعه نسخة من قالب مطبوع في دليل. كما يناسب شركة تجاوزت فرعًا واحدًا وتحتاج أن تصل الطلبات إلى الطاقم القادر على استيعابها فعلًا، أو تستعد لخط خدمة جديد وتحتاج موقعًا يحمله دون إعادة بناء، أو تريد أن تكون نسختاها العربية والإنجليزية متساويتين فعلًا لا أن تكون إحداهما ترجمة للأخرى. والخيط المشترك هو نشاط يقرّر فيه العميل قرارًا مكلفًا ومزعجًا بسرعة، دون خيار ثانٍ ودون صبر على رسالة لا يرد عليها أحد.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Review of your jobs, your equipment, and your coverage',
      body: 'We start from what already runs on — where the job record lives, how a technician is assigned, how your pricing is structured for emergency work versus scheduled work, what counts as an emergency to you, which areas you cover, and which tools hold the customer details — and work out what can be published as it is and what has to be written from scratch.',
    },
    {
      step: 'Request, dispatch and quote flow design',
      body: 'We agree what a request carries, what separates an emergency from a routine visit, how the address is broken down so a technician can find the door, how photographs and descriptions reach the crew, how a written scope is issued before the visit, and how a finding is recorded against the job. Nothing is written before we are both clear on which question each screen answers.',
    },
    {
      step: 'Design and front-end build',
      body: 'Bilingual design — the request form, the service area, the equipment pages, the quote request, the customer account area and the assistant — built mobile-first, because the Saudi homeowner is calling from a hallway with a phone in one hand, and the person who books on their behalf may be reading them the options over the phone.',
    },
    {
      step: 'AI training and data wiring',
      body: 'The assistant is trained on your service catalogue, your equipment types, your pricing structure, your coverage map and your escalation rules, and the request, quote and history flows are generated from the same source. They are wired in together rather than added one after another.',
    },
    {
      step: 'Launch, then keep it current',
      body: 'We launch with the request, dispatch, quote and history flows in place, then review the first requests that come in and refine the fields, the routing, and the assistant based on what customers actually describe and what the crew actually needs at the door.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة مهامك وأجهزتك ومناطق تغطيتك',
      body: 'نبدأ مما يعمل بالفعل — أين تعيش سجلات المهام، وكيف يُسند الفني، وكيف يُبنى تسعيرك للعمل الطارئ مقابل العمل المجدول، وما الذي يعدّه عندك طارئًا، وأي مناطق تغطي، وأي الأدوات تحفظ بيانات العملاء — ونحدّد ما يمكن نشره كما هو وما يجب كتابته من الصفر.',
    },
    {
      step: 'تصميم تدفق الطلب والتوزيع والتسعير',
      body: 'نتفق على ما يحمله الطلب، وما الذي يفصل بين الطارئ والزيارة الاعتيادية، وكيف يُقسَّم العنوان ليصل الفني إلى الباب، وكيف تصل الصور والأوصاف إلى الطاقم، وكيف يُصدر نطاق عمل مكتوب قبل الزيارة، وكيف يُسجَّل ما يرد في الموقع ضمن المهمة. ولا يُكتب أي سطر قبل أن نكون متفقين على السؤال الذي تجيب عنه كل شاشة.',
    },
    {
      step: 'التصميم وبناء الواجهة الأمامية',
      body: 'نظام تصميم ثنائي اللغة — نموذج الطلب، ومنطقة الخدمة، وصفحات الأجهزة، وطلب عرض السعر، ومنطقة حساب العميل، والمساعد — يُبنى أولًا للهاتف، لأن صاحب المنزل السعودي يتصل من ممرٍّ ولديه الهاتف في يد واحدة، وقد يقرأ أحد أفراد الأسرة عليه الخيارات هاتفيًا.',
    },
    {
      step: 'تدريب الذكاء الاصطناعي وربط البيانات',
      body: 'يُدرَّب المساعد على دليل خدماتك وأنواع أجهزتك وبنية تسعيرك وخريطة تغطيتك وقواعد التصعيد، وتُولَّد مسارات الطلب والتسعير والسجل من المصدر نفسه. ويُربط ذلك معًا لا واحدًا بعد الآخر.',
    },
    {
      step: 'الإطلاق ثم الاستمرار في التحديث',
      body: 'نطلق الموقع مع مسارات الطلب والتوزيع والتسعير والسجل جاهزة، ثم نراجع أول الطلبات الواردة ونحسّن الحقول والتوجيه والمساعد بناءً على ما يصفه العملاء فعلًا وما يحتاجه الطاقم عند الباب.',
    },
  ]

  const stackHeadingEn = 'How it sits in your operation'
  const stackHeadingAr = 'كيف يتموقع في عملياتك'

  const stackEn =
    'The site is built so that it does not become a second record of the truth your team has to keep in step by hand. The service list, the coverage areas, the emergency rules, the pricing structure and the equipment history are generated from the source the business already runs on — the price list, the coverage map, the job board, or the equipment file the technician opens when he arrives. That is what keeps a published price aligned with the price that would actually be agreed, and it is what allows a change to reach the site without a separate editorial project. The AI layer is configured against that content rather than coded separately, so the same pattern holds whether you run three vans or thirty. Ownership of the content is not lost: the team gets a content system it can run and keep current, with the AI layer sitting on top as a service that is reviewed and adjusted alongside it.'
  const stackAr =
    'يُبنى الموقع بحيث لا يتحول إلى سجل ثانٍ للحقيقة يضطر فريقك إلى مزامنته يدويًا. تُولَّد قائمة الخدمات ومناطق التغطية وقواعد الطوارئ وبنية التسعير وسجل الأجهزة من المصدر الذي يعمل منه النشاط بالفعل — قائمة الأسعار، أو خريطة التغطية، أو لوحة المهام، أو ملف الجهاز الذي يفتحه الفني عند وصوله. وهذا ما يُبقي السعر المعلن متوافقًا مع السعر الذي يُتفق عليه فعلًا، ويسمح بتغير السياسة أن يصل إلى الموقع دون مشروع تحريري منفصل. وتُكوَّن طبقة المساعد على هذا المحتوى ولا تُكتب منفصلة عنه، فيبقى النمط نفسه سواء كانت عندك ثلاث شاحنات أو ثلاثون. ولا تُفقد ملكية المحتوى: يحصل الفريق على نظام محتوى يستطيع تشغيله وتحديثه، مع طبقة ذكاء اصطناعي تعمل فوقه كخدمة نراجعها ونعدّلها معه.'

  const faqData = [
    {
      qEn: 'Will a customer be able to book without calling the office?',
      aEn: 'Yes. The request form captures what the office would otherwise have asked for on the phone: the service type, the equipment, the symptom, the address in the form a technician can use, and the time window. The customer gets a confirmation they can open on a phone. The request still reaches a person — it arrives as a structured job rather than as a message somebody has to interpret first.',
      qAr: 'هل يستطيع العميل الحجز دون الاتصال بالمكتب؟',
      aAr: 'نعم. يلتقط نموذج الحجز ما كان المكتب ليسأله عنه هاتفيًا: نوع الخدمة، والجهاز، والعطل، والعنوان بالشكل الذي يستطيع الفني استخدامه، والنافذة الزمنية. ويحصل العميل على تأكيد يفتحه على هاتفه. ويصل الطلب إلى شخص، لكنه يصل كمهمة منظّمة لا كرسالة يجب تفسيرها أولًا.',
    },
    {
      qEn: 'How do you handle an emergency differently from a routine visit?',
      aEn: 'The request form separates them, and so does the routing behind it. An emergency goes to its own path with its own response expectation, a same-day request to another, and a scheduled job to the routine board. Each path states what the response will be, so the customer knows where they stand rather than making a second call to find out.',
      qAr: 'كيف تتعاملون مع حالة طارئة بشكل مختلف عن زيارة اعتيادية؟',
      aAr: 'يفصل نموذج الحجز بينهما، ويفصل التوجيه خلفه بينهما أيضًا. فالحالة الطارئة تأخذ مسارها بمعدل استجابة مختلف، والطلب لليوم نفسه يأخذ مسارًا آخر، والمهمة المجدولة تذهب إلى اللوحة الاعتيادية. ويوضّح كل مسار ما الذي سيحدث، فيعرف العميل أين هو بدل أن يتصل مرة ثانية.',
    },
    {
      qEn: 'Will this replace our dispatch system?',
      aEn: 'No. It is built to sit in front of the tools already in use. The request, the quote, the customer history and the assistant are what the customer touches. What passes through to your existing system passes through as it does today, but through one channel instead of several. Where a system cannot be read from yet, we work out the cleanest way to bridge to it during the build rather than committing to a replacement.',
      qAr: 'هل يحلّ هذا محل نظام التوزيع لدينا؟',
      aAr: 'لا. بُني ليقف أمام الأدوات المستخدمة بالفعل. الطلب والتسعير وسجل العميل والمساعد هي ما يلمسه العميل. وما يمرّ إلى نظامك القائم يمرّ كما يمرّ اليوم، لكن عبر قناة واحدة بدل قنوات متفرقة. وحيث لا يمكن القراءة من نظام بعد، نحدّد أثناء البناء أنظف طريقة للربط به بدل الالتزام باستبداله.',
    },
    {
      qEn: 'Can the customer know the price before anyone visits?',
      aEn: 'Often, yes. Where the fault is visible from the photographs and the description — a blocked drain, a unit that will not start, a consumer unit that trips on a specific appliance — a written scope goes out before the visit, so the arrival is a job rather than a negotiation. Where the fault is genuinely hidden behind a wall or under a floor, the on-site finding is recorded against the same job with the reason for the change, so the customer sees where the difference came from.',
      qAr: 'هل يعرف العميل السعر قبل وصول أحد؟',
      aAr: 'كثيرًا ما يكون الأمر كذلك. فحين يكون العطل ظاهرًا من الصور والوصف — انسداد في التصريف، أو وحدة لا تعمل، أو لوحة توزيع تفصل عند تشغيل جهاز بعينه — يُصدر نطاق عمل مكتوب قبل الزيارة، فيصبح الوصول مهمة لا مساومة. وحين يكون العطل مخفيًا خلف جدار أو تحت أرضية، يُسجَّل ما وُجد في الموقع ضمن المهمة نفسها مع سبب التغيير، فيرى العميل من أين جاء الفرق.',
    },
    {
      qEn: 'What does the AI actually do on a home services site?',
      aEn: 'It answers the questions that repeat on every call: what you take on, what you do not, whether you cover the address, what the process is, and what the request will be handled as. It is trained on your service catalogue, your equipment, your pricing structure and your escalation rules, so it hands over to a person with the job context attached rather than making a person start from a blank page.',
      qAr: 'ماذا يفعل الذكاء الاصطناعي فعليًا في موقع خدمات منزلية؟',
      aAr: 'يجيب عن الأسئلة التي تتكرر في كل مكالمة: ما الذي تقبلونه وما لا تقبلونه، وهل تغطي العنوان، وكيف يسير المسار، وكيف يُعالَج الطلب. وهو مبني على دليل خدماتك وأجهزتك وبنية تسعيرك وقواعد التصعيد، فيحوّل إلى شخص ومعه سياق المهمة بدل أن يبدأ أحدهم من صفحة فارغة.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkDigital = isArabic ? 'المنصات الرقمية' : 'digital platforms'
  const linkWebsites = isArabic ? 'بناء مواقع الأعمال' : 'business website development'
  const linkAI = isArabic ? 'المساعدون الذكياء والأتمتة' : 'AI assistants and automation'
  const linkBooking = isArabic ? 'بناء أنظمة الحجز' : 'booking system development'
  const linkPortals = isArabic ? 'بناء بوابات العملاء' : 'client portal development'
  const linkApps = isArabic ? 'تطوير التطبيقات' : 'app development'
  const linkLogistics = isArabic ? 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات' : 'AI websites for logistics and freight companies'
  const linkAutomotive = isArabic ? 'مواقع الذكاء الاصطناعي لوكالات السيارات' : 'AI websites for car dealerships'
  const linkRiyadh = isArabic ? 'مواقع الذكاء الاصطناعي للرياض' : 'AI websites for Riyadh'
  const linkAIChange = isArabic ? 'كيف يغيّر الذكاء الاصطناعي مشاريع المواقع' : 'how AI changes website projects'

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
        <Link href={`/${locale}/digital`} style={{ color: 'inherit', textDecoration: 'none' }}>
          {isArabic ? 'المنصات الرقمية' : 'Digital'}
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

      {/* Why */}
      <Section elevated>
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
        }}>
          {isArabic ? whyAr : whyEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
          marginTop: '1.5rem',
        }}>
          {isArabic ? whyAr2 : 'It is worth being precise here about what we promise and what we do not. We build a website that works, not a field service management system, and we do not go looking for you to replace the one you already run. We build the layer the customer touches: the request, the time window, the written quote, the equipment history, and the assistant. What passes through to your system passes through as it does today, but through one channel instead of several.'}
        </p>
      </Section>

      {/* Capabilities */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? capabilitiesHeadingAr : capabilitiesHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? capabilitiesAr : capabilitiesEn).map((s, i) => (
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

      {/* Who it is for */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? fitHeadingAr : fitHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? fitAr : fitEn}
        </p>
      </Section>

      {/* Process */}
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

      {/* Stack */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? stackHeadingAr : stackHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? stackAr : stackEn}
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
          <span style={{ color: 'var(--color-text-dim)' }}>{relatedLabel}{' '}</span>
          <Link
            href={`/${locale}/digital`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkDigital}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/business-website-development-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkWebsites}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/ai-assistants-automation-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkAI}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/booking-system-development-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkBooking}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/client-portal-development-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPortals}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/app-development-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkApps}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/ai-websites-for-logistics-freight-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkLogistics}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/ai-websites-for-automotive-dealers-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkAutomotive}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/ai-websites-for-riyadh`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkRiyadh}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/how-ai-changes-website-projects`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkAIChange}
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
