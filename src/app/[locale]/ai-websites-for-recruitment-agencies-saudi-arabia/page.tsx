import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-recruitment-agencies-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي لشركات التوظيف | بريمييرا لايف'
      : 'AI Websites for Recruitment Agencies | Premiera Live',
    description: isArabic
      ? 'مواقع ثنائية اللغة لشركات التوظيف في السعودية — سيرة ذاتية عربية، تصفية المرشحين، وجدولة المقابلات آليًا.'
      : 'Bilingual AI websites for Saudi recruiters — Arabic CV parsing, candidate screening, and interview scheduling.',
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
        ? 'مواقع الذكاء الاصطناعي لشركات التوظيف | بريمييرا لايف'
        : 'AI Websites for Recruitment Agencies | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة لشركات التوظيف والوكالات في السعودية — استقبال المرشحين وترشيحهم وحجز المقابلات.'
        : 'We build bilingual websites for Saudi recruiters and staffing agencies — candidate intake, screening, and booking.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي لشركات التوظيف | بريمييرا لايف'
        : 'AI Websites for Recruitment Agencies | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة لشركات التوظيف في السعودية.'
        : 'Bilingual AI websites for recruitment agencies across Saudi Arabia.',
    },
  }
}

export default async function AIWebsitesRecruitmentPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع الذكاء الاصطناعي لشركات التوظيف'
    : 'AI Websites for Recruitment Agencies in Saudi Arabia'

  const h1En = 'AI Websites for Recruitment and Staffing Agencies in Saudi Arabia'
  const h1Ar = 'مواقع الذكاء الاصطناعي لشركات التوظيف ووكالات الاستقدام في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for recruitment consultancies, staffing agencies, and HR outsourcing firms working across Saudi Arabia. Recruitment is a peculiar kind of business, because the site has to work for two completely different audiences at the same time. The hiring manager has a vacancy to fill, a shortlist to compare, and a meeting to book, and they will not read more than a screenful before they close the tab. The candidate has a CV to send, a role that sounds right, and a firm whose reputation they are trying to judge from a phone screen. A website written for only one of them fails the other. Generic recruitment sites publish a list of vacancies and a phone number, and then leave every remaining interaction to email and a spreadsheet — which is exactly where the work slows down. What we build is different: a site that reads an Arabic or English CV as it arrives and extracts the fields a recruiter actually filters on, a vacancy page that answers the questions candidates ask before they apply, a shortlisting tool that compares applicants against the role\'s own criteria rather than a generic score, and a booking flow that fills the interview diary without anyone copying times between systems. Our base is in Al Khobar, and we build for recruiters and staffing agencies across the Kingdom.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي لشركات الاستشارات التوظيفية ووكالات التوظيف وشركات إدارة الموارد البشرية العاملة في أنحاء السعودية. والتوظيف نشاط له بنية خاصة، لأن الموقع يجب أن يعمل لجمهورين مختلفين تمامًا في الوقت نفسه. صاحب الوظيفة لديه شاغر ليملؤه، وقائمة مرشحين يقارن بينها، واجتماع ليحجزه، ولن يقرأ أكثر من شاشة واحدة قبل أن يغلق الصفحة. أما المرشح لديه سيرة ذاتية يرسلها، ووظيفة تبدو مناسبة، وشركة يحاول الحكم على مصداقيتها من شاشة هاتف. والموقع المكتوب لأحدهما فقط يُفشل الآخر. فمواقع التوظيف العامة تنشر قائمة بالوظائف ورقم هاتف، ثم تترك كل تفاعل آخر للإيميل ولورقة عمل — وهو تحديدًا حيث يتباطأ العمل. وما نبنيه مختلف: موقع يقرأ السيرة الذاتية بالعربية أو الإنجليزية فور وصولها ويستخرج الحقول التي يعتمد عليها المُرشِّح فعليًا، وصفحة وظيفة تجيب عن الأسئلة التي يطرحها المرشحون قبل التقديم، وأداة ترشيح تقارن المتقدمين بمعايير الوظيفة نفسها لا بدرجة عامة، ومسار حجز يملأ تقويم المقابلات دون أن ينسخ أحد الأوقات بين نظامين. قاعدتنا في الخبر، ونبني لشركات التوظيف ووكالات الاستقدام في أنحاء المملكة.'

  const whyHeadingEn = 'Why a recruitment website has to serve two audiences at once'
  const whyHeadingAr = 'لماذا يجب أن يخدم موقع التوظيف جمهورين في الوقت نفسه'

  const whyEn =
    'Most recruitment websites in the region are built as a digital version of a job board, and they inherit the job board\'s central problem: the page is optimised for whoever publishes the vacancy, not for whoever reads it. The result is a site that fills up with listings nobody reads closely and a contact form that nobody fills in carefully. The hiring manager who visits such a site is usually working from a referral or a job board and is checking one thing — whether the firm can fill the role — and the fastest way to answer that is to see who the firm has placed and how fast. The candidate who visits the same site is asking a completely different set of questions: what does a day in this role look like, is the salary range real or a placeholder, is the office in the city I live in, what happens after I submit, and who will call me. A site that answers the first audience and ignores the second loses half its pipeline to a competitor whose site merely asks the second audience\'s questions well. The second structural problem is the handoff. In a typical agency, a vacancy arrives by email, the recruiter copies it into a tracker, the candidates come in through a form that lands in a shared inbox, the CVs are read one at a time, and the interview times are agreed over messages that nobody can search later. Each step adds delay and loses information, and the delay is the reason a candidate accepts an offer elsewhere while an agency believes the process is still live. A site that carries the work forward — from published role to received CV to shortlist to booked interview — removes the handoffs rather than documenting them. The third is language, which is not a translation problem but a comprehension problem. A CV written in Arabic is not an English CV with different words: the section headings differ, the date formats differ, the way a national identifier is written differs, and a document that reads correctly in one language will often extract into empty fields in the other. Recruiters who work bilingual spend real time correcting what the software mangled. The fourth is the candidate\'s privacy, which is a commercial requirement rather than a legal one. A candidate who is unsure how their details will be used will not attach a CV, and the applicant pool you attract shrinks to the people who have no alternative.'
  const whyAr =
    'معظم مواقع التوظيف في المنطقة مبنية كنسخة رقمية من لوحة وظائف، فترث المشكلة المركزية لتلك اللوحة: الصفحة مُحسَّنة لمن ينشر الوظيفة لا لمن يقرأها. والنتيجة موقع يمتلئ بإعلانات لا يقرأها أحد بعناية ونموذج تواصل لا يملؤه أحد بعناية. صاحب الوظيفة الذي يزور هذا الموقع يعمل غالبًا من ترشيح أو من لوحة وظائف، ويتحقق من أمر واحد: هل تستطيع هذه الشركة إشغال الوظيفة؟ وأسرع طريقة للإجابة عن ذلك هي أن يرى سجل من شغلهم السابق وسرعتهم في الإنجاز على الصفحة. أما المرشح الذي يزور الموقع نفسه فيطرح مجموعة مختلفة تمامًا من الأسئلة: كيف يبدو يوم في هذه الوظيفة، وهل نطاق الراتب حقيقي أم مجرد رقم مبدئي، وهل موقع العمل في مدينتي، وماذا يحدث بعد أن أقدم، ومن سيتصل بي. والموقع الذي يجيب عن الجمهور الأول ويتجاهل الثاني يفقد نصف خط الإمداد إلى منافس يطرح أسئلة الجمهور الثاني أكثر مما تفعل أنت. والمشكلة البنيوية الثانية هي التسليم. في الوكالة النموذجية، تصل الوظيفة بالبريد، فينسخها المُرشِّح إلى متتبع، ويصل المرشحون عبر نموذج ينتهي في صندوق وارد مشترك، وتُقرأ السيرة الذاتية واحدة تلو الأخرى، وتُتفق مواعيد المقابلات عبر رسائل لا يستطيع أحد البحث فيها لاحقًا. كل خطوة تضيف تأخيرًا وتفقد معلومة، والتأخير هو سبب قبول المرشح عرضًا آخر بينما الوكالة تعتقد أن العملية ما زالت جارية. والموقع الذي يحمل العمل إلى الأمام — من الوظيفة المنشورة إلى السيرة المستلمة إلى القائمة المختصرة إلى الموعد المحجوز — يلغي التسليمات بدل توثيقها. أما الثالثة فهي اللغة، وليست مسألة ترجمة بل مسألة فهم. فالسيرة الذاتية المكتوبة بالعربية ليست سيرة إنجليزية بكلمات مختلفة: عناوين الأقسام تختلف، وصيغ التواريخ تختلف، وطريقة كتابة رقم الهوية تختلف، والمستند الذي يُقرأ قراءة صحيحة بإحدى اللغتين يفرغ حقوله عند الاستخراج بالأخرى. والمُرشِّحون الذين يعملون بلغتين يقضون وقتًا حقيقيًا في تصحيح ما أفسدته الأدوات. والرابعة هي خصوصية المرشح، وهي متطلب تجاري لا متطلب نظامي. فالمرشح الذي لا يعرف كيف ستُستخدم بياناته لا يرفع سيرته الذاتية، فتقل مجموعة المتقدمين إلى من لا يملكون خيارًا آخر.'
  const capabilitiesHeadingEn = 'What we build into the site'
  const capabilitiesHeadingAr = 'ماذا نُدمج في الموقع'

  const capabilitiesEn = [
    {
      title: 'A career site that reads in both languages properly',
      body: 'Vacancy pages written for how Saudi candidates actually read them, in Arabic and English, with the role details structured so that a person can scan a list of openings and a machine can read the same content for a feed. Each posting carries its own searchable fields — location, category, contract type, language requirement, and the range the business has approved for that role.',
    },
    {
      title: 'CV intake that extracts fields instead of storing a file',
      body: 'A candidate form that accepts an uploaded CV in either language and extracts the fields your recruiters filter on: years of experience, current role, sector history, languages, highest qualification, and the national identifier format your business uses. The CV is still stored, but it is stored as structured data the team can search, not as a folder of attachments someone has to open one by one.',
    },
    {
      title: 'Shortlisting against the role, not against a generic score',
      body: 'A shortlist view where the criteria are the ones you set for that specific vacancy — the ones you would use in the interview — and the assistant explains each match in plain language so a consultant can check the reasoning rather than accept a number. Anything that touches a hiring decision is presented to a person for the final call.',
    },
    {
      title: 'Interview scheduling that does not need a back-and-forth',
      body: 'A booking flow where the candidate picks from the interviewer\'s real availability, the calendar blocks the slot, the candidate receives the details in their own language, and the recruiter sees every confirmed interview on one screen. Reminders go out automatically, and a reschedule is one click instead of a thread of messages.',
    },
    {
      title: 'A candidate pipeline you can actually see',
      body: 'A private area where the team sees every role, every applicant, and the stage each one has reached, with a clean handoff when a vacancy is reassigned. It connects to the tracking tools you already run rather than asking the team to keep a second copy of the truth.',
    },
    {
      title: 'An assistant grounded in your own roles and terms',
      body: 'An assistant trained on your live vacancies, your screening criteria, your interview stages, and your own wording. It answers the questions candidates ask before they apply, tells a recruiter which document is missing from an application, and hands over to a person the moment the question becomes a judgement about a person.',
    },
  ]

  const capabilitiesAr = [
    {
      title: 'موقع توظيف يقرأ باللغتين كما ينبغي',
      body: 'صفحات وظائف مكتوبة بالطريقة التي يقرأ بها المرشحون في السعودية فعلًا، بالعربية والإنجليزية، مع بيانات كل وظيفة منظّمة بحيث يستطيع الإنسان أن يمرّر على قائمة الوظائف في لمحة، وتستطيع الآلة قراءة المحتوى نفسه لتغذّي منفذًا. ويحمل كل إعلان حقول البحث الخاصة به: الموقع، والمجال، ونوع التعاقد، ولغة العمل المطلوبة، والنطاق المعتمد للوظيفة.',
    },
    {
      title: 'استقبال سيرة ذاتية يستخرج الحقول بدل أن يخزّن ملفًا',
      body: 'نموذج مرشح يقبل سيرة ذاتية مرفوعة بإحدى اللغتين ويستخرج الحقول التي يعتمد عليها فريقك في الترشيح: سنوات الخبرة، والمسمى الحالي، وسجل القطاعات، واللغات، وأعلى مؤهل، وصيغة رقم الهوية المستخدمة عندك. وتبقى السيرة الذاتية محفوظة، لكنها تُحفظ كبيانات منظّمة يستطيع الفريق البحث فيها، لا كملف مرفقات يفتحه واحدًا واحدًا.',
    },
    {
      title: 'ترشيح على أساس الوظيفة لا على أساس درجة عامة',
      body: 'واجهة قائمة مختصرة تكون فيها المعايير هي المعايير التي حدّدتها لهذه الوظيفة تحديدًا — وهي المعايير نفسها التي ستستخدمها في المقابلة — مع أن يشرح المساعد سبب كل تطابق بلغة مفهومة ليتمكّن المستشار من مراجعة التعليل بدل قبول رقم جاهز. وأي مسألة تمسّ قرار التوظيف تُعرض على شخص ليتخذ القرار النهائي.',
    },
    {
      title: 'جدولة مقابلات لا تحتاج إلى مراسلات متبادلة',
      body: 'مسار حجز يختار فيه المرشح من أوقات المُحاوِر الفعلية المتاحة، ويحجز التقويم الموعد، ويصل المرشح بالتفاصيل بلغته، ويرى المُرشِّح كل مقابلة مؤكدة على شاشة واحدة. وتُرسل التذكيرات تلقائيًا، ويصبح إعادة الجدولة نقرة واحدة بدل سلسلة رسائل.',
    },
    {
      title: 'خط مرشحين يمكنك رؤيته فعلًا',
      body: 'مساحة خاصة يرى فيها الفريق كل وظيفة وكل متقدم والمرحلة التي بلغها، مع تسليم مرتب عند انتقال شاغر إلى فريق آخر. وهي ترتبط بأدوات التتبع التي تستخدمها بالفعل بدل أن تُطلب من الفريق الاحتفاظ بنسخة ثانية من الحقيقة.',
    },
    {
      title: 'مساعد مبني على وظائفك وشروطك',
      body: 'مساعد مُدرَّب على وظائفك المنشورة، ومعايير الفرز عندك، ومراحل المقابلة التي تسير عليها، وصياغتك أنت. يجيب عن الأسئلة التي يطرحها المرشحون قبل التقديم، ويخبر المُرشِّح بالمستند الناقص في طلب معيّن، ويحوّل الأمر إلى شخص فور أن تتحول المسألة إلى حكم على شخص.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for the firms that already place people well and whose website does not help them do it. That includes the boutique consultancies filling a handful of senior and specialist roles a month, where every placement is long and the firm competes on insight rather than speed; the volume staffing agencies handling industrial, warehouse, hospitality, and driver roles where the whole business depends on processing large numbers of applications quickly and accurately; the recruitment process outsourcing providers running processes on behalf of an employer, who need the careers section of their client to hand them a clean, structured pipeline rather than a form; the HR and talent consultancies selling assessment, psychometric testing, or workforce planning alongside placement; and the corporate recruitment teams who have decided they need a careers presence of their own rather than pointing candidates at a job board. It also suits a firm launching a new vertical, such as hospitality, healthcare, or engineering, because the vacancy structure, the screening criteria, and the assistant can all be configured from the criteria the business already uses. The common thread is a flow of candidates the firm wants to move quickly and a set of judgements it insists on making itself. Whether the team is two consultants or a twenty-person delivery floor, the site works if the hiring criteria exist in a form the AI layer can read.'
  const fitAr =
        'نبني هذه المواقع للشركات التي تُوظّف الناس جيدًا بالفعل لكن موقعها لا يساعدها على ذلك. ويشمل ذلك الاستشارات التوظيفية المتخصصة التي تملأ عددًا قليلًا من الوظائف التنفيذية والمتخصصة في الشهر، حيث كل توظيف طويل والشركة تتنافس على الفهم لا على السرعة؛ ووكالات التوظيف كثيفة الحجم التي تتعامل مع الوظائف الصناعية والمستودعية وفندقية وسائقي المركبات، حيث تقوم الأعمال كلها على معالجة أعداد كبيرة من الطلبات بسرعة ودقة؛ ومزودو الخدمات الخارجية للتوظيف الذين يديرون عمليات نيابة عن جهة توظيف، ويحتاجون قسم التوظيف لدى عميلهم أن يسلّمهم خط متقدم منظمًا لا نموذجًا؛ واستشاريون الموارد البشرية والمواهب الذين يبيعون التقييم واختبارات القدرات وتخطيط القوى العاملة إلى جانب التوظيف؛ وفرق التوظيف في الشركات التي قررت أنها تحتاج حضورًا لوظيفيًا خاصًا بها بدل أن تحوّل المرشحين إلى لوحة وظائف. كما يناسب الشركة التي تطلق قطاعًا جديدًا مثل الضيافة أو الرعاية الصحية أو الهندسة، إذ يمكن إعداد هيكل الوظائف ومعايير الفرز والمساعد كلها من المعايير التي تستخدمها الشركة أصلًا. والخيط المشترك هو تدفق مرشحين تريد الشركة تحرّكه بسرعة، ومجموعة أحكام تصرّ على اتخاذها بنفسها. سواء كان الفريق مستشارين اثنين أو فريقًا تنفيذيًا من عشرين شخصًا، فإن الموقع يعمل متى كانت معايير التوظيف متاحة بصيغة تستطيع طبقة الذكاء الاصطناعي قراءتها.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Review of your roles, criteria, and pipeline',
      body: 'We start from what you already run on — the vacancy list, the screening criteria your consultants use, the interview stages, the questions candidates ask before they apply, and the tools the tracking lives in — and work out what the site can publish as it is and what has to be written from scratch.',
    },
    {
      step: 'Vacancy structure, intake, and shortlist design',
      body: 'We agree how a role is described, which fields the intake form captures, what the shortlist shows, which criteria drive the comparison, how the interview calendar behaves, and what a recruiter sees on their screen. Nothing is written before we are both clear on which question each screen is meant to answer.',
    },
    {
      step: 'Design and front-end build',
      body: 'Bilingual design, the careers section, the vacancy pages, the candidate intake, the shortlist, and the booking flow — built mobile-first, because most Saudi candidates apply from a phone and a hiring manager checks shortlists between meetings.',
    },
    {
      step: 'AI training and data wiring',
      body: 'The assistant is trained on your live vacancies and your screening criteria, and the intake form, shortlist, and booking flow are generated from the same source. They are wired in together rather than added one after another.',
    },
    {
      step: 'Launch, then keep it current',
      body: 'We launch with the intake and booking flows in place, then review the first applications and the first shortlists that come in and refine the assistant, the fields, and the vacancy structure based on what the consultants and the candidates actually need.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة وظائفك ومعاييرك وخط المرشحين',
      body: 'نبدأ مما تشغّله بالفعل — قائمة الوظائف، ومعايير الفرز التي يستخدمها مستشاروك، ومراحل المقابلة، والأسئلة التي يطرحها المرشحون قبل التقديم، والأدوات التي تعيش فيها بيانات التتبع — ونحدّد ما يمكن نشره كما هو وما يجب كتابته من الصفر.',
    },
    {
      step: 'هيكلة الوظائف وتصميم الاستقبال والقائمة المختصرة',
      body: 'نتفق على كيفية وصف الوظيفة، والحقول التي يلتقطها نموذج الاستقبال، وما تعرضه القائمة المختصرة، والمعايير التي تقود المقارنة، وكيف يتصرف تقويم المقابلات، وما يراه المُرشِّح على شاشته. ولا يُكتب أي سطر قبل أن نكون متفقين على السؤال الذي تجيب عنه كل شاشة.',
    },
    {
      step: 'التصميم وبناء الواجهة الأمامية',
      body: 'نظام تصميم ثنائي اللغة وقسم التوظيف وصفحات الوظائف واستقبال المرشحين والقائمة المختصرة ومسار الحجز — تُبنى أولًا للهاتف، لأن أغلب المرشحين في السعودية يتقدمون من الجوال، وصاحب الوظيفة يراجع القوائم بين الاجتماعات.',
    },
    {
      step: 'تدريب الذكاء الاصطناعي وربط البيانات',
      body: 'يُدرَّب المساعد على وظائفك المنشورة ومعايير الفرز عندك، وتُولَّد نماذج الاستقبال والقوائم المختصرة ومسار الحجز من المصدر نفسه. ويُربط ذلك معًا لا واحدًا بعد الآخر.',
    },
    {
      step: 'الإطلاق ثم الاستمرار في التحديث',
      body: 'نطلق الموقع مع مسارات الاستقبال والحجز جاهزة، ثم نراجع أول الطلبات وأول القوائم المختصرة الواردة ونحسّن المساعد والحقول وهيكل الوظائف بناءً على ما يحتاجه المستشارون والمرشحون فعلًا.',
    },
  ]

  const stackHeadingEn = 'How it sits in your operation'
  const stackHeadingAr = 'كيف يتموضع في عملياتك'

  const stackEn =
    'The site is built so that it does not become a second record of the truth that your team has to keep in step by hand. Vacancy details, screening criteria, interview stages, and intake fields are generated from the source your business already runs on — the requisition form, the criteria sheet your consultants work from, the tracker your team keeps updated, or the document your own operations lead rewrites when the hiring policy changes. That is what keeps the published role aligned with the role you are actually trying to fill, and it is what allows a policy change to reach the site without a separate editorial project. The assistant layer is configured against that content rather than coded separately, so the same pattern holds whether you run one careers site or several. You do not lose ownership of your content: your team gets a content system it can run and keep current, with the AI layer sitting on top as a service that is reviewed and adjusted alongside you.'
  const stackAr =
    'يُبنى الموقع بحيث لا يتحول إلى سجل ثانٍ للحقيقة يضطر فريقك إلى مزامنته يدويًا. تُولَّد تفاصيل الوظائف ومعايير الفرز ومراحل المقابلة وحقول الاستقبال من المصدر الذي يعمل منه نشاطك بالفعل — نموذج طلب الوظيفة، وورقة المعايير التي يعمل بها مستشاروك، والمتتبع الذي يحدّثه فريقك، أو المستند الذي يعيد كتابةة مسؤول العمليات عند تغير سياسة التوظيف. وهذا ما يُبقي الوظيفة المنشورة متوافقة مع الوظيفة التي تحاول إشغالها فعلًا، ويسمح بتغير السياسة أن يصل إلى الموقع دون مشروع تحريري منفصل. وتُكوَّن طبقة المساعد على هذا المحتوى ولا تُكتب منفصلة عنه، فيبقى النمط نفسه سواء كان تدير موقع توظيف واحدًا أو أكثر. ولا تفقد ملكيتك لمحتواك: يحصل فريقك على نظام محتوى يستطيع تشغيله وتحديثه، مع طبقة ذكاء اصطناعي تعمل فوقه كخدمة نراجعها ونعدّلها معك.'

  const faqData = [
    {
      qEn: 'Will the AI decide which candidate gets the job?',
      aEn: 'No. The assistant compares applications against the criteria you set for that role and explains each match in plain language. Every shortlist and every hiring decision is made by a person. The site removes the reading and the copying, not the judgement.',
      qAr: 'هل يقرر الذكاء الاصطناعي أي مرشح يحصل على الوظيفة؟',
      aAr: 'لا. يقارن المساعد الطلبات بالمعايير التي حدّدتها لهذه الوظيفة ويشرح كل تطابق بلغة مفهومة. وكل قائمة مختصرة وكل قرار توظيف يتخذه إنسان. الموقع يلغي القراءة والنسخ، لا الحكم.',
    },
    {
      qEn: 'How does the site handle Arabic CVs?',
      aEn: 'An Arabic CV is structured differently from an English one: the section headings, the date formats, and the way an identifier is written all differ, so a document that extracts cleanly in one language can arrive with empty fields in the other. The intake flow is configured for both languages separately, and the extracted fields are shown to the recruiter for confirmation before the application enters the pipeline.',
      qAr: 'كيف يتعامل الموقع مع السير الذاتية العربية؟',
      aAr: 'السيرة الذاتية العربية مبنية بشكل مختلف عن الإنجليزية: عناوين الأقسام وصيغ التواريخ وطريقة كتابة الهوية تختلف كلها، فقد يصل مستند يُستخرج نظيفًا بإحدى اللغات وقد تصل حقوله فارغة بالأخرى. ويُعدّ مسار الاستقبال للغتين كلتيهما على حدة، وتُعرض الحقول المستخرجة على المُرشِّح للتأكيد قبل دخول الطلب إلى خط المرشحين.',
    },
    {
      qEn: 'Can candidates apply without creating an account?',
      aEn: 'Yes. The application form is a short public flow, so a candidate can apply in one sitting without registering, and receives confirmation in their own language. If your process requires a candidate account for later stages, that area can be added on top without changing how the application is submitted.',
      qAr: 'هل يستطيع المرشح التقديم دون إنشاء حساب؟',
      aAr: 'نعم. نموذج التقديم مسار عام قصير، فيستطيع المرشح التقديم في جلسة واحدة دون تسجيل، ويصله تأكيد بلغته. وإذا كان عمليتك تتطلب حسابًا للمرشح في المراحل اللاحقة، فيمكن إضافة تلك المساحة فوقه دون تغيير طريقة تقديم الطلب.',
    },
    {
      qEn: 'Does this replace the tracking tool we already use?',
      aEn: 'No. It is built to sit in front of the tools you already run. The careers section, the intake, the shortlist, and the booking flow are what your candidates and consultants touch, and the pipeline data is passed through to your existing system rather than duplicated into a second tracker your team has to maintain.',
      qAr: 'هل يحلّ هذا محل أداة التتبع التي نستخدمها بالفعل؟',
      aAr: 'لا. بُني ليقف أمام الأدوات التي تشغّلها بالفعل. قسم التوظيف والاستقبال والقائمة المختصرة ومسار الحجز هي ما يلمسه المرشحون والمستشارون، وتُمرَّر بيانات خط المرشحين إلى نظامك القائم بدل تكرارها في متتبع ثانٍ تضطر فريقك إلى صيانته.',
    },
    {
      qEn: 'How long does a build like this take?',
      aEn: 'It depends on how much of your hiring process is already written down and how many vacancy types you run. A firm with defined roles, written screening criteria, and a clear interview stage moves faster than one starting from scattered notes, because the shortlist, the intake fields, and the assistant are all generated from that material and the assistant can only be as accurate as the criteria behind it.',
      qAr: 'كم يستغرق بناء كهذا؟',
      aAr: 'يعتمد على مدى كتابة عملية التوظيف عندك مسبقًا وعلى عدد أنواع الوظائف التي تديرها. الشركة التي لديها أدوار محددة ومعايير فرز مكتوبة ومرحلة مقابلة واضحة تنجز أسرع من أخرى تبدأ من ملاحظات متفرقة، لأن القائمة المختصرة وحقول الاستقبال والمساعد تُولَّد كلها من تلك المادة، ولا يكون المساعد أدق من المعايير التي تقف خلفه.',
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
  const linkInsurance = isArabic ? 'مواقع الذكاء الاصطناعي لشركات التأمين' : 'AI websites for insurance companies'
  const linkLaw = isArabic ? 'مواقع الذكاء الاصطناعي لمكاتب المحاماة' : 'AI websites for law firms'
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
            href={`/${locale}/ai-websites-for-insurance-companies-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkInsurance}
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
