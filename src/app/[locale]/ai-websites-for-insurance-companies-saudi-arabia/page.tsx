import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-insurance-companies-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي لشركات التأمين | بريمييرا لايف'
      : 'AI Websites for Insurance Companies | Premiera Live',
    description: isArabic
      ? 'مواقع ثنائية اللغة لشركات التأمين والوسطاء في السعودية — تسعير وطلب مطالبة وأرشيف وثائق وتحويل استفسارات بذكاء اصطناعي.'
      : 'Bilingual AI websites for Saudi insurers and brokers — quote requests, claims intake, document vault, and enquiry routing.',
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
        ? 'مواقع الذكاء الاصطناعي لشركات التأمين | بريمييرا لايف'
        : 'AI Websites for Insurance Companies | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة لشركات التأمين والوسطاء في السعودية — طلب تسعير ومطالبة وأرشيف وثائق.'
        : 'We build bilingual websites for Saudi insurers and brokers — quote requests, claims intake, and a document vault.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي لشركات التأمين | بريمييرا لايف'
        : 'AI Websites for Insurance Companies | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة لشركات التأمين في السعودية.'
        : 'Bilingual AI websites for insurance companies across Saudi Arabia.',
    },
  }
}

export default async function AIWebsitesInsurancePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع الذكاء الاصطناعي لشركات التأمين'
    : 'AI Websites for Insurance Companies in Saudi Arabia'

  const h1En = 'AI Websites for Insurance Companies and Brokers in Saudi Arabia'
  const h1Ar = 'مواقع الذكاء الاصطناعي لشركات التأمين والوسطاء في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for insurance companies and insurance brokers working across Saudi Arabia. Insurance is one of the hardest sectors to represent on a website, because the buyer is not buying a product, they are buying the promise that the product will pay out when a specific bad thing happens. That promise cannot be communicated by a brochure. It is communicated by answering, precisely and in Arabic and English, the questions a policyholder actually has: what does this cover, what does it exclude, what does it cost me, and what do I do the moment something happens. A generic insurance website answers none of them, and a brochure PDF answers them too slowly for a customer who is already searching with a specific policy in mind. We build the site that answers them properly — the coverage pages, the quote request flow, the claims intake, the policy and document vault, and the assistant that handles the recurring questions and routes the rest to a person. Our base is in Al Khobar, and we work with insurers and brokers across the Kingdom.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي لشركات التأمين ووسطاء التأمين العاملين في أنحاء السعودية. التأمين من أصعب القطاعات التي يمكن تمثيلها على موقع، لأن المشتري لا يشتري منتجًا بل يشتري وعدًا بأن يدفع هذا المنتج عند وقوع شيء بعينه. ولا يمكن نقل هذا الوعد بالإعلان، بل يُنقل بالإجابة الدقيقة، بالعربية والإنجليزية، عن الأسئلة التي يطرحها صاحب الوثيقة فعلًا: ما الذي يغطيه هذا التأمين، وما الذي يستثنيه، وكم يكلفني، وماذا أفعل في اللحظة التي يقع فيها ما حدث. الموقع العام عن التأمين لا يجيب عن أي منها، وملف تعريفي بصيغة PDF يجيب عنها أبطأ مما يحتمله عميل يبحث عن وثيقة بعينها. نبني الموقع الذي يجيب عنها كما ينبغي: صفحات التغطية، ومسار طلب التسعير، واستقبال المطالبة، وخزنة الوثائق والمستندات، والمساعد الذي يتولى الأسئلة المتكررة ويحوّل ما بقي منها إلى شخص. قاعدتنا في الخبر، ونعمل مع شركات التأمين والوسطاء في أنحاء المملكة.'

  const whyHeadingEn = 'Why an insurance website has to answer the coverage question'
  const whyHeadingAr = 'لماذا يجب أن يجيب موقع التأمين عن سؤال التغطية'

  const whyEn =
    'The way people buy insurance in Saudi Arabia has changed, and the site most insurers still publish is built for the market that existed before the change. Buyers no longer call a number and wait. They search in Arabic for a specific cover, they compare what two insurers publish side by side, they read what is excluded, they check whether a takaful provider and a conventional insurer are being discussed in the same thread, and they do all of this from a phone, usually at night, usually while something has already gone wrong. A static insurer site loses that person at the first question they cannot answer. The second thing the site has to do is accept work. In most insurers and brokerages, a quote request arrives as a free-text message with a name and a phone number, and the underwriting desk then spends a week emailing back to establish what the risk is. A structured quote request turns that into a defined set of questions — line of business, insured value, location, period, claims history, and the specific cover being sought — so the first reply a customer receives already contains the information the underwriter needs. The third is the moment of truth: the claim. A claim is filed in the worst week of the customer\'s year, usually from a phone, usually without knowing which document is required. Claims intake designed around that reality collects the right first information, shows the customer what happens next, and keeps the file moving without a single person having to interpret a free-text description of an accident. The fourth is the long tail of routine questions — where is my certificate, what does this endorsement change, can I add a driver — which is most of the volume and none of the value, and which an assistant trained on the insurer\'s own policy wording can carry.'
  const whyAr =
    'تغيّرت طريقة شراء التأمين في السعودية، وما زال الموقع الذي ينشره معظم شركات التأمين مبنيًا لسوق كان موجودًا قبل التغير. لم يعد المشتري يتصل برقم وينتظر، بل يبحث بالعربية عن تغطية بعينها، ويقارن ما ينشره مؤمِّن وما ينشره مؤمِّن آخر جنبًا إلى جنب، ويقرأ ما هو مستثنى، ويتحقق إن كان النقاش الذي يقرؤه يجمع بين مزوّد تأمين إسلامي ومؤمِّن تقليدي، ويقوم بذلك كله من الجوال، غالبًا ليلًا، وغالبًا بعد أن وقع ما وقع بالفعل. الموقع الثابت يفقد ذلك الشخص عند أول سؤال لا يجيب عنه. والأمر الثاني الذي يجب أن يؤديه الموقع هو استقبال العمل. في معظم شركات التأمين والوكالات، يصل طلب التسعير رسالة نصية حرة فيها الاسم ورقم الهاتف، ثم يقضي قسم الاكتتاب أسبوعًا يرد على العميل بالبريد ليعرف ما هو الخطر. مسار طلب التسعير المنظّم يحوّل ذلك إلى مجموعة أسئلة محددة: نوع الفرع، وقيمة المؤمَّن عليه، والموقع، والمدة، وسجل المطالبات، والتغطية المطلوبة تحديدًا، فيأتي أول رد يصل إلى العميل وفيه ما يحتاجه الاكتتاب. والأمر الثالث هو لحظة الحقيقة: المطالبة. تُقدَّم المطالبة في أسوأ أسبوع من عام العميل، غالبًا من الجوال، وغالبًا دون أن يعرف المستند المطلوب. واستقبال المطالبات المصمم حول هذا الواقع يجمع المعلومات الصحيحة أولًا، ويعرض على العميل ما سيحدث بعد ذلك ومن يتولى الملف، ويُبقي الملف متحركًا دون أن يضطر أحد إلى تفسير وصف حرّ لحادث. والرابع هو الذيل الطويل من الأسئلة الروتينية — أين شهادتي، وماذا يغيّر هذا التعديل، وهل أستطيع إضافة سائق — وهو أغلب الحجم وأقل القيمة، ويمكن لمساعد مدرَّب على صياغة وثائق المؤمِّن نفسها أن يتولى ثقله.'

  const capabilitiesHeadingEn = 'What we build into the site'
  const capabilitiesHeadingAr = 'ماذا نُدمج في الموقع'

  const capabilitiesEn = [
    {
      title: 'Coverage pages written around real exposure, not product names',
      body: 'A separate page for each line the insurer actually writes — motor, medical, travel, property, marine, engineering, liability, and others — each written around the claim that is being paid, the claim that is not, and the exclusions that decide the outcome. A page per coverage is what lets your site be found for that coverage in Arabic and English, instead of sitting inside one undivided product list.',
    },
    {
      title: 'A quote request flow that asks what underwriting needs',
      body: 'A structured intake per line of business, with the fields that actually drive the decision: insured value, location and use, period required, claims history, and the cover being sought. The customer completes it in their own language, and the underwriting desk receives a complete request instead of a name and a phone number.',
    },
    {
      title: 'Claims intake built for the moment it matters',
      body: 'A claims form that asks for the right first information by line of business, accepts photos and documents from a phone, tells the customer what happens next and who is handling it, and keeps the file attached to the policy rather than in a separate inbox.',
    },
    {
      title: 'A policy and document vault for the customer',
      body: 'A private area where the customer can see the policies held, download certificates and schedules, request a copy of an endorsement, and check the status of an open claim — instead of asking for the same document by message every year.',
    },
    {
      title: 'An assistant trained on your own wording',
      body: 'An assistant built on your policy wording, cover summaries, exclusions, and claims process. It answers the recurring questions in Arabic and English, explains what a document is, and hands the conversation to a person the moment the question touches a coverage decision or a claim judgement.',
    },
    {
      title: 'Broker and agent tools where you need them',
      body: 'For brokers, an area where a logged-in agent can submit a quote request on behalf of a client, track its status, and retrieve the documents for that client — with the client able to see progress too, without either side maintaining a separate tracker.',
    },
  ]

  const capabilitiesAr = [
    {
      title: 'صفحات تغطية مكتوبة حول الخطر الحقيقي لا حول اسم المنتج',
      body: 'صفحة منفصلة لكل فرع يكتب فيه المؤمِّن فعلًا — السيارات والتأمين الطبي والسفر والعقارات والبحرية والهندسة والمسؤولية وغيرها — كل واحدة مكتوبة حول المطالبة التي تُدفع، والمطالبة التي لا تُدفع، والاستثناءات التي تحسم النتيجة. صفحة لكل تغطية هي ما يتيح لموقعك أن يُكتشف عند البحث عن تلك التغطية بالعربية والإنجليزية، لا أن يبقى داخل قائمة منتجات واحدة غير مقسّمة.',
    },
    {
      title: 'مسار طلب تسعير يسأل ما يحتاجه الاكتتاب',
      body: 'استقبال منظّم لكل فرع من فروع التأمين، بالحقول التي تقود القرار فعليًا: قيمة المؤمَّن عليه، والموقع والاستخدام، والمدة المطلوبة، وسجل المطالبات، والتغطية المطلوبة. يكمل العميل ذلك بلغته، فيستقبل قسم الاكتتاب طلبًا مكتملًا بدل اسم ورقم هاتف.',
    },
    {
      title: 'استقبال مطالبات مبني للحظة التي تهم فيها',
      body: 'نموذج مطالبة يسأل عن المعلومات الصحيحة أولًا بحسب فرع التأمين، ويقبل الصور والمستندات من الجوال، ويعرض على العميل ما سيحدث بعد ذلك ومن يتولى الملف، ويُبقي الملف مرتبطًا بالوثيقة لا في صندوق وارد منفصل.',
    },
    {
      title: 'خزنة وثائق ومستندات للعميل',
      body: 'مساحة خاصة يرى فيها العميل الوثائق المحتفظ بها، ويحمّل الشهادات والجداول، ويطلب نسخة من تعديل، ويطّلع على حالة مطالبة مفتوحة — بدل أن يطلب المستند نفسه برسالة كل عام.',
    },
    {
      title: 'مساعد مُدرَّب على صياغتك أنت',
      body: 'مساعد مبني على صياغة وثائقك وملخصات التغطية والاستثناءات وإجراءات المطالبة. يجيب عن الأسئلة المتكررة بالعربية والإنجليزية، ويشرح ما هو المستند، ويحوّل المحادثة إلى شخص فور أن تمسّ الإجابة قرار تغطية أو تقدير مطالبة.',
    },
    {
      title: 'أدوات للوسطاء والوكلاء عند الحاجة إليها',
      body: 'للوسطاء، مساحة يستطيع فيها الوكيل المسجَّل تقديم طلب تسعير نيابة عن عميل، ومتابعة حالته، واسترجاع مستندات ذلك العميل — مع قدرة العميل على متابعة التقدم كذلك، دون أن يحتفظ أي طرف منهما بأداة متابعة منفصلة.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for insurers and intermediaries whose coverage is good but whose website does not explain it. That includes the motor insurers competing hard on price in a market where the customer compares policies line by line; the medical and health insurers whose customers read the exclusions before they read the benefit table; the property and commercial insurers dealing with buildings, equipment, and business interruption; the travel and marine underwriters; the takaful providers whose customers look for a different set of questions than conventional policyholders ask; and the brokerage houses and independent agents whose entire business depends on presenting an insurer\'s cover correctly and quickly to a client. It also suits the insurer launching a new product line, because the coverage page, the quote flow, and the assistant can be configured from the same policy wording the underwriting team already works from. The common thread is a body of cover that deserves to be understood, and a customer who arrives with a specific question and a short attention span. Whether the team is a single insurer, a regional carrier, or a brokerage with a handful of account managers, the site works if the policy wording and the claims process exist in a form the AI layer can read.'
  const fitAr =
    'نبني هذه المواقع للمؤمِّنين والوسطاء الذين تغطيتهم جيدة لكن موقعهم لا يشرحها. ويشمل ذلك شركات التأمين على السيارات التي تنافس بقوة على السعر في سوق يقارن فيه العميل بين الوثائق بندًا ببند؛ وشركات التأمين الطبي والصحي التي يقرأ عملاؤها الاستثناءات قبل أن يقرأوا جدول المنافع؛ وشركات التأمين العقاري والتجاري التي تتعامل مع المباني والمعدات وتوقف العمل؛ ومكتبا التأمين على السفر والبحرية؛ ومزودو التأمين الإسلامي الذين يطرح عملاؤهم مجموعة أسئلة مختلفة عن الأسئلة التي يطرحها أصحاب الوثائق التقليدية؛ ووكالات التأمين والوسطاء المستقلين الذين تعتمد أعمالهم بالكامل على عرض تغطية المؤمِّن بشكل صحيح وسريع للعميل. كما يناسب المؤمِّن الذي يطلق خط منتجات جديد، إذ يمكن إعداد صفحة التغطية ومسار التسعير والمساعد من صياغة الوثيقة نفسها التي يعمل بها فريق الاكتتاب. والخيط المشترك هو تغطية تستحق أن تُفهم، وعميل يصل بسؤال محدد ووقت انتباه قصير. سواء كان الفريق مؤمِّنًا واحدًا أو ناقلًا إقليميًا أو وكالة يديرها عدد من مديري الحسابات، فإن الموقع يعمل متى كانت صياغة الوثائق وإجراءات المطالبة متاحة بصيغة تستطيع طبقة الذكاء الاصطناعي قراءتها.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Review of your cover, wording, and claims process',
      body: 'We start from the material you already hold — the policy wording, cover summaries, exclusions, rating guides, claims checklists, and the questions your customer service desk answers by hand every day — and work out what can be published as it is and what has to be written from scratch.',
    },
    {
      step: 'Information architecture and intake design',
      body: 'We agree the coverage structure, the page set per line of business, what the quote request asks for, what the claims form captures, what the vault exposes, and how enquiries and claims are routed to the right desk. Nothing is written before we are both clear on which question each page is meant to answer.',
    },
    {
      step: 'Design and front-end build',
      body: 'Bilingual design, coverage pages, the quote flow, claims intake, and the vault interface — built mobile-first, because most people who look up cover or file a claim do it on a phone, and the claim is always filed from a phone.',
    },
    {
      step: 'AI training and data wiring',
      body: 'The assistant is trained on your wording and cover summaries, and the quote flow, claims form, and vault are generated from the same source. They are wired in together rather than added one after another.',
    },
    {
      step: 'Launch, then keep it current',
      body: 'We launch with the quote flow and claims intake in place, then review the first requests and claims that come in and refine the assistant, the forms, and the coverage structure based on what customers and the desks actually need.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة تغطيتك وصياغتها وإجراءات المطالبة',
      body: 'نبدأ من المادة التي تملكها بالفعل — صياغة الوثيقة وملخصات التغطية والاستثناءات وأدلة التسعير وقوائم تحقق المطالبات والأسئلة التي يجيب عنها مكتب خدمة العملاء يدويًا كل يوم — ونحدّد ما يمكن نشره كما هو وما يجب كتابته من الصفر.',
    },
    {
      step: 'هندسة المعلومات وتصميم الاستقبال',
      body: 'نتفق على هيكل التغطية ومجموعة صفحات كل فرع وما يطلبه مسار طلب التسعير وما يلتقطه نموذج المطالبة وما تعرضه الخزنة وكيف تُوجَّه الاستفسارات والمطالبات إلى المكتب الصحيح. ولا يُكتب أي سطر قبل أن نكون متفقين على السؤال الذي تجيب عنه كل صفحة.',
    },
    {
      step: 'التصميم وبناء الواجهة الأمامية',
      body: 'نظام تصميم ثنائي اللغة وصفحات التغطية ومسار التسعير واستقبال المطالبات وواجهة الخزنة — تُبنى أولًا للهاتف، لأن أغلب من يبحث عن تغطية أو يقدّم مطالبة يفعل ذلك على الجوال، والمطالبة تُقدَّم دائمًا من الجوال.',
    },
    {
      step: 'تدريب الذكاء الاصطناعي وربط البيانات',
      body: 'يُدرَّب المساعد على صياغتك وملخصات تغطيتك، وتُولَّد مسارات التسعير ونماذج المطالبة والخزنة من المصدر نفسه. ويُربط ذلك معًا لا واحدًا بعد الآخر.',
    },
    {
      step: 'الإطلاق ثم الاستمرار في التحديث',
      body: 'نطلق الموقع مع مسار التسعير واستقبال المطالبات جاهزين، ثم نراجع أول الطلبات والمطالبات الواردة ونحسّن المساعد والنماذج وهيكل التغطية بناءً على ما يحتاجه العملاء والمكاتب فعلًا.',
    },
  ]

  const stackHeadingEn = 'How it sits in your operation'
  const stackHeadingAr = 'كيف يتموضع في عملياتك'

  const stackEn =
    'The site is built so that it does not become a separate system your team has to maintain by hand. Coverage pages, quote fields, and claims checklists are generated from the source the business already runs on — the policy wording held in the underwriting system, the rating guide in a shared drive, the claims template maintained in the service desk, or the document your own team updates when a product changes. That is what keeps the published cover aligned with the cover actually being written, and it is what allows a product change to reach the website without a separate editorial project. The assistant layer is configured against that content rather than coded separately, so the same pattern holds whether you run one site or several. You do not lose ownership of your content: your team gets a content system it can run and keep up to date, with the AI layer sitting on top as a service that is reviewed and adjusted alongside you.'
  const stackAr =
    'يُبنى الموقع بحيث لا يتحول إلى نظام منفصل يضطر فريقك إلى صيانته يدويًا. تُولَّد صفحات التغطية وحقول التسعير وقوائم تحقق المطالبات من المصدر الذي يعمل منه النشاط بالفعل — صياغة الوثيقة المحفوظة في نظام الاكتتاب، أو دليل التسعير في مجلد مشترك، أو قالب المطالبات الذي يديره مكتب الخدمة، أو المستند الذي يعدّله فريقك عند تغير منتج. وهذا ما يُبقي التغطية المنشورة متوافقة مع التغطية التي تُكتب فعلًا، ويسمح بتغير المنتج أن يصل إلى الموقع دون مشروع تحريري منفصل. وتُكوَّن طبقة المساعد على هذا المحتوى ولا تُكتب منفصلة عنه، فيبقى النمط نفسه سواء كان تدير موقعًا واحدًا أو مواقع. ولا تفقد ملكيتك لمحتواك: يحصل فريقك على نظام محتوى يستطيع تشغيله وتحديثه، مع طبقة ذكاء اصطناعي تعمل فوقه كخدمة نراجعها ونعدّلها معك.'

  const faqData = [
    {
      qEn: 'Is an insurance website the same as a brochure for our products?',
      aEn: 'No. A brochure describes what the company sells. An insurance website has to explain what a cover does for a specific customer, in that customer\'s language, and then let that customer act — request a quote, ask a question, or file a claim. The coverage pages carry the explanation, and the quote flow, claims intake, vault, and assistant carry the actions.',
      qAr: 'هل موقع التأمين هو نفسه ملف تعريفي لمنتجاتنا؟',
      aAr: 'لا. الملف التعريفي يصف ما تبيعه الشركة. أما موقع التأمين فعليه أن يشرح ما تفعله التغطية لعميل بعينه، بلغة ذلك العميل، ثم يتيح له التصرف — طلب تسعير، أو طرح سؤال، أو تقديم مطالبة. تحمل صفحات التغطية الشرح، ويتولى مسار التسعير واستقبال المطالبات والخزنة والمساعد أفعال العميل.',
    },
    {
      qEn: 'How does the site help with underwriting workload?',
      aEn: 'It removes the first week of correspondence. A structured quote request captures the fields that drive the decision — line of business, insured value, location and use, period, claims history, and the cover sought — so the first reply a customer receives already contains what the underwriter needs to price the risk. The desk stops reconstructing the risk from a free-text message.',
      qAr: 'كيف يساعد الموقع في عبء العمل على الاكتتاب؟',
      aAr: 'يزيل أسبوع المراسلات الأول. فطلب التسعير المنظّم يلتقط الحقول التي تقود القرار — فرع التأمين، وقيمة المؤمَّن عليه، والموقع والاستخدام، والمدة، وسجل المطالبات، والتغطية المطلوبة — فيأتي أول رد يصل إلى العميل وفيه ما يحتاجه الاكتتاب لتسعير الخطر. وتتوقف المكاتب عن إعادة بناء الخطر من رسالة نصية حرة.',
    },
    {
      qEn: 'Will the assistant handle a claim?',
      aEn: 'No. The assistant is scoped to the published material — cover summaries, exclusions, what a document is, and the status of an open claim held in the vault. Anything that touches a coverage decision, a liability judgement, or a settlement is routed to a person. A claim is never decided by the assistant.',
      qAr: 'هل يتولى المساعد المطالبة؟',
      aAr: 'لا. يقتصر المساعد على المادة المنشورة — ملخصات التغطية والاستثناءات وشرح المستندات وحالة المطالبة المفتوحة في الخزنة. وأي سؤال يمسّ قرار تغطية أو تقدير مسؤولية أو تسوية يُحوَّل إلى شخص. ولا تُحسم مطالبة أبدًا بواسطة المساعد.',
    },
    {
      qEn: 'Can a broker submit a request on behalf of a client?',
      aEn: 'Yes. Brokers and agents get a signed-in area where they can submit a quote request for a client, follow its status, and retrieve that client\'s documents. The client can see the progress of the same request, so neither side has to keep a separate tracker for the other.',
      qAr: 'هل يستطيع الوسيط تقديم طلب نيابة عن عميل؟',
      aAr: 'نعم. يحصل الوسطاء والوكلاء على مساحة مسجَّل يتيح لهم تقديم طلب تسعير لعميل ومتابعة حالته واسترجاع مستندات ذلك العميل. ويستطيع العميل رؤية سير الطلب نفسه، فلا يحتاج أي طرف منهما إلى أداة متابعة خاصة بالطرف الآخر.',
    },
    {
      qEn: 'How long does a build like this take?',
      aEn: 'It depends on how many lines of business the site covers and how much of your wording and claims process is already written down. A team with clear product summaries and defined claims checklists moves faster than one starting from scattered documents, because the quote flow, claims form, and assistant are all generated from that material and the assistant can only be as accurate as the wording behind it.',
      qAr: 'كم يستغرق بناء كهذا؟',
      aAr: 'يعتمد على عدد فروع التأمين التي يغطيها الموقع وعلى مدى كتابة صياغة الوثائق وإجراءات المطالبة مسبقًا. الفريق الذي لديه ملخصات منتجات واضحة وقوائم تحقق للمطالبات ينجز أسرع من آخر يبدأ من مستندات متفرقة، لأن مسار التسعير ونموذج المطالبة والمساعد تُولَّد كلها من تلك المادة، ولا يكون المساعد أدق من الصياغة التي تقف خلفه.',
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
  const linkClinics = isArabic ? 'مواقع الذكاء الاصطناعي للعيادات' : 'AI websites for clinics'
  const linkLaw = isArabic ? 'مواقع الذكاء الاصطناعي لمكاتب المحاماة' : 'AI websites for law firms'
  const linkRiyadh = isArabic ? 'مواقع الذكاء الاصطناعي للرياض' : 'AI websites for Riyadh'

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
            href={`/${locale}/ai-websites-for-clinics-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkClinics}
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
