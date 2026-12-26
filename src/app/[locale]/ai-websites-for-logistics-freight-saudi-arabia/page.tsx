import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-logistics-freight-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات | بريمييرا لايف'
      : 'AI Websites for Logistics Companies | Premiera Live',
    description: isArabic
      ? 'مواقع ثنائية اللغة لشركات الشحن واللوجستيات في السعودية — طلب عروض أسعار، تتبع الشحنات، وإثبات التسليم.'
      : 'Bilingual AI websites for Saudi logistics and freight firms — quote requests, shipment tracking, and proof of delivery.',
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
        ? 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات | بريمييرا لايف'
        : 'AI Websites for Logistics Companies | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة لشركات الشحن والتخزين والخدمات اللوجستية في السعودية.'
        : 'We build bilingual websites for freight, warehousing, and logistics companies across Saudi Arabia.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات | بريمييرا لايف'
        : 'AI Websites for Logistics Companies | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة لشركات الشحن واللوجستيات في السعودية.'
        : 'Bilingual AI websites for logistics companies across Saudi Arabia.',
    },
  }
}

export default async function AIWebsitesLogisticsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات'
    : 'AI Websites for Logistics and Freight Companies in Saudi Arabia'

  const h1En = 'AI Websites for Logistics and Freight Companies in Saudi Arabia'
  const h1Ar = 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for freight forwarding companies, road hauliers, contract logistics providers, and warehousing operators working across Saudi Arabia. Logistics is a business where the website is not a brochure, because the customer journey starts long before anyone speaks to a sales person and continues long after the driver leaves. A shipper in Riyadh needs to know what a delivery to Dammam will cost before they commit to it, whether a temperature-sensitive load is still within range, and whether the paperwork will be ready when customs asks for it. A driver needs to know where to go next, what to photograph on arrival, and how to close a job without calling a dispatcher. A dispatcher needs to know which vehicle is actually where, and which customer will call about a late delivery before they do. Three audiences, three sets of questions, and one shared operational truth that is usually buried in a dispatch board, a phone in the cab, and a spreadsheet in the office. What we build is a site that carries that truth forward: a quote form that asks the right questions for the kind of load being moved, a tracking view that a customer can open without an account, an assistant trained on your own lanes, rates, and service rules, and a driver flow that ends with a signed proof of delivery attached to the job. Our base is in Al Khobar, and we build for logistics and freight companies across the Kingdom.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي لوكلاء الشحن البحري والجوي، وشركات النقل البري، ومزوّدي الخدمات اللوجستية التعاقدية، ومشغّلي المستودعات العاملة في أنحاء السعودية. والخدمات اللوجستية نشاط يكون فيه الموقع ليس كتيّبًا تعريفيًا، لأن رحلة العميل تبدأ قبل أن يتحدث أحدهم إلى مندوب مبيعات بوقت طويل، وتستمر بعد أن يغادر السائق بوقت طويل. فالتاجر في الرياض يحتاج إلى معرفة تكلفة شحن إلى الدمام قبل أن يلتزم بها، ومعرفة إن كانت شحنتة الحساسة للحرارة ما تزال ضمن النطاق، ومعرفة إن كانت المستندات جاهزة حين تطلبها الجمارك. والسائق يحتاج إلى معرفة الوجهة التالية، وماذا يلتقط صورة عند الوصول، وكيف يُنهي المهمة دون أن يتصل بمنسّق. والمنسّق يحتاج إلى معرفة أين توجد المركبة فعلاً، وأي عميل سيتصل بالاشتكوى من التأخير قبل أن يتصل هو. ثلاثة جماهير، وثلاث مجموعات أسئلة، وحقيقة تشغيلية واحدة مشتركة مدفونة عادةً في لوحة توزيع، وهاتف في المقصورة، وجدول بيانات في المكتب. وما نبنيه موقع يحمل تلك الحقيقة إلى الأمام: نموذج طلب عرض سعر يسأل الأسئلة الصحيحة لنوع الشحنة التي تُنقل، وصفحة تتبع يستطيع العميل فتحها دون إنشاء حساب، ومساعد مُدرَّب على مساراتك وأسعارك وقواعد خدمتك، ومسار للسائق ينتهي بإثبات تسليم موقّع مرفق بالمهمة. قاعدتنا في الخبر، ونبني لشركات الشحن واللوجستيات في أنحاء المملكة.'

  const whyHeadingEn = 'Why a logistics website is an operational tool, not a brochure'
  const whyHeadingAr = 'لماذا موقع شركة اللوجستيات أداة تشغيلية لا كتيّب تعريفي'

  const whyEn =
    'Most freight and logistics websites in the region were written by someone who wanted a presence rather than someone who wanted the operation to run. They publish a fleet page, a services list, a map, and a contact form, and the business continues exactly as it did before the site existed. The problem is that logistics is one of the few industries where the site genuinely sits inside the workflow. A shipper who cannot get a trustworthy rate quickly does not phone you, they open the next tab. A driver who cannot see the job details clearly does not complete it properly, they improvise and call someone, and that call costs a dispatcher twenty minutes. A customer who cannot see where a shipment is will call, and the call lands in a queue ahead of the calls that are about problems. The structural issue underneath all of this is the quote. A freight quote is not a single number; it depends on the lane, the equipment type, the weight and dimensions, the commodity, the number of pieces, the pickup and delivery windows, and whether the load is standard, refrigerated, hazardous, or oversize. A generic contact form collects a name and a phone number and treats every request as equivalent, so the real work of working out what a job costs happens later, in email, by the sales desk, one request at a time, and the answer that eventually arrives is often stale. A second structural issue is the language of the paperwork. A bill of lading, a waybill, a delivery order, a customs declaration, a temperature log, and a proof of delivery are all documents with fixed fields, and those fields are written differently in the two languages a Saudi logistics company actually operates in. When the information arrives as an unstructured photo of a form, someone has to read it and type it in, which is where errors enter and where the delay is born. The third is visibility of the actual movement. Customers are not asking for a map with a dot on it; they are asking whether it is on schedule, whether it is at the border, and whether someone has signed for it. The site should be able to answer those questions from the operational record rather than by escalating them to a human. The fourth is that the customer who sends a load is rarely the person who receives it. The consignee, often in a different city and often in a different language, is the one who needs the delivery details, the arrival window, and the documents, and they have no relationship with the freight company at all.'
  const whyAr =
    'معظم مواقع الشحن واللوجستيات في المنطقة كُتبت من يريد وجودًا لا من يريد تشغيل النشاط. تُنشر فيها صفحة عن الأسطول، وقائمة بالخدمات، وخريطة، ونموذج تواصل، ويستمر العمل كما كان قبل وجود الموقع. والمشكلة أن اللوجستيات من الصناعات التي يقف فيها الموقع فعلًا داخل سير العمل. فالتاجر الذي لا يحصل على سعر موثوق بسرعة لا يتصل بك، بل يفتح التبويب التالي. والسائق الذي لا يرى تفاصيل المهمة بوضوح لا ينهيها بشكل صحيح، بل يجتهد ويتصل بأحد، وتكلفته المنسّق عشرين دقيقة. والعميل الذي لا يرى أين شحنتك سيتصل، ويذهب الاتصال إلى طابور أمام اتصالات تسأل عن مشكلات. والمشكلة البنيوية تحت كل ذلك هي عرض السعر. فعرض سعر الشحن ليس رقمًا واحدًا؛ فهو يعتمد على المسار، ونوع المركبة، والوزن والأبعاد، وطبيعة البضاعة، وعدد القطع، ونوافذ الاستلام والتسليم، وهل الشحنة عادية أو مبردة أو خطرة أو كبيرة الأبعاد. ونموذج تواصل عام يجمع اسمًا ورقم هاتف ويعامل كل طلب على أنه متساوٍ، فينتقل العمل الحقيقي إلى تحديد تكلفة المهمة إلى وقت لاحق، بالبريد، من مكتب المبيعات، طلبًا طلبًا، وغالبًا ما تكون الإجابة التي تصل متأخرة. والمشكلة البنيوية الثانية هي لغة المستندات. فسند الشحن، وبوليصة الشحن، وأمر التسليم، والإقرار الجمركي، وسجل الحرارة، وإثبات التسليم، كلها مستندات ذات حقول ثابتة، وتُكتب تلك الحقول بشكل مختلف في اللغتين اللتين تعمل بهما شركة لوجستيات سعودية فعلًا. فإذا وصلت المعلومات صورة غير منظّمة لنموذج، يضطر أحدهم إلى قراءتها وكتابتها، وهناك تدخل الأخطاء وتولد التأخير. أما الثالثة فهي رؤيته الحركة الفعلية. فالمستفيد لا يطلب خريطة عليها نقطة، بل يسأل هل الشحنة في موعدها، وهل وصلت إلى الحدود، وهل وقّع أحد على استلامها. وينبغي أن يجيب الموقع عن هذه الأسئلة من سجل التشغيل بدلًا من تصعيدها إلى شخص. والرابعة أن من يرسل الشحنة نادرًا ما يكون هو من يستلمها. فالمستلم، وغالبًا في مدينة أخرى وبلغة أخرى، هو من يحتاج تفاصيل التسليم ونافذة الوصول والمستندات، ولا علاقة له بشركة الشحن أصلًا.'

  const capabilitiesHeadingEn = 'What we build into the site'
  const capabilitiesHeadingAr = 'ماذا نُدمج في الموقع'

  const capabilitiesEn = [
    {
      title: 'A quote request that captures what a lane actually costs',
      body: 'A request form built around freight, not around a contact form. It asks for origin and destination, equipment type, weight and dimensions, piece count, commodity, temperature requirement, and the pickup and delivery windows, and it adapts the questions to the mode of transport. The assistant fills in what it can infer and asks only for what it cannot, so a customer does not abandon the form halfway through because it is longer than they expected.',
    },
    {
      title: 'Shipment tracking a customer can open without an account',
      body: 'A public tracking view where a customer enters a reference and sees the current status, the last recorded event, and the expected delivery window, in their own language. It answers the questions people actually ask — is it on schedule, has it reached the border, has it been signed for — instead of showing a map with a dot on it and leaving the interpretation to the customer.',
    },
    {
      title: 'A driver flow that ends with proof of delivery attached',
      body: 'A mobile-first job flow for drivers and crews: the order details, the pickup and delivery addresses, the documents needed, and the capture steps, all on a phone that works on a weak signal. The delivery closes with a signature, photographs of the goods and the paperwork, and any exception noted, and the record is attached to the job automatically rather than assembled later by an office.',
    },
    {
      title: 'Document extraction for the paperwork that arrives by photo',
      body: 'Bill of lading, waybill, delivery order, and proof of delivery commonly reach the office as photographs. The intake flow reads them and extracts the fixed fields into structured records — the parties, the reference numbers, the dates, the weights, and the declared goods — with the original image kept alongside, so the data is searchable and the document is still there when a customs question needs it answered.',
    },
    {
      title: 'An assistant trained on your lanes, rates, and service rules',
      body: 'An assistant grounded in the things an operations team already knows: the lanes served, the equipment run, the surcharge rules applied, the cut-off times worked to, and the exceptions allowed. It answers the customer questions that repeat every day and flags the ones that need a dispatcher, then hands over to a person rather than guessing.',
    },
    {
      title: 'A customer portal for the people you do not know yet',
      body: 'A private area where the consignee, the shipper, and the account team see the same record: the documents, the status history, the invoices, and the delivery confirmations. It removes the enquiry calls that arrive from someone who has never heard of the company and cannot be reached on the number that was published.',
    },
  ]
  const capabilitiesAr = [
    {
      title: 'طلب عرض سعر يلتقط ما يكلّفه المسار فعليًا',
      body: 'نموذج طلب مبني على الشحن لا على نموذج تواصل. يسأل عن نقطة الانطلاق والوجهة، ونوع المركبة، والوزن والأبعاد، وعدد القطع، ونوع البضاعة، ومتطلبات الحرارة، ونوافذ الاستلام والتسليم، ويتكيّف الأسئلة مع وسيلة النقل. ويملأ المساعد ما يمكنه استنتاجه ولا يسأل إلا عمّا لا يستطيع، فلا يترك العميل النموذج في منتصفه بسبب طوله عن المتوقع.',
    },
    {
      title: 'تتبع الشحنات يفتحه العميل دون إنشاء حساب',
      body: 'صفحة تتبع عامة يدخل فيها العميل رقم المرجع فيرى الحالة الحالية وآخر حدث مسجّل ونافذة التسليم المتوقعة، بلغته. وتجيب عن الأسئلة التي يطرحها الناس فعلًا — هل في الموعد، هل وصل إلى الحدود، هل وقّع على الاستلام — بدل عرض خريطة عليها نقطة وترك التفسير للعميل.',
    },
    {
      title: 'مسار للسائق ينتهي بإثبات تسليم مرفق',
      body: 'مسار مهام مصمم للهاتف أولًا للسائقين والطواقم: تفاصيل المهمة، وعناوين الاستلام والتسليم، والمستندات المطلوبة، وخطوات التوثيق، كل ذلك على هاتف يعمل على إشارة ضعيفة. ويُغلق التسليم بتوقيع، وصور للبضاعة والمستندات، وتسجيل أي استثناء، ويُرفق السجل بالمهمة تلقائيًا بدل تجميعه لاحقًا في المكتب.',
    },
    {
      title: 'استخراج بيانات المستندات التي تصل صورة',
      body: 'سند الشحن، وبوليصة الشحن، وأمر التسليم، وإثبات التسليم تصل إلى المكتب عادةً في صور. يقرأ مسار الاستقبال هذه الصور ويستخرج الحقول الثابتة إلى سجلات منظّمة — الأطراف، والأرقام المرجعية، والتواريخ، والأوزان، والبضاعة المصرّح بها — مع الاحتفاظ بالصورة الأصلية، فتتصبح البيانات قابلة للبحث ويبقى المستند موجودًا حين يأتي سؤال جمركي يحتاج إجابة.',
    },
    {
      title: 'مساعد مبني على مساراتك وأسعارك وقواعد خدمتك',
      body: 'مساعد مبني على ما يعرفه فريق العمليات بالفعل: المسارات التي تُخدم، والمركبات التي تُشغَّل، وقواعد الرسوم الإضافية المطبَّقة، ومواعيد الإغلاق المُتَّبعة، والاستثناءات المسموح بها. يجيب عن أسئلة العملاء المتكررة يوميًا، ويعلّم الأسئلة التي تحتاج منسّقًا، ثم يحوّلها إلى شخص بدلًا من التخمين.',
    },
    {
      title: 'بوابة عملاء لمن لا تعرفهم بعد',
      body: 'مساحة خاصة يرى فيها المستلم والباعث وفريق الحسابات السجل نفسه: المستندات، وسجل الحالة، والفواتير، وتأكيدات التسليم. وتُزيل مكالمات الاستفسار التي تصل من شخص لم يسمع بالشركة من قبل ولا يمكن الوصول إليه على الرقم الذي نُشر.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for carriers and forwarders whose website is not keeping pace with how they actually operate. That includes road hauliers running a mixed fleet across the Kingdom who need dispatch to see the job, the driver to see the job, and the customer to see the same job from three different screens; freight forwarders handling air and ocean consignments whose customers ask the same questions about customs documents, cut-off times, and duties and who need those answers on the site rather than in a mailbox; contract logistics operators running warehouses and distribution centres who need inbound scheduling, stock visibility, and outbound dispatch connected to a customer portal; last-mile delivery firms handling high shipment volumes where every minute of manual status handling is paid for in volume; and the specialist operators who cannot be fitted into a generic template, such as temperature-controlled transport for food and pharmaceuticals, or oversized and project cargo where the quote depends on a survey rather than a form. It also suits a company that has just won a new contract and needs to present the capability to a large enterprise buyer with procurement requirements, because a site that documents equipment, process, and reporting is part of how that conversation gets started. The common thread is a business where the customer is waiting for information the operations team already holds, and where the website is currently just one more place the customer has to ask.'
  const fitAr =
    'نبني هذه المواقع للناقلين ووكلاء الشحن الذين يتأخر موقعهم عن طريقة تشغيلهم الفعلية. ويشمل ذلك شركات النقل البري التي تشغّل أسطولًا مختلطًا في أنحاء المملكة وتحتاج إلى أن يرى التوزيع المهمة، وأن يرى السائق المهمة، وأن يرى العميل المهمة نفسها من ثلاث شاشات مختلفة؛ ووكلاء الشحن البحري والجوي الذين يتعاملون مع شحنات يشتريها العميل نفسه، ويطرح الأسئلة نفسها عن المستندات الجمركية ومواعيد الإغلاق والرسوم، ويحتاجون إلى إجاباتها على الموقع لا في صندوق البريد؛ ومزودو الخدمات اللوجستية التعاقدية الذين يديرون مستودعات ومراكز توزيع ويحتاجون إلى ربط جدولة الاستلام برؤية المخزون وتوزيع التسليم ببوابة العملاء؛ وشركات التوصيل في المرحلة الأخيرة التي تتعامل مع أعداد كبيرة من الشحنات حيث تُدفع كل دقيقة من المعالجة اليدوية للحالة بثمن الحجم؛ والمشغّلون المتخصصون الذين لا يناسبهم نموذج عام، مثل النقل المبرّد للأغذية والأدوية، أو الشحنات فائقة الحجم ومشاريع الشحن التي يعتمد عرض سعرها على المعاينة لا على نموذج. كما يناسب الشركة التي فازت بعقد جديد وتحتاج إلى تقديم قدرتها أمام مشترٍ مؤسسي كبير له متطلبات مشتريات، فالموقع الذي يوثّق المعدات والإجراءات والتقارير جزء من كيفية بدء تلك المحادثة. والخيط المشترك هو نشاط ينتظر فيه العميل معلومات يملكها فريق العمليات بالفعل، والموقع هو حاليًا مجرد مكان إضافي يسأل فيه العميل.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Review of your lanes, equipment, and paperwork',
      body: 'We start from what is already run on — the lanes served, the equipment owned or chartered, the documents required on each type of move, the way quotes are calculated, the cut-off times worked to, and the tools where the operational record lives — and work out what can be published as it is and what has to be written from scratch.',
    },
    {
      step: 'Quote, tracking, and driver flow design',
      body: 'We agree how a quote is requested and calculated, what a customer sees at each status, what the driver is asked to capture on arrival, which fields each document carries, and how an exception is raised and cleared. Nothing is written before we are both clear on which question each screen is meant to answer.',
    },
    {
      step: 'Design and front-end build',
      body: 'Bilingual design — the quote flow, the tracking view, the customer portal, the driver job screen, and the admin views — built mobile-first, because the driver is on a phone at a loading bay and the customer checking a shipment is usually on one too.',
    },
    {
      step: 'AI training and data wiring',
      body: 'The assistant is trained on the live lanes, rates, service rules, and document set, and the quote form, document extraction, and tracking view are generated from the same source. They are wired in together rather than added one after another.',
    },
    {
      step: 'Launch, then keep it current',
      body: 'We launch with the quote, tracking, and driver flows in place, then review the first requests and the first jobs that come in and refine the assistant, the fields, and the status definitions based on what the dispatchers and the drivers actually need.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة مساراتك ومعداتك ومستنداتك',
      body: 'نبدأ مما يعمل بالفعل — المسارات التي تُخدم، والمعدات التي تملكها أو تستأجرها، والمستندات المطلوبة لكل نوع من الشحنات، وطريقة حساب عروض الأسعار، ومواعيد الإغلاق المتبعة، والأدوات التي تعيش فيها السجلات التشغيلية — ونحدّد ما يمكن نشره كما هو وما يجب كتابته من الصفر.',
    },
    {
      step: 'تصميم عرض السعر والتتبع ومسار السائق',
      body: 'نتفق على كيفية طلب عرض السعر وحسابه، وما يراه العميل عند كل حالة، وماذا يلتقط السائق عند الوصول، وما الحقول التي يحملها كل مستند، وكيف يُفتح الاستثناء ويُغلق. ولا يُكتب أي سطر قبل أن نكون متفقين على السؤال الذي تجيب عنه كل شاشة.',
    },
    {
      step: 'التصميم وبناء الواجهة الأمامية',
      body: 'نظام تصميم ثنائي اللغة — مسار طلب السعر، وصفحة التتبع، وبوابة العميل، وشاشة مهمة السائق، وشاشات الإدارة — يُبنى أولًا للهاتف، لأن السائق يكون على هاتف عند رصيف التحميل والعميل الذي يتابع شحنته يكون على هاتف غالبًا.',
    },
    {
      step: 'تدريب الذكاء الاصطناعي وربط البيانات',
      body: 'يُدرَّب المساعد على المسارات المنشورة والأسعار وقواعد الخدمة ومجموعة المستندات، وتُولَّد نماذج طلب السعر واستخراج المستندات وصفحة التتبع من المصدر نفسه. ويُربط ذلك معًا لا واحدًا بعد الآخر.',
    },
    {
      step: 'الإطلاق ثم الاستمرار في التحديث',
      body: 'نطلق الموقع مع مسارات عرض السعر والتتبع والسائق جاهزة، ثم نراجع أول الطلبات وأول المهام الواردة ونحسّن المساعد والحقول وتعريفات الحالات بناءً على ما يحتاجه الموزّعون والسائقون فعلًا.',
    },
  ]

  const stackHeadingEn = 'How it sits in your operation'
  const stackHeadingAr = 'كيف يتموضع في عملياتك'

  const stackEn =
    'The site is built so that it does not become a second record of the truth that a dispatch team has to keep in step by hand. Rates, lanes, equipment, service rules, and status definitions are generated from the source the business already runs on — the rate sheet, the lane list, the tariff table, or the process document the operations lead rewrites when the terms change. That is what keeps the quote on the site aligned with the quote that would actually be accepted, and it is what allows a change in policy to reach the site without a separate editorial project. The assistant layer is configured against that content rather than coded separately, so the same pattern holds whether a single site is run or a network of depots. Ownership of the content is not lost: the team gets a content system it can run and keep current, with the AI layer sitting on top as a service that is reviewed and adjusted alongside it.'
  const stackAr =
    'يُبنى الموقع بحيث لا يتحول إلى سجل ثانٍ للحقيقة يضطر فريق التوزيع إلى مزامنته يدويًا. تُولَّد الأسعار والمسارات والمعدات وقواعد الخدمة وتعريفات الحالات من المصدر الذي يعمل منه النشاط بالفعل — جدول الأسعار، وقائمة المسارات، وجدول التعريفات، أو مستند الإجراءات الذي يعيد كتابته مسؤول العمليات عند تغير الشروط. وهذا ما يُبقي عرض السعر على الموقع متوافقًا مع السعر الذي يُقبل فعلًا، ويسمح بتغير السياسة أن يصل إلى الموقع دون مشروع تحريري منفصل. وتُكوَّن طبقة المساعد على هذا المحتوى ولا تُكتب منفصلة عنه، فيبقى النمط نفسه سواء أُدير موقع واحد أو شبكة من المستودعات. ولا تُفقد ملكية المحتوى: يحصل الفريق على نظام محتوى يستطيع تشغيله وتحديثه، مع طبقة ذكاء اصطناعي تعمل فوقه كخدمة نراجعها ونعدّلها معه.'

  const faqData = [
    {
      qEn: 'Will the AI quote the job on its own?',
      aEn: 'No. The assistant gathers the details a rate depends on — lane, equipment, dimensions, weight, commodity, temperature requirement, and windows — and prepares the request in the form the team works with, but the rate itself is calculated using the tariff and confirmed by a person. The site removes the retyping and the back-and-forth, not the pricing decision.',
      qAr: 'هل يقدّر الذكاء الاصطناعي السعر وحده؟',
      aAr: 'لا. يجمع المساعد التفاصيل التي يعتمد عليها السعر — المسار، والمركبة، والأبعاد، والوزن، ونوع البضاعة، ومتطلبات الحرارة، والنوافذ — ويجهّز الطلب بالصيغة التي يعمل بها الفريق، لكن السعر نفسه يُحتسب بجدول التعريفات ويُعتمد من شخص. الموقع يلغي إعادة الكتابة والمراسلات، لا قرار التسعير.',
    },
    {
      qEn: 'Can customers track a shipment without creating an account?',
      aEn: 'Yes. The tracking view is a public flow entered with a reference number, so a customer or consignee can see the current status, the last recorded event, and the expected delivery window without registering. The customer portal is separate and is for the documents, invoices, and history that need an account.',
      qAr: 'هل يستطيع العميل تتبع شحنة دون إنشاء حساب؟',
      aAr: 'نعم. صفحة التتبع مسار عام يُدخل برقم المرجع، فيستطيع العميل أو المستلم رؤية الحالة الحالية وآخر حدث مسجّل ونافذة التسليم المتوقعة دون تسجيل. وبوابة العميل منفصلة، وهي للمستندات والفواتر والسجل الذي يحتاج حسابًا.',
    },
    {
      qEn: 'How does the site handle documents that arrive as photographs?',
      aEn: 'Bills of lading, waybills, delivery orders, and proofs of delivery commonly arrive as images. The intake reads them and extracts the fixed fields — the parties, the reference numbers, the dates, the weights, and the declared goods — into structured records, and keeps the original image attached. A person confirms anything the extraction is not confident about before it goes into the operational record.',
      qAr: 'كيف يتعامل الموقع مع المستندات التي تصل صورة؟',
      aAr: 'سندات الشحن وبوالص الشحن وأوامر التسليم وإثباتات التسليم تصل عادةً في صورة. يقرأ مسار الاستقبال هذه الصور ويستخرج الحقول الثابتة — الأطراف، والأرقام المرجعية، والتواريخ، والأوزان، والبضاعة المصرّح بها — إلى سجلات منظّمة، ويحتفظ بالصورة الأصلية مرفقة. ويعتمد شخص أي حقل لم يكن الاستخراج واثقًا منه قبل دخوله السجل التشغيلي.',
    },
    {
      qEn: 'Can the driver flow work on a weak connection?',
      aEn: 'Yes. The job screen is designed for a phone at a loading bay: the details are readable at a glance, the capture steps are short, and the job can be closed with a signature and photographs even where the signal drops, syncing when it returns. Losing a signature because the network failed is not an acceptable failure mode in this operation, so the flow is built around it.',
      qAr: 'هل يعمل مسار السائق على إشارة ضعيفة؟',
      aAr: 'نعم. صُممت شاشة المهمة للهاتف عند رصيف التحميل: التفاصيل مقروءة في لمحة، وخطوات التوثيق قصيرة، ويمكن إغلاق المهمة بتوقيع وصور حتى لو انقطعت الإشارة، فيُزامن عند عودتها. وفقدان التوقيع بسبب تعطّل الشبكة ليس فشلًا مقبولًا في هذا النشاط، ولذلك بُني المسار حوله.',
    },
    {
      qEn: 'Will this replace our transport management system?',
      aEn: 'No. It is built to sit in front of the tools already in use. The quote form, the tracking view, the driver flow, and the customer portal are what customers and drivers touch, and the operational data is passed through to the existing system rather than duplicated into a second board that dispatchers have to maintain alongside the first.',
      qAr: 'هل يحلّ هذا محل نظام إدارة النقل لدينا؟',
      aAr: 'لا. بُني ليقف أمام الأدوات المستخدمة بالفعل. نموذج طلب السعر وصفحة التتبع ومسار السائق وبوابة العميل هي ما يلمسه العملاء والسائقون، وتُمرَّر البيانات التشغيلية إلى النظام القائم بدل تكرارها في لوحة ثانية يضطر الموزّعون إلى صيانتها إلى جانب الأولى.',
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
  const linkPortals = isArabic ? 'بناء بوابات العملاء' : 'client portal development'
  const linkPlatforms = isArabic ? 'بناء منصات الأعمال' : 'business platform development'
  const linkApps = isArabic ? 'تطوير التطبيقات' : 'app development'
  const linkBooking = isArabic ? 'بناء أنظمة الحجز' : 'booking system development'
  const linkEcommerce = isArabic ? 'مواقع الذكاء الاصطناعي للتجارة الإلكترونية' : 'AI websites for e-commerce'
  const linkIndustrial = isArabic ? 'مواقع الذكاء الاصطناعي لموردي الصناعة' : 'AI websites for industrial suppliers'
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
            href={`/${locale}/services/client-portal-development-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPortals}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/business-platform-development-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPlatforms}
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
            href={`/${locale}/services/booking-system-development-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkBooking}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/ai-websites-for-ecommerce-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkEcommerce}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/ai-websites-for-industrial-suppliers-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkIndustrial}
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
