import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-construction-companies-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي للمقاولين في السعودية | بريمييرا لايف'
      : 'AI Websites for Construction Companies | Premiera Live',
    description: isArabic
      ? 'مواقع ثنائية اللغة لمقاولي البناء في السعودية — مشاريع سابقة واستفسارات المنافسات وبوابة عملاء.'
      : 'Bilingual AI websites for Saudi contractors and construction firms — project portfolios, tender enquiries, and client portals.',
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
        ? 'مواقع الذكاء الاصطناعي للمقاولين في السعودية | بريمييرا لايف'
        : 'AI Websites for Construction Companies | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة لمقاولي البناء في السعودية — مشاريع سابقة واستفسارات المنافسات وبوابة عملاء.'
        : 'We build bilingual websites for construction companies in Saudi Arabia — project portfolios, tender enquiries, and client portals.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي للمقاولين في السعودية | بريمييرا لايف'
        : 'AI Websites for Construction Companies | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة لمقاولي البناء في السعودية.'
        : 'Bilingual websites for construction companies across Saudi Arabia.',
    },
  }
}

export default async function AIWebsitesConstructionPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع الذكاء الاصطناعي للمقاولين في السعودية'
    : 'AI Websites for Construction Companies in Saudi Arabia'

  const h1En = 'AI Websites for Construction Companies in Saudi Arabia'
  const h1Ar = 'مواقع الذكاء الاصطناعي للمقاولين في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for construction companies and contracting firms working across Saudi Arabia. A contractor website is judged on one thing: whether a developer, consultant, or owner can look at it and believe the work will be delivered properly. That means the projects have to be visible, the project types have to be searchable, the enquiry has to reach the right estimator, and the documents a client asks for have to be available without a phone call. We design and build those sites ourselves — the project portfolio, the capability and project-type pages, the tender enquiry flow, the client portal, and the content that keeps the pages ranking in every city where you bid. Our base is in Al Khobar, and the engineering team works with clients across the Kingdom.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي لشركات البناء ومقاولي الأعمال الذين يعملون في أنحاء السعودية. يُحكم على موقع المقاول بأمر واحد: هل يستطيع المطور أو الاستشاري أو المالك أن ينظر إليه ويطمئن إلى أن العمل سيُنجز بإتقان. يعني ذلك أن المشاريع يجب أن تكون مرئية، وأنواع المشاريع قابلة للبحث، وأن يصل الاستفسار إلى المقدِّر المناسب، وأن تكون المستندات التي يطلبها العميل متاحة دون مكالمة هاتفية. نحن نصمم هذه المواقع ونبنيها بأنفسنا — معرض المشاريع وصفحات القدرات وأنواع المشاريع ومسار استفسار المنافسات وبوابة العملاء والمحتوى الذي يُبقي هذه الصفحات في مراتب البحث في كل مدينة تقدّم فيها بعروضك. قاعدتنا في الخبر، ويعمل فريق الهندسة مع عملاء في أنحاء المملكة.'

  const whyHeadingEn = 'Why a contractor website has to do more than show photographs'
  const whyHeadingAr = 'لماذا يجب أن يفعل موقع المقاول أكثر من عرض الصور'

  const whyEn =
    'Most contractor websites in Saudi Arabia are a gallery of finished buildings with a phone number underneath. That format works when a friend of the owner is deciding between three contractors. It stops working the moment the enquiry comes from a developer’s procurement team comparing you against four competitors, or from a consultant who needs to see whether you have built a specific type of project before. The decision in construction is not made on aesthetics. It is made on evidence: what you have built, where, in what scope, at what stage of delivery, and whether you can show it. A site that only carries photographs asks the client to take the company’s word for all of it, and the client who does the asking leaves to a competitor whose site answered the questions instead. AI earns its place here in a specific way. It turns a static portfolio into a searchable record of the company’s actual capability — the project type, the contract value band you choose to publish, the region, the delivery stage — so that a person searching for a contractor who has delivered comparable work finds you without having to email anyone. It also handles the enquiry flow: a tender or prequalification request arrives in a structured form with the scope, the drawings, the programme, and the commercial terms, and it reaches the estimator with that information attached rather than as a message with three attachments and no context. And it handles the documents: certifications, safety records, insurance certificates, and method statements, organised so they can be found, checked, and served in both languages without anyone maintaining a separate PDF folder that is out of date by the time the client asks.'
  const whyAr =
    'معظم مواقع المقاولين في السعودية معرض لمبانٍ منجزة يعلوه رقم هاتف. يعمل هذا الشكل عندما يختار صديق المالك بين ثلاثة مقاولين. ويتوقف عن العمل لحظة وصول الاستفسار من فريق مشتريات مطور يقارنك بأربعة منافسين، أو من استشاري يحتاج أن يرى إن كنت قد بنيت نوعًا محددًا من المشاريع من قبل. القرار في البناء لا يُتخذ على الجمال، بل على الأدلة: ماذا بنيت، وأين، وبأي نطاق، وفي أي مرحلة تسليم، وهل تستطيع إظهار ذلك. الموقع الذي يحمل صورًا فقط يطلب من العميل تصديق كلام الشركة، والعميل الذي يسأل ينتقل إلى منافسٍ موقعه أجاب عن الأسئلة بدل أن يسأل. يجد الذكاء الاصطناعي مكانه هنا بصيغة محددة: يحوّل المعرض الثابت إلى سجل قابل للبحث لقدرة الشركة الفعلية — نوع المشروع ونطاق القيمة التعاقدية التي تختار نشره والمنطقة ومرحلة التسليم — فيجدك من يبحث عن مقاولٍ سلّم أعمالًا مماثلة دون أن يحتاج لمراسلة أحد. ويتولى أيضًا مسار الاستفسار: يصل طلب المنافسة أو التأهيل المسبق في نموذج منظّم يحمل النطاق والمخططات والبرنامج الزمني والشروط التجارية، فيصل إلى المقدِّر بهذه المعلومات مرفقة لا كرسالة فيها ثلاثة مرفقات بلا سياق. ويتولى المستندات كذلك: الشهادات وسجلات السلامة وشهادات التأمين ومنهجيات التنفيذ، منظّمة بحيث يمكن العثور عليها ومراجعتها وتقديمها باللغتين دون أن يحتفظ أحد بمجلد ملفات PDF منفصل يسبقونه بوقت طويل.'

  const capabilitiesHeadingEn = 'What we build into the site'
  const capabilitiesHeadingAr = 'ماذا نُدمج في الموقع'

  const capabilitiesEn = [
    {
      title: 'A project portfolio that carries evidence',
      body: 'Every completed and in-progress project gets its own page with the scope, the contract type, the region, the delivery stage, the client category, and the disciplines involved — not a grid of photographs with no context. The pages are generated from your own project data, so adding a project updates the portfolio, the capability pages, and the sitemap together.',
    },
    {
      title: 'Search by project type and capability',
      body: 'A developer looking for a contractor who has built a hospital, an industrial warehouse, a residential tower, or a fit-out needs to find that evidence by describing it, not by browsing. The site is organised so that project type, region, scale band, and discipline are filters and search terms rather than an assumption about what the visitor wants to read first.',
    },
    {
      title: 'A tender and prequalification enquiry flow',
      body: 'A structured request form that captures the project scope, the programme, the drawings or documents attached, and the commercial terms in one pass, so the estimator receives a complete pack instead of a forwarding chain of emails. The request reaches the right desk by project type, and you can see which requests came in and what happened to each one.',
    },
    {
      title: 'A client and consultant portal',
      body: 'A private area where the client or consultant follows a live project — progress, milestone updates, issued drawings, approvals, and the files that belong to that project — without asking your project engineer to send the same update to five recipients every week.',
    },
    {
      title: 'An assistant that knows your documentation',
      body: 'An assistant trained on your own project records, capability statements, and document set. It answers the recurring prequalification questions — the scale of work you handle, the regions you operate in, the contract models you work under, how your safety documentation is organised — in Arabic and English, and hands the conversation to a person when the question affects a bid.',
    },
    {
      title: 'Bilingual pages that read like a contractor wrote them',
      body: 'Full Arabic and English coverage with correct hreflang between them, structured data on the same pattern as the rest of this site, and metadata written around the phrases your buyers actually search — the project type, the city, the scope — rather than around the word "contractor" on its own.',
    },
  ]

  const capabilitiesAr = [
    {
      title: 'معرض مشاريع يحمل الأدلة',
      body: 'كل مشروع منجز أو قيد التنفيذ يحصل على صفحته بنطاق العمل ونوع العقد والمنطقة ومرحلة التسليم وفئة العميل والتخصصات المشتركة فيه — لا شبكة صور بلا سياق. تُولَّد هذه الصفحات من بيانات مشاريعك الفعلية، فيُحدَّث المعرض وصفحات القدرات وخريطة الموقع معًا عند إضافة مشروع.',
    },
    {
      title: 'بحث بنوع المشروع والقدرة',
      body: 'المطور الذي يبحث عن مقاول بنى مستشفى أو مستودعًا صناعيًا أو برجًا سكنيًا أو تجديدًا يحتاج أن يجد تلك الأدلة بوصفها، لا بالتصفح. يُنظَّم الموقع بحيث يكون نوع المشروع والمنطقة وفئة الحجم والتخصص فلاتر وكلمات بحث، لا افتراضًا حول ما يريد الزائر قراءته أولًا.',
    },
    {
      title: 'مسار استفسار المنافسة والتأهيل المسبق',
      body: 'نموذج طلب منظّم يجمع نطاق المشروع والبرنامج الزمني والمخططات أو المستندات المرفقة والشروط التجارية في مرة واحدة، فيصل إلى المقدِّر بحزمة كاملة بدل سلسلة تحويلات بريدية. ويصل الطلب إلى المكتب المسؤول بحسب نوع المشروع، وترى أي الطلبات وردت وما جرى لكل منها.',
    },
    {
      title: 'بوابة للعميل والاستشاري',
      body: 'مساحة خاصة يتبع فيها العميل أو الاستشاري مشروعًا حيًّا — التقدم وتحديثات المراحل والمخططات الصادرة والاعتمادات والملفات الخاصة بذلك المشروع — دون أن يطلب من مهندس المشروع إرسال التحديث نفسه لخمسة متلقين كل أسبوع.',
    },
    {
      title: 'مساعد يعرف وثائقك',
      body: 'مساعد يُدرَّب على سجلات مشاريعك وبيانات قدراتك ومجموعة وثائقك. يجيب عن أسئلة التأهيل المسبق المتكررة — حجم الأعمال التي تتولاها والمناطق التي تعمل فيها وأنماط التعاقد التي تعمل بموجبها وكيف تُنظَّم وثائق السلامة لديك — بالعربية والإنجليزية، ويحوّل المحادثة إلى شخص حين تؤثر الإجابة في عرض سعر.',
    },
    {
      title: 'صفحات ثنائية اللغة تُقرأ كأنها كُتبت من مقاول',
      body: 'تغطية كاملة بالعربية والإنجليزية مع hreflang صحيح بينهما، وبيانات منظّمة على النمط نفسه لبقية هذا الموقع، وبيانات وصف مكتوبة حول العبارات التي يبحث بها مشترونك فعلًا — نوع المشروع والمدينة والنطاق — لا حول كلمة "مقاول" وحدها.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for the contractors whose credibility is not obvious from a photograph. That includes general building contractors working on commercial, residential, and mixed-use projects; civil and infrastructure contractors bidding on roads, utilities, and site works; industrial and warehouse builders; fit-out and interior contractors; and the specialist subcontractors whose capability is defined by a trade rather than a building type. It also suits the contractor who has spent years working for a small number of repeat clients and has never had to win work in the open market, because the site is what turns a referral-based business into one that can be considered by a procurement team it has never met. The common thread is a body of real work that is worth showing and a buyer who arrives with a specification in mind. Whether the company has delivered a handful of projects or is running several sites at once, the site works if the underlying project data is available in a form the AI layer can read.'
  const fitAr =
    'نبني هذه المواقع للمقاولين الذين لا تُظهر مصداقيتهم صورة واحدة. ويشمل ذلك المقاولين العموميين الذين ينفذون مشاريع تجارية وسكنية ومتعددة الاستخدامات، ومقاولي البنية التحتية والأعمال المدنية الذين ينافسون على الطرق والمرافق وأعمال المواقع، وبناة الصناعات والمستودعات، ومقاولي التجديدات والداخليات، والمقاولين المتخصصين الذين تُعرَّف قدرتهم بالمهنة لا بنوع المبنى. كما يناسب المقاول الذي عمل سنوات مع عدد صغير من العملاء المتكررين ولم يكن بحاجة قط إلى كسب عمل في السوق المفتوحة، فالموقع هو ما يحوّل عملًا قائمًا على التوصية إلى عمل يستطيع فريق مشتريات لم يلتقِ به أن ينظر فيه. والخيط المشترك هو سجل أعمال حقيقي يستحق العرض ومشترٍ يصل بمواصفة في ذهنه. سواء سلّمت الشركة عددًا قليلًا من المشاريع أو كانت تُدير مواقع في وقت واحد، فإن الموقع يعمل متى كانت بيانات المشاريع الأساسية متاحة بصيغة تستطيع طبقة الذكاء الاصطناعي قراءتها.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Review of your project record',
      body: 'We start from the material you already hold — project lists, contracts, capability statements, certification records, the document set you send to clients — and work out what a buyer can be shown and what has to be written from scratch.',
    },
    {
      step: 'Information architecture and search behaviour',
      body: 'We agree the site map, the project-type structure, the filters, the enquiry flow, and what the portal exposes to clients. Nothing is written before we are both clear on which question each page is meant to answer.',
    },
    {
      step: 'Design and front-end build',
      body: 'Bilingual design, project pages, capability pages, the enquiry forms, and the portal interface — built mobile-first, because most people who look up a contractor do it on a phone, usually before they have spoken to anyone.',
    },
    {
      step: 'AI training and data wiring',
      body: 'The assistant is trained on your project records and documents, and the portfolio pages are generated from the same source data. The enquiry flow, the document library, and the assistant are wired in together rather than added one after another.',
    },
    {
      step: 'Launch, then keep it current',
      body: 'We launch with the enquiry flow and the document library in place, then review the first enquiries that come in and refine the assistant, the filters, and the project structure based on what buyers actually ask for.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة سجل مشاريعك',
      body: 'نبدأ من المادة التي تملكها بالفعل — قوائم المشاريع والعقود وبيانات القدرة وسجلات الشهادات ومجموعة الوثائق التي ترسلها للعملاء — ونحدّد ما يمكن عرضه للمشتري وما يجب كتابته من الصفر.',
    },
    {
      step: 'هندسة المعلومات وسلوك البحث',
      body: 'نتفق على خريطة الموقع وهيكل أنواع المشاريع والفلاتر ومسار الاستفسار وما تعرضه البوابة للعملاء. ولا يُكتب أي سطر قبل أن نكون متفقين على السؤال الذي تجيب عنه كل صفحة.',
    },
    {
      step: 'التصميم وبناء الواجهة الأمامية',
      body: 'نظام تصميم ثنائي اللغة وصفحات المشاريع وصفحات القدرات ونماذج الاستفسار وواجهة البوابة — تُبنى أولًا للهاتف، لأن أغلب من يبحث عن مقاول يفعل ذلك على الجوال، وغالبًا قبل أن يتحدث إلى أحد.',
    },
    {
      step: 'تدريب الذكاء الاصطناعي وربط البيانات',
      body: 'يُدرَّب المساعد على سجلات مشاريعك ووثائقك، وتُولَّد صفحات المعرض من مصدر البيانات نفسه. ويُربط مسار الاستفسار ومكتبة الوثائق والمساعد معًا لا واحدًا بعد الآخر.',
    },
    {
      step: 'الإطلاق ثم الاستمرار في التحديث',
      body: 'نطلق الموقع مع مسار الاستفسار ومكتبة الوثائق جاهزين، ثم نراجع أول الاستفسارات الواردة ونحسّن المساعد والفلاتر وهيكل المشاريع بناءً على ما يطلبه المشترون فعلًا.',
    },
  ]

  const stackHeadingEn = 'How it sits in your stack'
  const stackHeadingAr = 'كيف يتموضع في بنيتك التقنية'

  const stackEn =
    'The site is built so that it does not become a separate system your team has to maintain by hand. Project pages, capability pages, and the document library are generated from the same source your project data already comes from — a spreadsheet, a project management tool, an estimating system, or a folder your project engineer maintains. That is what keeps a portfolio from going stale, and it is what allows a new project to be published in the same week it is awarded. The assistant layer is configured against that content rather than coded separately, so the same pattern holds whether the company runs one site or many. You do not lose ownership of your content: your team gets a content system it can run and keep up to date, with the AI layer sitting on top as a service that is reviewed and adjusted alongside you.'
  const stackAr =
    'يُبنى الموقع بحيث لا يتحول إلى نظام منفصل يضطر فريقك إلى صيانته يدويًا. تُولَّد صفحات المشاريع وصفحات القدرات ومكتبة الوثائق من المصدر نفسه الذي تأتي منه بيانات مشاريعك بالفعل — جدول بيانات أو أداة إدارة مشاريع أو نظام تقدير أو مجلد يصونه مهندس المشروع. وهذا ما يمنع المعرض من التقادم، ويسمح بنشر مشروع جديد في الأسبوع نفسه الذي مُنح فيه. وتُكوَّن طبقة المساعد على هذا المحتوى ولا تُكتب منفصلة عنه، فيبقى النمط نفسه سواء كانت الشركة تدير موقعًا واحدًا أو مواقع كثيرة. ولا تفقد ملكيتك لمحتواك: يحصل فريقك على نظام محتوى يستطيع تشغيله وتحديثه، مع طبقة ذكاء اصطناعي تعمل فوقه كخدمة نراجعها ونعدّلها معك.'

  const faqData = [
    {
      qEn: 'Is this a different website from a normal contractor portfolio?',
      aEn: 'It is a portfolio in form, but the structure underneath is different. A standard portfolio shows photographs. This one treats the project record as structured data — type, region, contract type, delivery stage, disciplines — so it can be searched, filtered, and written into pages automatically, and so a buyer can find evidence of comparable work instead of scrolling.',
      qAr: 'هل هذا الموقع مختلف عن معرض المقاول الاعتيادي؟',
      aAr: 'هو معرض في الشكل، لكن البنية التي تحته مختلفة. المعرض الاعتيادي يعرض صورًا. أما هذا فيتعامل مع سجل المشروع كبنية بيانات — النوع والمنطقة ونوع العقد ومرحلة التسليم والتخصصات — فيصبح قابلًا للبحث والفلترة وتُبنى منه الصفحات تلقائيًا، ويجد المشتري أدلة أعمال مماثلة بدل أن يمرّر.',
    },
    {
      qEn: 'Can clients log in to follow our projects?',
      aEn: 'Yes. The client and consultant portal lets each client see the projects they are involved in — progress updates, issued drawings, approvals, and the documents belonging to those projects — with access limited to their own work. That removes a recurring load from your project engineers, who would otherwise send the same update to several recipients each week.',
      qAr: 'هل يمكن للعملاء الدخول لمتابعة مشاريعنا؟',
      aAr: 'نعم. تتيح بوابة العميل والاستشاري لكل عميل رؤية المشاريع التي يشارك فيها — تحديثات التقدم والمخططات الصادرة والاعتمادات والمستندات الخاصة بتلك المشاريع — مع قصر الوصول على مشاريعه وحدها. وهذا يرفع عن مهندسي مشاريعنا عبًا متكررًا كانوا يرسلون التحديث نفسه إلى عدة متلقين كل أسبوع.',
    },
    {
      qEn: 'What happens to a tender enquiry when it comes in?',
      aEn: 'It arrives as a structured request with the scope, the programme, the attached documents, and the commercial terms, and it is routed by project type to the person who handles that kind of work. You see every request that came in and what happened to it, instead of hunting through a shared inbox.',
      qAr: 'ماذا يحدث لاستفسار المنافسة عند وصوله؟',
      aAr: 'يصل كطلب منظّم يحمل النطاق والبرنامج الزمني والمستندات المرفقة والشروط التجارية، ويوجَّه بحسب نوع المشروع إلى المسؤول عن هذا النوع من العمل. وترى كل طلب ورد وما جرى له، بدل أن تبحث في صندوق وارد مشترك.',
    },
    {
      qEn: 'How does the assistant answer questions about our capability?',
      aEn: 'It is trained on your own project records, capability statements, and document set, so its answers come from your record rather than from general knowledge. When a question affects a specific bid or a commercial commitment, it passes the conversation to a person rather than answering on your behalf.',
      qAr: 'كيف يجيب المساعد عن أسئلة قدرتكم؟',
      aAr: 'يُدرَّب على سجلات مشاريعك وبيانات قدراتك ومجموعة وثائقك، فتأتي إجاباته من سجلك لا من معرفة عامة. وحين تؤثر الإجابة في عرض سعر أو التزام تجاري، يحوّل المحادثة إلى شخص بدل أن يجيب نيابة عنك.',
    },
    {
      qEn: 'How long does a build like this take?',
      aEn: 'It depends on how much of your project record is already organised and how many project types the site covers. A contractor with a clean project list and a focused scope moves faster than one rebuilding a decade of records from PDFs, because the site is generated from that record and the assistant can only be as accurate as the material behind it.',
      qAr: 'كم يستغرق بناء كهذا؟',
      aAr: 'يعتمد على مدى تنظيم سجل مشاريعك مسبقًا وعلى عدد أنواع المشاريع التي يغطيها الموقع. المقاول الذي لديه قائمة مشاريع منظّمة ونطاق محدد ينجز أسرع من آخر يعيد بناء سجل عقد من ملفات PDF، لأن الموقع يُولَّد من ذلك السجل، ولا يكون المساعد أدق من المادة التي تقف خلفه.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const ctaLabel = isArabic ? 'اتصل بنا للنقاش' : 'Call to Discuss'
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkDigital = isArabic ? 'المنصات الرقمية' : 'digital platforms'
  const linkWebsites = isArabic ? 'بناء مواقع الأعمال' : 'business website development'
  const linkAI = isArabic ? 'المساعدون الذكياء والأتمتة' : 'AI assistants and automation'
  const linkPortals = isArabic ? 'بناء بوابات العملاء' : 'client portal development'
  const linkPlatforms = isArabic ? 'بناء منصات الأعمال' : 'business platform development'
  const linkIndustrial = isArabic ? 'مواقع الذكاء الاصطناعي لموردي الصناعة' : 'AI websites for industrial suppliers'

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
            href={`/${locale}/ai-websites-for-industrial-suppliers-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkIndustrial}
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
