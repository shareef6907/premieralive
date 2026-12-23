import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-accounting-firms-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي لشركات المحاسبة | بريمييرا لايف'
      : 'AI Websites for Accounting Firms | Premiera Live',
    description: isArabic
      ? 'نبني مواقع ثنائية اللغة لشركات المحاسبة في السعودية — بوابة عملاء تتابع المستندات والإقرارات، ومساعد يجيب عن أسئلة المكتب دون توزيع.'
      : 'Bilingual AI websites for Saudi accounting and financial advisory firms — document requests, client portals, and deadline-aware enquiry flows.',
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
        ? 'مواقع الذكاء الاصطناعي لشركات المحاسبة | بريمييرا لايف'
        : 'AI Websites for Accounting Firms | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة لشركات المحاسبة والاستشارات المالية في السعودية — طلب المستندات وبوابة العملاء ومتابعة المواعيد النظامية.'
        : 'We build bilingual websites for Saudi accounting and financial advisory firms — document requests, client portals, and deadline tracking.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي لشركات المحاسبة | بريمييرا لايف'
        : 'AI Websites for Accounting Firms | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة لشركات المحاسبة في السعودية.'
        : 'Bilingual websites for accounting firms across Saudi Arabia.',
    },
  }
}

export default async function AIWebsitesAccountingPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع الذكاء الاصطناعي لشركات المحاسبة'
    : 'AI Websites for Accounting Firms in Saudi Arabia'

  const h1En = 'AI Websites for Accounting and Financial Advisory Firms in Saudi Arabia'
  const h1Ar = 'مواقع الذكاء الاصطناعي لشركات المحاسبة والاستشارات المالية في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for accounting firms and financial advisory practices working across Saudi Arabia. This is a different kind of buyer from the one a portfolio site is built for. A prospective client is not asking whether your firm looks credible — they are asking whether you can handle their books, whether you understand the filing regime their business sits inside, and whether the engagement will still be in good order at the next deadline. That means the site has to explain what you actually do, in terms a business owner can judge, and it has to let a client hand over documents without a chain of emails. We design and build those sites ourselves — the services structure, the document request flow, the client portal, and the deadline-aware assistant — with content that keeps the pages ranking in every city where Saudi businesses look for an accountant. Our base is in Al Khobar, and the engineering team works with clients across the Kingdom.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي لشركات المحاسبة ومكاتب الاستشارات المالية العاملة في أنحاء السعودية. هذا نوع مختلف من المشتري عن ذلك الذي يُبنى له موقع المعرض. فالمشتري المحتمل لا يسأل إن كان مكتبكم يبدو ذا مصداقية، بل يسأل إن كنتم قادرين على إدارة سجلاته المحاسبية، وإن كنتم تفهمون النظام الذي يقع فيه نشاطه التجاري، وإن كان الالتزام سيبقى في وضع سليم عند الموعد التالي. يعني ذلك أن الموقع يجب أن يشرح ما تفعلونه فعلًا، بعبارات يستطيع صاحب النشاط تقديرها، وأن يسمح للعميل بتسليم المستندات دون سلسلة مراسلات. نحن نصمم هذه المواقع ونبنيها بأنفسنا — هيكل الخدمات ومسار طلب المستندات وبوابة العملاء والمساعد الذي يراعي المواعيد النظامية — مع محتوى يُبقي هذه الصفحات في مراتب البحث في كل مدينة تبحث فيها الشركات السعودية عن محاسب. قاعدتنا في الخبر، ويعمل فريق الهندسة مع عملاء في أنحاء المملكة.'

  const whyHeadingEn = 'Why an accounting firm website has to do more than list services'
  const whyHeadingAr = 'لماذا يجب أن يفعل موقع شركة المحاسبة أكثر من قائمة الخدمات'

  const whyEn =
    'Most accounting firm websites in Saudi Arabia are a services list, a phone number, and a generic claim about accuracy and compliance. That format works while the firm is chosen by a referral from another business owner. It stops working the moment the prospect is comparing firms on capability rather than on trust alone, and it stops working entirely when a prospect is searching for a specific capability — corporate tax and zakat filings, VAT returns and adjustments, bookkeeping for a particular sector, audit support, payroll and end-of-service benefits, or restructuring and advisory work. Those searches are specific, they are typed in Arabic and English, and the firms that answer them with a page of their own outrank the firms that do not. The second thing a firm website has to do is accept work. Document collection is the first point of friction in an engagement, and in most practices it runs over email attachments and shared drives with no visibility of what is outstanding. A structured request flow changes that: the client sees a list of what the engagement needs, uploads against each item, and the firm sees the same list from its side, in both languages, without anyone asking which of four file names is the right one. The third is continuity. Accounting work is recurring and deadline-bound — monthly closings, quarterly returns, annual filings — and the client experience of a firm is often just the experience of being chased for information before a due date. A site with a client portal and an assistant that answers the recurring questions — what is outstanding, which documents do you still need, what is the status of my return — turns that chase into a status check, and the firm keeps a record of what it asked for and when. AI earns its place here in a specific way: it turns the firm\'s own procedures and document checklist into the thing the site runs on, so a new engagement starts from a structured intake rather than from a blank email, and it handles the bilingual repetition that makes a Saudi practice hard to scale — the same explanation given to an Arabic-speaking owner and an English-speaking finance director, on the same date, without the firm writing it twice.'
  const whyAr =
    'معظم مواقع شركات المحاسبة في السعودية قائمة بالخدمات ورقم هاتف وادعاء عام عن الدقة والامتثال. يعمل هذا الشكل ما دام اختيار المكتب يتم بتوصية من صاحب نشاط آخر. ويتوقف عن العمل لحظة وصول عميل محتمل يقارن المكاتب على القدرة لا على الثقة وحدها، ويتوقف كليًا حين يبحث عن قدرة بعينها — ملفات الضريبة والزكاة، وإقرارات ضريبة القيمة المضافة والتسويات، والمحاسبة لقطاع معين، ودعم التدقيق، ومسير الرواتب ومزايا نهاية الخدمة، أو أعمال إعادة الهيكلة والاستشارات. هذه عمليات بحث محددة، تُكتب بالعربية والإنجليزية، والمكاتب التي تجيب عنها بصفحة خاصة تتصدر المكاتب التي لا تجيب. والأمر الثاني الذي يجب أن يؤديه موقع المكتب هو استقبال العمل. جمع المستندات هو أول نقطة احتكاك في أي ارتباط، وفي معظم المكاتب يجري عبر مرفقات البريد والمجلدات المشتركة دون أي معرفة بما هو متبقٍ. مسار الطلب المنظّم يغيّر ذلك: يرى العميل قائمة بما يحتاجه الارتباط، ويرفع مقابل كل بند، ويرى المكتب القائمة نفسها من جهته، باللغتين، دون أن يسأل أحد أي ملف من أربعة هو الصحيح. والأمر الثالث هو الاستمرارية. العمل المحاسبي متكرر ومرتبط بمواعيد نظامية — الإقفال الشهري والإقرارات الربعية والإقرارات السنوية — وتكون تجربة العميل غالبًا مجرد تجربة المطاردة على المعلومات قبل موعد استحقاق. موقع فيه بوابة عميل ومساعد يجيب عن الأسئلة المتكررة — ما المتبقي، وأي المستندات ما زالت ناقصة، وأين حالة إقراري — يحوّل المطاردة إلى استفسار عن الحالة، ويحتفظ المكتب بسجل لما طلبه ومتى. يجد الذكاء الاصطناعي مكانه هنا بصيغة محددة: يحوّل إجراءات المكتب وقائمة مستنداته إلى الأساس الذي يعمل عليه الموقع، فيبدأ أي ارتباط جديد من استقبال منظّم لا من رسالة فارغة، ويتولى التكرار ثنائي اللغة الذي يصعّب على المكتب السعودي التوسع فيه — الشرح نفسه إلى صاحب نشاط يتحدث العربية وشرحه إلى مدير مالي يتحدث الإنجليزية، في اليوم نفسه، دون أن يكتبه المكتب مرتين.'

  const capabilitiesHeadingEn = 'What we build into the site for a Saudi accounting practice'
  const capabilitiesHeadingAr = 'ماذا نبنيه في الموقع لمكتب محاسبة سعودي'

  const capabilitiesEn = [
    {
      title: 'Service pages written around capabilities, not generic headings',
      body: 'Separate pages for each service your practice actually delivers — corporate tax and zakat, VAT, bookkeeping, audit support, payroll, and advisory — each written around the specific questions a client in that service asks. A page per capability is what lets your site be found for that capability in Arabic and English, instead of disappearing inside a single services list.',
    },
    {
      title: 'A structured document request flow',
      body: 'A per-engagement checklist of the documents the firm needs, with each item explained in plain language so the client knows what it is and what to upload. The client works through the list and sees what is still missing; the firm sees the same list with the uploads attached, in both languages, and knows exactly which item to chase.',
    },
    {
      title: 'A client portal for recurring work',
      body: 'A private area where each client sees their engagement, the documents they have submitted, the items still outstanding, and the status of the filings the firm is handling for them — instead of receiving the same status update by message every month.',
    },
    {
      title: 'An assistant trained on your own procedures',
      body: 'An assistant built on your engagement checklists, document requirements, and filing calendar. It answers the recurring questions — what you need from me, where is my submission, what is the status of my return — in Arabic and English, and hands the conversation to a person when the question touches an engagement decision.',
    },
    {
      title: 'Deadline-aware enquiry capture',
      body: 'An enquiry form that captures the service the client needs, their entity type, their filing period, and the deadline they are working against, so the firm knows what the request is about before anyone replies to it. Requests are routed by service line rather than sitting in one inbox.',
    },
    {
      title: 'Bilingual pages that read like a practitioner wrote them',
      body: 'Full Arabic and English coverage with correct hreflang between them, structured data on the same pattern as the rest of this site, and metadata written around the phrases Saudi businesses actually search — the service, the filing type, the city — rather than around the word "accountant" on its own.',
    },
  ]

  const capabilitiesAr = [
    {
      title: 'صفحات خدمات مكتوبة حول القدرات لا حول عناوين عامة',
      body: 'صفحة منفصلة لكل خدمة يقدمها مكتبك فعليًا — الضريبة والزكاة وضريبة القيمة المضافة والمحاسبة ودعم التدقيق ومسير الرواتب والاستشارات — كل واحدة مكتوبة حول الأسئلة التي يطرحها العميل في تلك الخدمة تحديدًا. صفحة لكل قدرة هي ما يتيح لموقعك أن يُكتشف عند البحث عن تلك القدرة بالعربية والإنجليزية، لا أن يختفي داخل قائمة خدمات واحدة.',
    },
    {
      title: 'مسار منظّم لطلب المستندات',
      body: 'قائمة لكل ارتباط بما يحتاجه المكتب من مستندات، مع شرح كل بند بلغة واضحة يعرف العميل ما هو وما الذي يرفعه. يعمل العميل على القائمة ويرى ما ينقصه، ويرى المكتب القائمة نفسها مع المرفقات، باللغتين، ويعرف أي بند يطلب بالضبط.',
    },
    {
      title: 'بوابة عميل للعمل المتكرر',
      body: 'مساحة خاصة يرى فيها كل عميل ارتباطه والمستندات التي قدّمها والعناصر المتبقية وحالة الإقرارات التي يتولاها المكتب نيابة عنه — بدل أن يتلقى حالة العمل نفسها برسالة كل شهر.',
    },
    {
      title: 'مساعد مُدرَّب على إجراءاتك أنت',
      body: 'مساعد مبني على قوائم التحقق ومتطلبات المستندات وتقويم الإقرارات في مكتبك. يجيب عن الأسئلة المتكررة — ما أحتاجه منك، وأين طلبي، وأين حالة إقراري — بالعربية والإنجليزية، ويحوّل المحادثة إلى شخص حين تمسّ الإجابة قرارًا في ارتباط.',
    },
    {
      title: 'التقاط الاستفسارات بمراعاة المواعيد النظامية',
      body: 'نموذج استفسار يجمع الخدمة التي يحتاجها العميل ونوع المنشأة والفترة النظامية والموعد الذي يعمل ضمنه، فيعرف المكتب ما يدور عليه الطلب قبل أن يرد عليه أحد. وتُوجَّه الطلبات بحسب خطوط الخدمة بدل أن تتراكم في صندوق وارد واحد.',
    },
    {
      title: 'صفحات ثنائية اللغة تُقرأ كأنها كُتبت من محاسب ممارس',
      body: 'تغطية كاملة بالعربية والإنجليزية مع hreflang صحيح بينهما، وبيانات منظّمة على النمط نفسه لبقية هذا الموقع، وبيانات وصف مكتوبة حول العبارات التي تبحث فيها الشركات السعودية فعلًا — الخدمة ونوع الإقرار والمدينة — لا حول كلمة "محاسب" وحدها.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for the practices whose credibility is not obvious from a services list. That includes the small and mid-sized accounting firms serving SMEs in Riyadh, Jeddah, Dammam, and Al Khobar; the tax and zakat practices that handle corporate filings and amendments for a client base with real filing obligations; the bookkeeping and outsourcing firms that support companies which cannot run a full finance function in-house; the audit firms providing assurance and support work alongside their client relationships; the payroll and human-resources service providers managing end-of-service benefits and labour documentation; and the advisory practices handling corporate structuring, restructuring, and due diligence. It also suits the firm that has spent years working from referrals and has never had to be considered in the open market, because the site is what turns a referral-based practice into one that a finance director searching at a filing deadline can evaluate without a personal introduction. The common thread is a body of work worth showing and a buyer who arrives with a specific obligation in mind. Whether the practice is two people or two branches, the site works if the firm\'s procedures and checklists exist in a form the AI layer can read.'
  const fitAr =
    'نبني هذه المواقع للمكاتب التي لا تُظهر مصداقيتها قائمة بالخدمات. ويشمل ذلك شركات المحاسبة الصغيرة والمتوسطة التي تخدم المنشآت الصغيرة والمتوسطة في الرياض وجدة والدمام والخبر؛ ومكاتب الضرائب والزكاة التي تتولى إقرارات الشركات والتعديلات لشريحة من العملاء لديهم التزامات إقرارية حقيقية؛ وشركات المحاسبة التعاقدية التي تدعم شركات لا تستطيع تشغيل وظيفة مالية كاملة داخليًا؛ ومكاتب التدقيق التي تقدم أعمال الضمان والدعم إلى جانب علاقاتها مع العملاء؛ ومزودو خدمات مسير الرواتب والموارد البشرية الذين يديرون مزايا نهاية الخدمة ووثائق العمالة؛ ومكاتب الاستشارات التي تتولى هيكلة الشركات وإعادة الهيكلة والعناية الواجبة. كما يناسب المكتب الذي عمل سنوات على أساس التوصيات ولم يكن بحاجة قط إلى أن يُنظر فيه في السوق المفتوحة، فالموقع هو ما يحوّل عملًا قائمًا على التوصية إلى عمل يستطيع مدير مالي يبحث عند موعد إقرار أن يقيّمه دون تعريف شخصي. والخيط المشترك هو سجل أعمال يستحق العرض ومشترٍ يصل بمشكلة محددة. سواء كان المكتب شخصين أو فرعين، فإن الموقع يعمل متى كانت إجراءات المكتب وقوائم التحقق فيه متاحة بصيغة تستطيع طبقة الذكاء الاصطناعي قراءتها.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Review of your procedures and client record',
      body: 'We start from the material you already hold — the engagement checklists, the document lists you send to clients, the service descriptions, the recurring questions you answer by hand — and work out what can be published and what has to be written from scratch.',
    },
    {
      step: 'Information architecture and intake design',
      body: 'We agree the service structure, the page set for each capability, what the document request flow asks for, what the portal exposes, and how enquiries are routed. Nothing is written before we are both clear on which question each page is meant to answer.',
    },
    {
      step: 'Design and front-end build',
      body: 'Bilingual design, service pages, the request flow, and the portal interface — built mobile-first, because most people who look up an accounting firm do it on a phone, usually close to a deadline.',
    },
    {
      step: 'AI training and data wiring',
      body: 'The assistant is trained on your checklists and your service descriptions, and the request flow and portal are generated from the same source. They are wired in together rather than added one after another.',
    },
    {
      step: 'Launch, then keep it current',
      body: 'We launch with the request flow and the portal in place, then review the first requests that come in and refine the assistant, the checklists, and the service structure based on what clients actually ask.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة إجراءاتك وسجل عملائك',
      body: 'نبدأ من المادة التي تملكها بالفعل — قوائم التحقق لكل ارتباط وقوائم المستندات التي ترسلها للعملاء ووصف الخدمات والأسئلة المتكررة التي تجيب عنها يدويًا — ونحدّد ما يمكن نشره وما يجب كتابته من الصفر.',
    },
    {
      step: 'هندسة المعلومات وتصميم الاستقبال',
      body: 'نتفق على هيكل الخدمات ومجموعة صفحات كل قدرة وما يطلبه مسار طلب المستندات وما تعرضه البوابة وكيف تُوجَّه الاستفسارات. ولا يُكتب أي سطر قبل أن نكون متفقين على السؤال الذي تجيب عنه كل صفحة.',
    },
    {
      step: 'التصميم وبناء الواجهة الأمامية',
      body: 'نظام تصميم ثنائي اللغة وصفحات الخدمات ومسار الطلب وواجهة البوابة — تُبنى أولًا للهاتف، لأن أغلب من يبحث عن شركة محاسبة يفعل ذلك على الجوال، وغالبًا قرب موعد استحقاق.',
    },
    {
      step: 'تدريب الذكاء الاصطناعي وربط البيانات',
      body: 'يُدرَّب المساعد على قوائم التحقق ووصف الخدمات، وتُولَّد صفحات الطلب والبوابة من المصدر نفسه. ويُربط ذلك معًا لا واحدًا بعد الآخر.',
    },
    {
      step: 'الإطلاق ثم الاستمرار في التحديث',
      body: 'نطلق الموقع مع مسار الطلب والبوابة جاهزين، ثم نراجع أول الطلبات الواردة ونحسّن المساعد وقوائم التحقق وهيكل الخدمات بناءً على ما يطلبه العملاء فعلًا.',
    },
  ]

  const stackHeadingEn = 'How it sits in your practice'
  const stackHeadingAr = 'كيف يتموضع في مكتبك'

  const stackEn =
    'The site is built so that it does not become a separate system your team has to maintain by hand. Service pages, request checklists, and the portal are generated from the source your practice already works from — the engagement checklist kept in a document, the shared drive of templates, the practice management tool, or the spreadsheet the senior accountant updates. That is what keeps the checklists from going stale, and it is what allows a new engagement to start with a complete intake on the day it opens rather than after a week of correspondence. The assistant layer is configured against that content rather than coded separately, so the same pattern holds whether the practice runs one site or several. You do not lose ownership of your content: your team gets a content system it can run and keep up to date, with the AI layer sitting on top as a service that is reviewed and adjusted alongside you.'
  const stackAr =
    'يُبنى الموقع بحيث لا يتحول إلى نظام منفصل يضطر فريقك إلى صيانته يدويًا. تُولَّد صفحات الخدمات وقوائم طلب المستندات والبوابة من المصدر الذي يعمل منه مكتبك بالفعل — قائمة التحقق المحفوظة في مستند، أو مجلد القوالب المشترك، أو أداة إدارة المكتب، أو الجدول الذي يحدّثه المحاسب الأول. وهذا ما يمنع القوائم من التقادم، ويسمح لأي ارتباط جديد بأن يبدأ باستقبال مكتمل يوم فتحه لا بعد أسبوع من المراسلات. وتُكوَّن طبقة المساعد على هذا المحتوى ولا تُكتب منفصلة عنه، فيبقى النمط نفسه سواء كان المكتب يدير موقعًا واحدًا أو مواقع. ولا تفقد ملكيتك لمحتواك: يحصل فريقك على نظام محتوى يستطيع تشغيله وتحديثه، مع طبقة ذكاء اصطناعي تعمل فوقه كخدمة نراجعها ونعدّلها معك.'

  const faqData = [
    {
      qEn: 'Is this the same as a normal accounting firm website with a services page?',
      aEn: 'No. A services page tells a visitor what the firm offers. This one is structured around what a client actually has to do — hand over documents, see what is outstanding, check the status of a filing, understand what a service covers before committing. The service pages carry the capability detail, and the intake flow, portal, and assistant carry the recurring work that follows.',
      qAr: 'هل هذا موقع كصفحة الخدمات الاعتيادية لشركة محاسبة؟',
      aAr: 'لا. صفحة الخدمات تخبر الزائر بما يقدمه المكتب. أما هذا فمبني حول ما على العميل فعلًا — تسليم المستندات ومعرفة المتبقي والاستفسار عن حالة إقرار وفهم ما يغطيته الخدمة قبل الالتزام. تحمل صفحات الخدمات تفصيل القدرات، ويتولى مسار الاستقبال والبوابة والمساعد العمل المتكرر الذي يتبع ذلك.',
    },
    {
      qEn: 'How does the site help a firm reduce the document chasing?',
      aEn: 'Each engagement gets a checklist of what the firm needs, written in plain language so the client knows what each item is. The client works through the list and sees what is still missing, and the firm sees the uploads against each item. The chase becomes a matter of pointing at an outstanding line rather than reconstructing the request from a thread of messages.',
      qAr: 'كيف يساعد الموقع المكتب في تقليل ملاحقة المستندات؟',
      aAr: 'يحصل كل ارتباط على قائمة بما يحتاجه المكتب، مكتوبة بلغة واضحة يعرف العميل ما هو كل بند. ويعمل العميل على القائمة ويرى ما ينقصه، ويرى المكتب المرفقات مقابل كل بند. فتصبح الملاحقة مسألة إشارة إلى بند متبقٍ بدل إعادة بناء الطلب من سلسلة رسائل.',
    },
    {
      qEn: 'Can clients see where their filing stands?',
      aEn: 'Yes. The client portal shows the documents a client has submitted, the items still outstanding, and the status of the filings the firm is handling for them. Clients who currently ask for a status update by message every month get a place to check it themselves.',
      qAr: 'هل يمكن للعملاء معرفة حالة إقرارهم؟',
      aAr: 'نعم. تعرض بوابة العميل المستندات التي قدّمها العميل والعناصر المتبقية وحالة الإقرارات التي يتولاها المكتب نيابة عنه. فيتحول العميل الذي يسأل عن الحالة برسالة كل شهر إلى من يراجعها بنفسه.',
    },
    {
      qEn: 'Will the assistant give financial advice?',
      aEn: 'No. The assistant is scoped to your own procedures — what documents are required, what is outstanding, where a submission stands, what your published service pages cover. Questions that touch an engagement decision or an interpretation of a filing are handed to a person rather than answered on the firm\'s behalf.',
      qAr: 'هل يعطي المساعد استشارة مالية؟',
      aAr: 'لا. يقتصر المساعد على إجراءاتك أنت — المستندات المطلوبة وما هو متبقٍ وأين يقف الطلب وما تغطيه صفحات خدماتك المنشورة. أما الأسئلة التي تمسّ قرارًا في ارتباط أو تفسيرًا لإقرار فتُحوَّل إلى شخص بدل أن يجيب نيابة عن المكتب.',
    },
    {
      qEn: 'How long does a build like this take?',
      aEn: 'It depends on how many service lines the site covers and how much of your engagement checklist is already written down. A practice with clear checklists and a defined set of services moves faster than one starting from scattered templates, because the request flow and the assistant are generated from that material and the assistant can only be as accurate as the procedures behind it.',
      qAr: 'كم يستغرق بناء كهذا؟',
      aAr: 'يعتمد على عدد خطوط الخدمات التي يغطيها الموقع وعلى مدى كتابة قوائم التحقق لكل ارتباط مسبقًا. المكتب الذي لديه قوائم واضحة ومجموعة خدمات محددة ينجز أسرع من آخر يبدأ من قوالب متفرقة، لأن مسار الطلب والمساعد يُولَّدان من تلك المادة، ولا يكون المساعد أدق من الإجراءات التي تقف خلفه.',
    },
    {
      qEn: 'Who owns the site, the documents, and the client records after handover?',
      aEn: 'You do. The site, its code, the content structure, and the data your clients upload are yours from the first invoice, and they are handed over in a form your team can keep running. The assistant layer is configured on top of your own procedures and content, so the same content source keeps producing the same pages and checklists after we step away. We do not hold your client documents on a separate system that only we can reach, and we do not keep the practice dependent on us to publish a service page or update a checklist. What we hand over is a site your team can edit, a set of procedures to keep the content current, and a portal your clients can keep using on their own.',
      qAr: 'من يملك الموقع والمستندات وسجلات العملاء بعد التسليم؟',
      aAr: 'أنتم. الموقع وشيفرته وبنية المحتوى والبيانات التي يرفعها عملاؤكم ملككم منذ فاتورة العمل الأولى، وتُسلَّم بصيغة يستطيع فريقكم تشغيلها. وتُبنى طبقة المساعد فوق إجراءاتكم ومحتواكم، فيبقى المصدر نفسه يُنتج الصفحات وقوائم التحقق بعد ابتعادنا. ولا نحتفظ بمستندات عملائكم في نظام منفصل لا يصل إليه سواك، ولا نترك المكتب معتمدًا علينا لنشر صفحة خدمة أو تحديث قائمة تحقق. وما نسلّمه هو موقع يستطيع فريقكم تعديله، ومجموعة إجراءات لإبقاء المحتوى محدَّثًا، وبوابة يستطيع عملاؤكم استخدامها وحدهم.',
    },
    {
      qEn: 'Will the Arabic version work properly, including right-to-left layout?',
      aEn: 'Yes. Both languages are built as one system rather than an Arabic page added to an English site. Every page, service description, checklist, portal screen, and assistant answer is written natively in Arabic and English, and the layout is right-to-left by default in the Arabic version rather than an English layout mirrored. Numbers, dates, and currencies stay readable, form fields and file uploads work in both directions, and the same content source drives both versions so a service page you update in Arabic appears in English without being rewritten twice.',
      qAr: 'هل تعمل النسخة العربية بشكل صحيح، بما في ذلك اتجاه الكتابة من اليمين إلى اليسار؟',
      aAr: 'نعم. تُبنى اللغتان كنظام واحد لا كصفحة عربية مضافة إلى موقع إنجليزي. فكل صفحة ووصف خدمة وقائمة تحقق وشاشة بوابة وإجابة مساعد تُكتب أصالةً بالعربية والإنجليزية، ويكون الاتجاه من اليمين إلى اليسار افتراضيًا في النسخة العربية لا تخطيطًا إنجليزيًا معكوسًا. وتبقى الأرقام والتواريخ والعملات مقروءة، وتعمل حقول النماذج ورفع الملفات في الاتجاهين، ويقود مصدر المحتوى نفسه النسختين، فيظهر تحديث صفحة الخدمة في العربية في الإنجليزية دون إعادة كتابتها مرتين.',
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
  const linkLaw = isArabic ? 'مواقع الذكاء الاصطناعي لمكاتب المحاماة' : 'AI websites for law firms'
  const linkGov = isArabic ? 'مواقع الذكاء الاصطناعي لموردي الجهات الحكومية' : 'AI websites for government suppliers'
  const linkLanding = isArabic ? 'تصميم صفحات الوصول' : 'landing page design'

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
            href={`/${locale}/ai-websites-for-law-firms-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkLaw}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/ai-websites-for-government-suppliers-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkGov}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/landing-page-design-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkLanding}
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
