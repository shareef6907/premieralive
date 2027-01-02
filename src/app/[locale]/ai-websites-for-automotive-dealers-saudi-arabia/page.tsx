import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-automotive-dealers-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي لوكالات السيارات | بريمييرا لايف'
      : 'AI Websites for Car Dealerships | Premiera Live',
    description: isArabic
      ? 'مواقع ثنائية اللغة لوكالات السيارات في السعودية — مزامنة المخزون، حجز تجربة القيادة، وتقييم السيارة المستعملة.'
      : 'Bilingual AI websites for Saudi car dealerships — live inventory, test-drive booking, and trade-in appraisal.',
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
        ? 'مواقع الذكاء الاصطناعي لوكالات السيارات | بريمييرا لايف'
        : 'AI Websites for Car Dealerships | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة لوكالات السيارات ومراكز الصيانة في السعودية.'
        : 'We build bilingual websites for car dealerships and vehicle service centres across Saudi Arabia.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي لوكالات السيارات | بريمييرا لايف'
        : 'AI Websites for Car Dealerships | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة لوكالات السيارات في السعودية.'
        : 'Bilingual AI websites for car dealerships across Saudi Arabia.',
    },
  }
}

export default async function AIWebsitesAutomotivePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع الذكاء الاصطناعي لوكالات السيارات'
    : 'AI Websites for Car Dealerships in Saudi Arabia'

  const h1En = 'AI Websites for Car Dealerships and Vehicle Service Companies in Saudi Arabia'
  const h1Ar = 'مواقع الذكاء الاصطناعي لوكالات السيارات وشركات صيانة المركبات في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for car dealerships, vehicle service centres, and automotive groups operating across Saudi Arabia. The car trade has been rebuilt underneath the customer journey in a way most dealership websites have not caught up with. A buyer in Riyadh comparing a family SUV against a sedan for a long drive to Tabuk does not want a brochure with a row of photographs; they want to know which trims are actually in stock today, what the monthly figure is once the financing structure is applied, whether the car they saw last week has been sold, and what happens to their current vehicle in the trade-in. A customer whose car has a fault wants to book a diagnostic slot that fits around their working week, in the branch that is convenient rather than the branch the call centre happens to route them to, and wants to know the price before they drive across the city for it. A service manager wants the morning bookings, the parts that arrived, and the cars waiting on a specific job, without reading them off a screen that only one person can see. And a salesperson wants a customer record that carries the conversation, the trade-in offer, and the follow-up, so the next call starts where the last one ended. These are four different questions, and a dealership website that answers them with a slider, a contact form, and a page of opening hours answers none of them. What we build is a site that carries the operational truth forward: inventory that is generated from what the yard actually holds rather than a list someone updates when they remember, a vehicle page where the specification and the price are the same data the sales team works from, a booking flow for test drives and service that confirms against real availability, and an assistant trained on your stock, your pricing policy, and your service rules. Our base is in Al Khobar, and we build for dealerships and automotive businesses across the Kingdom.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي لوكالات السيارات ومراكز صيانة المركبات ومجموعات الشركات的汽车ية العاملة في أنحاء السعودية. وقد أُعيد بناء تجارة السيارات تحت رحلة العميل بطريقة لم تلحق بها معظم مواقع الوكالات. فالمشتري في الرياض يقارن سيارة عائلية رياضية بسيارة سيدان لرحلات طويلة إلى تبوك، لا يريد كتيّبًا فيه صف من الصور؛ بل يريد أن يعرف أي الفئات متوفرة فعلًا اليوم، وكم القسط الشهري بعد تطبيق هيكل التمويل، وهل بيعت السيارة التي رآها الأسبوع الماضي، وماذا يحدث لمركبته الحالية في عملية الاستبدال. والعميل الذي في سيارته خلل يريد حجز موعد فحص يناسب أسبوعه الوظيفي، في الفرع القريب منه لا الفرع الذي يوجّهه مركز الاتصال، ويريد معرفة السعر قبل أن يقود عبر المدينة لأجله. ومدير الصيانة يريد مواعيد الصباح والقطع التي وصلت والسيارات التي تنتظر عملًا بعينه، دون قراءتها من شاشة لا يراها إلا شخص واحد. ومندوب البيع يريد سجل عميل يحمل المحادثة وعرض الاستبدال والمتابعة، فيبدأ المكالمة التالي من حيث انتهى المكالمة السابق. هذه أربعة أسئلة مختلفة، وموقع وكالة يجيب عنها بمنزلق ونموذج تواصل وصفحة ساعات عمل لا يجيب عن أي منها. وما نبنيه موقع يحمل الحقيقة التشغيلية إلى الأمام: مخزون مولّد مما تملكه الساحة فعلًا لا من قائمة يحدّثها أحدهم حين يتذكر، وصفحة مركبة يكون فيها المواصفات والسعر هما البيانات نفسها التي يعمل بها فريق المبيعات، ومسار حجز لتجربة القيادة والصيانة يؤكد على التوفر الحقيقي، ومساعد مُدرَّب على مخزونك وسياسة تسعيرك وقواعد خدمتك. قاعدتنا في الخبر، ونبني لوكالات السيارات وشركات السيارات في أنحاء المملكة.'

  const whyHeadingEn = 'Why a dealership website is an inventory problem, not a brochure problem'
  const whyHeadingAr = 'لماذا موقع الوكالة مشكلة مخزون لا مشكلة كتيّب'

  const whyEn =
    'Most dealership websites in the region were designed to look like the dealership they thought customers wanted, rather than to work like the dealership they actually run. There is a hero image, a rotating set of vehicles with prices that were correct on the day the page was built, a services section, and a phone number. None of it is connected to anything. The vehicle list on the site is a separate spreadsheet from the yard board, and the spreadsheet is updated by a person who has better things to do. So the site is wrong in a specific and expensive way: it shows cars that have been sold, hides cars that have just arrived, and displays a price that the sales team already knows is out of date. In a market where the buyer is comparing three dealers on their phone before deciding which one to drive to, an out-of-date price does not just look untidy, it loses the enquiry, because the customer assumes the whole listing is stale and moves on. The second structural problem is the specification. A vehicle has a long, structured identity — the trim level, the engine, the drivetrain, the transmission, the factory options, the colour, the interior, the availability date — and the buyer needs the exact configuration they are being offered, not a paragraph of marketing adjectives. When that information lives in a brochure PDF and in a sales manager\'s memory and in a dealer management system, three sources that drift apart, the customer has to reconcile them by asking a question, and every question that arrives by phone is a question the website should have answered. The third is the handover between departments. A test drive booked on a website has to become a real appointment with a real car that has been prepared, at a time the customer can actually reach. A service enquiry has to become a bay slot with a job card, not a promise. A trade-in request has to reach an appraiser with enough information to give a real figure without a second visit. Most dealerships handle these handovers by phone, which means the website ends up taking an enquiry and then throwing away the context that made it worth taking. The fourth is the language. Saudi buyers search in Arabic, browse in Arabic, and read the specification, the monthly figure, and the warranty terms in Arabic, while much of the inventory and pricing tooling behind the site still runs in English. A site that switches language at the paragraph level, or that leaves the vehicle details in the source language, forces the customer to do the translation themselves in the one place where accuracy matters most — the number they are about to commit to.'
  const whyAr =
    'معظم مواقع وكالات السيارات في المنطقة صُممت لتبدو مثل الوكالة التي ظنّ العملاء أنهم يريدونها، لا لتعمل مثل الوكالة التي تُدار فعلًا. فهناك صورة رئيسية، ومجموعة متبدّلة من المركبات بأسعار كانت صحيحة يوم بُنيت فيها الصفحة، وقسم للخدمات، ورقم هاتف. ولا شيء من ذلك مرتبط بشيء. فقائمة المركبات في الموقع هي جدول بيانات منفصل عن لوحة الساحة، والجدول يحدّثه شخص لديه ما هو أهم. فيصبح الموقع خاطئًا بطريقة محددة ومكلفة: يعرض سيارات بيعت، ويخفي سيارات وصلت حديثًا، ويعرض سعرًا يعرف فريق المبيعات أنه لم يعد صحيحًا. وفي سوق يقارن فيه المشتري بين ثلاث وكالات على هاتفه قبل أن يقرر أيّها يقود إليها، السعر غير المحدث لا يبدو غير مرتّب فحسب، بل يفقد الطلب، لأن العميل يفترض أن بقية العرض قديم وينتقل. والمشكلة البنيوية الثانية هي المواصفات. فللسيارة هوية طويلة ومنظّمة — درجة التجهيز، والمحرك، والدفع، وناقل الحركة، والخيارات الأصلية، واللون، والمقصورة، وتاريخ التوفر — والمشتري يحتاج التكوين الدقيق الذي يُعرض عليه، لا فقرة من صفات تسويقية. وحين تقيم تلك المعلومات في كتيّب بصيغة PDF وفي ذاكرة مدير المبيعات وفي نظام إدارة الوكالة، وهي ثلاثة مصادر تتباعد عن بعضها، يضطر العميل إلى التوفيق بينها بسؤال، وكل سؤال يصل هاتفيًا هو سؤال كان يجب أن يجيب عنه الموقع. أما المشكلة الثالثة فهي التسليم بين الأقسام. فحجز تجربة قيادة من الموقع يجب أن يصبح موعدًا فعليًا بسيارة مُعدّة فعلًا، في وقت يستطيع العميل الوصول إليه فعلًا. وطلب صيانة يجب أن يصبح خانة في جدول الورشة وبطاقة عمل، لا مجرد وعد. وطلب تقييم مركبة مستعملة يجب أن يصل إلى المُقيّم بمعلومات كافية ليُعطي رقمًا حقيقيًا دون زيارة ثانية. ومعظم الوكالات تدير هذه التسليمات هاتفيًا، فينتهي الموقع باستلام طلب ثم يتخلص من السياق الذي جعله ذا قيمة. أما الرابعة فهي اللغة. فالمشترون في السعودية يبحثون بالعربية ويتصفحون بالعربية ويقرأون المواصفات والقسط الشهري وشروط الضمان بالعربية، بينما تبقى المخزون وأدوات التسعير خلف الموقع تعمل بالإنجليزية. والموقع الذي يبدّل اللغة على مستوى الفقرة، أو يترك تفاصيل المركبة بلغتها الأصلية، يضطر العميل إلى الترجمة بنفسه في المكان الوحيد الذي تكون فيه الدقة أهم شيء — الرقم الذي سيلتزم به.'
  const whyAr2 =
    'ومن المهم هنا أن يبقى الفرق واضحًا بين ما نعد به وما لا نعد به. نحن نبني موقعًا يعمل، لا نظام إدارة مركبات. لا نستبدل نظامك الداخلي ولا نتحكم فيه، ولا نبيعك لوحة تحكم ثانية يجب أن يحدّثها أحدهم. نبني الطبقة التي يلمسها العميل: البحث في المخزون، وحجز التجربة والصيانة، وطلب التقييم، والتواصل، والمساعد. وما يدخل من ذلك إلى نظامك يمرّ كما يمرّ اليوم، لكن عبر قناة واحدة بدل قنوات متفرقة.'

  const capabilitiesHeadingEn = 'What we build into the site'
  const capabilitiesHeadingAr = 'ماذا نُدمج في الموقع'

  const capabilitiesEn = [
    {
      title: 'Inventory generated from what the yard actually holds',
      body: 'The vehicle list is published from the source the business already works on, so a car that has been sold stops appearing and a car that has arrived appears without anyone remembering to update a page. Filters match how buyers in Saudi Arabia actually search — make, body type, price band, year, fuel, transmission, drivetrain, mileage, and location — and each listing carries the specification fields the buyer needs to compare, not a paragraph of adjectives.',
    },
    {
      title: 'A vehicle detail page where the specification and the price agree',
      body: 'One set of data feeds the page and the sales conversation: the trim, the engine, the drivetrain, the transmission, the options, the colour, the availability, the mileage, and the current figure. When the team changes the price, the page changes with it, so the number the customer reads is the number the sales team is working to.',
    },
    {
      title: 'Test-drive booking that checks real availability',
      body: 'A booking flow that reads the actual availability of the vehicle and the branch, offers the customer the slots that are genuinely open, and sends a confirmation the customer can open on a phone. The request arrives with the vehicle, the branch, the chosen time, and the customer details attached, so the dealership is not phoning back to collect information the customer already gave.',
    },
    {
      title: 'Trade-in appraisal that starts before the visit',
      body: 'A guided appraisal flow that collects what determines the figure — the make, model, year, mileage, condition, and ownership history — and prepares it in the form the appraisal team works with. The customer sees what is needed and where the assessment happens, rather than being told to bring the car in and wait.',
    },
    {
      title: 'Service booking that reaches the workshop',
      body: 'A service flow that handles routine maintenance and fault repair in one place: the vehicle, the concern described in the customer\'s own words, the preferred branch and time, and the contact. It reaches the workshop as a job with the information attached, so the first question the customer would have been asked is not asked again at the counter.',
    },
    {
      title: 'An assistant trained on your stock and your pricing rules',
      body: 'An assistant grounded in the things the dealership already knows: the stock on hand, the trim and option availability, the pricing policy, the finance structure, the warranty terms, and the service rules. It answers the questions that repeat every day, and hands over to a person rather than guessing on anything that involves a commitment.',
    },
  ]
  const capabilitiesAr = [
    {
      title: 'مخزون مولّد مما تملكه الساحة فعلًا',
      body: 'تُنشر قائمة المركبات من المصدر الذي يعمل منه النشاط بالفعل، فتختفي السيارة المباعة وتظهر السيارة الجديدة دون أن يتذكر أحدهم تحديث صفحة. وتطابق المرشحات طريقة بحث المشترين في السعودية فعليًا — الصانع، ونوع الهيكل، ونطاق السعر، وسنة الصنع، والوقود، وناقل الحركة، والدفع، والعداد، والموقع — ويحمل كل إعلان حقول المواصفات التي يحتاجها المشتري للمقارنة، لا فقرة من صفات.',
    },
    {
      title: 'صفحة مركبة تتطابق فيها المواصفات والسعر',
      body: 'مجموعة واحدة من البيانات تغذّي الصفحة والمحادثة البيعية: الدرجة، والمحرك، والدفع، وناقل الحركة، والخيارات، واللون، والتوفر، والعداد، والسعر الحالي. وحين يغيّر الفريق السعر تتغير الصفحة معه، فيقرأ العميل الرقم نفسه الذي يعمل عليه فريق المبيعات.',
    },
    {
      title: 'حجز تجربة قيادة يتحقق من التوفر الحقيقي',
      body: 'مسار حجز يقرأ التوفر الفعلي للمركبة والفرع، ويعرض على العميل المواعيد المفتوحة فعلًا، ويرسل تأكيدًا يستطيع العميل فتحه على هاتفه. ويصل الطلب يحمل المركبة والفرع والموعد المختار وبيانات العميل، فلا تتصل الوكالة للاتصال بجمع معلومات سبق أن أعطاها العميل.',
    },
    {
      title: 'تقييم المركبة المستعملة يبدأ قبل الزيارة',
      body: 'مسار تقييم موجّه يجمع ما يحدد الرقم — الصانع، والموديل، وسنة الصنع، والعداد، والحالة، وسجل الملكية — ويجهّزه بالصيغة التي يعمل بها فريق التقييم. فيرى العميل ما يلزم وأين يجري التقييم، بدل أن يُقال له أحضر السيارة وانتظر.',
    },
    {
      title: 'حجز صيانة يصل إلى الورشة',
      body: 'مسار خدمة يتعامل مع الصيانة الدورية وإصلاح الأعطال في مكان واحد: المركبة، والعطل الذي وصفه العميل بكلامه، والفرع والموعد المفضل، وطريقة التواصل. ويصل إلى الورشة كمهمة تحمل المعلومات، فلا يُطرح على العميل في مكتب الاستقبال السؤال الذي كان قد أجاب عنه.',
    },
    {
      title: 'مساعد مبني على مخزونك وقواعد تسعيرك',
      body: 'مساعد مبني على ما تعرفه الوكالة بالفعل: المخزون المتاح، وتوفر الدرجات والخيارات، وسياسة التسعير، وهيكل التمويل، وشروط الضمان، وقواعد الصيانة. يجيب عن الأسئلة التي تتكرر يوميًا، ثم يحوّلها إلى شخص بدلًا من التخمين في أي أمر يتضمن التزامًا.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for automotive businesses whose website is not keeping pace with how they actually operate. That includes independent dealerships that take stock in from auctions and need a listing that updates itself instead of a page that lies by a week; multi-branch dealer groups where a customer in one city expects the same stock visibility as a customer in another and the group is currently explaining stock over the phone; automotive service centres where the website is where a customer books a diagnostic slot rather than where a brochure sits; used-car specialists whose entire business depends on a customer finding a specific vehicle quickly and trusting what is written about its condition; and the parts, detailing, and workshop brands that sit next to the main business and need their own booking flow rather than a paragraph on a parent page. It also suits a dealership that has just opened a second site and needs both sites to look and behave as one brand, and a business preparing for a new brand to enter the Saudi market and needing a digital presence that answers the questions a competitor\'s site already answers. The common thread is a business where the customer is ready to make an expensive decision on a phone, from information the business already holds, and where the website is currently just one more place the customer has to ask.'
  const fitAr =
    'نبني هذه المواقع لشركات السيارات التي يتأخر موقعها عن طريقة تشغيلها الفعلية. ويشمل ذلك الوكالات المستقلة التي تستورد السيارات من المزادات وتحتاج إلى إعلان يتحدث بنفسه بدل صفحة تكذب بمقدار أسبوع؛ ومجموعات الوكالات متعددة الفروع حيث يتوقع العميل في مدينة رؤية مخزون واضحة كما يتوقعها العميل في مدينة أخرى، بينما تشرح المجموعة المخزون هاتفيًا؛ ومراكز صيانة السيارات التي يكون فيها الموقع مكان حجز موعد فحص لا مكان كتيّب؛ والمتخصصون في السيارات المستعملة الذين يعتمد نشاطهم كليًا على أن يجد العميل مركبة بعينها بسرعة ويثق بما كُتب عنها؛ وعلامات القطع والتلميع والورش التي تقف بجانب النشاط الرئيسي وتحتاج إلى مسار حجز خاص بها لا فقرة في صفحة رئيسية. كما يناسب الوكالة التي فتحت فرعًا ثانيًا وتحتاج إلى أن يبدو الفرعان ويتصرفان كعلامة واحدة، والنشاط الذي يستعد لدخول علامة جديدة إلى السوق السعودية ويحتاج إلى حضور رقمي يجيب عن الأسئلة التي يجيب عنها موقع منافسه بالفعل. والخيط المشترك هو نشاط يكون فيه العميل مستعدًا لاتخاذ قرار مكلف من هاتفه، اعتمادًا على معلومات يملكها النشاط، والموقع هو حاليًا مجرد مكان إضافي يسأل فيه العميل.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Review of your stock, pricing, and workshop records',
      body: 'We start from what already runs on — where the vehicle record lives, how the price is set, what the trade-in appraisal depends on, how a service job is opened and closed, and which tools hold the customer details — and work out what can be published as it is and what has to be written from scratch.',
    },
    {
      step: 'Vehicle, booking, and enquiry flow design',
      body: 'We agree how a vehicle is listed, what the buyer sees on the detail page, which specification fields are mandatory, how a test-drive slot is confirmed against availability, how a trade-in request is prepared, and how a service booking becomes a job card. Nothing is written before we are both clear on which question each screen is meant to answer.',
    },
    {
      step: 'Design and front-end build',
      body: 'Bilingual design — the search and filter, the vehicle detail page, the test-drive flow, the trade-in form, the service booking, and the customer account area — built mobile-first, because the Saudi car buyer compares vehicles on a phone in a parking lot before they visit the showroom.',
    },
    {
      step: 'AI training and data wiring',
      body: 'The assistant is trained on the live stock, the trim and option availability, the pricing policy, and the service rules, and the search, listing, and booking flows are generated from the same source. They are wired in together rather than added one after another.',
    },
    {
      step: 'Launch, then keep it current',
      body: 'We launch with the search, vehicle detail, test-drive, and service flows in place, then review the first searches and the first enquiries that come in and refine the filters, the fields, and the assistant based on what customers actually ask for and what the sales team actually needs.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة مخزونك وتسعيرك وسجلات ورشتك',
      body: 'نبدأ مما يعمل بالفعل — أين تعيش سجلات المركبات، وكيف يُحدَّد السعر، وماذا يعتمد تقييم المستعملة، وكيف يُفتح ويُغلق أمر خدمة، وأي الأدوات تحفظ بيانات العملاء — ونحدّد ما يمكن نشره كما هو وما يجب كتابته من الصفر.',
    },
    {
      step: 'تصميم تدفق المركبة والحجز والطلبات',
      body: 'نتفق على كيفية عرض المركبة، وما يراه المشتري في صفحة التفاصيل، وحقول المواصفات الإلزامية، وكيف يُؤكد موعد تجربة القيادة على التوفر، وكيف يُجهَّز طلب التقييم، وكيف يصبح حجز الصيانة بطاقة عمل. ولا يُكتب أي سطر قبل أن نكون متفقين على السؤال الذي تجيب عنه كل شاشة.',
    },
    {
      step: 'التصميم وبناء الواجهة الأمامية',
      body: 'نظام تصميم ثنائي اللغة — البحث والتصفية، وصفحة تفاصيل المركبة، ومسار تجربة القيادة، ونموذج التقييم، وحجز الصيانة، ومنطقة حساب العميل — يُبنى أولًا للهاتف، لأن المشتري السعودي يقارن المركبات على هاتف في موقف قبل أن يزور صالة العرض.',
    },
    {
      step: 'تدريب الذكاء الاصطناعي وربط البيانات',
      body: 'يُدرَّب المساعد على المخزون المنشور وتوفر الدرجات والخيارات وسياسة التسعير وقواعد الصيانة، وتُولَّد مسارات البحث والعرض والحجز من المصدر نفسه. ويُربط ذلك معًا لا واحدًا بعد الآخر.',
    },
    {
      step: 'الإطلاق ثم الاستمرار في التحديث',
      body: 'نطلق الموقع مع مسارات البحث وتفاصيل المركبة وتجربة القيادة والصيانة جاهزة، ثم نراجع أول عمليات البحث وأول الطلبات الواردة ونحسّن المرشحات والحقول والمساعد بناءً على ما يطلبه العملاء فعلًا وما يحتاجه فريق المبيعات.',
    },
  ]

  const stackHeadingEn = 'How it sits in your operation'
  const stackHeadingAr = 'كيف يتموضع في عملياتك'

  const stackEn =
    'The site is built so that it does not become a second record of the truth your team has to keep in step by hand. The vehicle list, the specification, the price, the availability, and the service menu are generated from the source the business already runs on — the yard sheet, the dealer management system, the price list, or the service menu the branch manager rewrites when the terms change. That is what keeps the advertised price aligned with the price that would actually be agreed, and it is what allows a change to reach the site without a separate editorial project. The AI layer is configured against that content rather than coded separately, so the same pattern holds whether a single branch is run or a group of them. Ownership of the content is not lost: the team gets a content system it can run and keep current, with the AI layer sitting on top as a service that is reviewed and adjusted alongside it.'
  const stackAr =
    'يُبنى الموقع بحيث لا يتحول إلى سجل ثانٍ للحقيقة يضطر فريقك إلى مزامنته يدويًا. تُولَّد قائمة المركبات والمواصفات والسعر والتوفر وقائمة الخدمات من المصدر الذي يعمل منه النشاط بالفعل — جدول الساحة، أو نظام إدارة الوكالة، أو قائمة الأسعار، أو قائمة الخدمات التي يعيد الفرع كتابتها عند تغير الشروط. وهذا ما يُبقي السعر المعلن متوافقًا مع السعر الذي يُتفق عليه فعلًا، ويسمح بتغير السياسة أن يصل إلى الموقع دون مشروع تحريري منفصل. وتُكوَّن طبقة المساعد على هذا المحتوى ولا تُكتب منفصلة عنه، فيبقى النمط نفسه سواء أُدير فرع واحد أو مجموعة فروع. ولا تُفقد ملكية المحتوى: يحصل الفريق على نظام محتوى يستطيع تشغيله وتحديثه، مع طبقة ذكاء اصطناعي تعمل فوقه كخدمة نراجعها ونعدّلها معه.'

  const faqData = [
    {
      qEn: 'Will the inventory on the website update itself?',
      aEn: 'Yes, if your stock record is one we can read from — the yard sheet, a dealer management system, or a file the team maintains. The listing is generated from that source rather than typed onto a page, so a sold vehicle comes down and an arrived vehicle appears without anyone editing a page by hand. If your stock lives somewhere we cannot read yet, the first part of the work is getting it into a form the site can use.',
      qAr: 'هل يتحدث المخزون على الموقع تلقائيًا؟',
      aAr: 'نعم، إذا كان سجل مخزونك مصدرًا يمكننا القراءة منه — جدول الساحة، أو نظام إدارة الوكالة، أو ملفًا يحتفظ به الفريق. ويُولَّد العرض من ذلك المصدر بدل كتابته على صفحة، فتُحذف السيارة المباعة وتظهر الواردة دون أن يعدّل أحدهم صفحة يدويًا. وإذا كان مخزونك في مكان لا يمكننا قراءته بعد، فإن أول جزء من العمل هو نقله إلى صيغة يستطيع الموقع استخدامها.',
    },
    {
      qEn: 'Can a customer search by the things they actually search by?',
      aEn: 'Yes. The filters cover make, body type, price band, year, fuel, transmission, drivetrain, mileage, and location, and the ordering can match the way buyers in Saudi Arabia narrow down. The specification on the detail page is the set of fields needed to compare two vehicles directly, because that comparison is where a buyer decides.',
      qAr: 'هل يستطيع العميل البحث بما يبحث به فعليًا؟',
      aAr: 'نعم. تغطي المرشحات الصانع ونوع الهيكل ونطاق السعر وسنة الصنع والوقود وناقل الحركة والدفع والعداد والموقع، ويمكن أن يطابق الترتيب طريقة تضييق المشترين في السعودية. ومواصفات صفحة التفاصيل هي الحقول اللازمة للمقارنة المباشرة بين مركبتين، لأن تلك المقارنة هي موضع قرار المشتري.',
    },
    {
      qEn: 'Can a customer book a test drive without calling the branch?',
      aEn: 'Yes, and the booking is checked against actual availability rather than accepted blindly. The customer picks a vehicle and a branch, sees the slots that are genuinely open, and receives a confirmation they can open on their phone. The request arrives with the vehicle, branch, time, and customer details attached, so the branch is not phoning back to collect what has already been given.',
      qAr: 'هل يستطيع العميل حجز تجربة قيادة دون الاتصال بالفرع؟',
      aAr: 'نعم، ويُتحقق من الحجز على التوفر الفعلي لا قبولًا أعمى. يختار العميل مركبة وفرعًا، ويرى المواعيد المفتوحة فعلًا، ويستقبل تأكيدًا يفتحه على هاتفه. ويصل الطلب يحمل المركبة والفرع والموعد وبيانات العميل، فلا يتصل الفرع للاتصال بجمع ما قُدّم بالفعل.',
    },
    {
      qEn: 'Will this replace our dealer management system?',
      aEn: 'No. It is built to sit in front of the tools already in use. The customer-facing flows are what buyers and service customers touch, and the data is passed through to the existing system rather than duplicated into a second yard board that someone has to maintain alongside the first. Where a system cannot be read from yet, we work out the cleanest way to bridge to it during the build rather than committing to a replacement.',
      qAr: 'هل يحلّ هذا محل نظام إدارة الوكالة لدينا؟',
      aAr: 'لا. بُني ليقف أمام الأدوات المستخدمة بالفعل. مسارات العملاء هي ما يلمسه المشترون وعملاء الصيانة، وتُمرَّر البيانات إلى النظام القائم بدل تكرارها في لوحة ساحة ثانية يضطر أحدهم إلى صيانتها إلى جانب الأولى. وحيث لا يمكن القراءة من نظام بعد، نحدّد أثناء البناء أنظف طريقة للربط به بدل الالتزام باستبداله.',
    },
    {
      qEn: 'What does the AI actually do on a dealership site?',
      aEn: 'It sits between the customer and the answers the dealership already has. It reads the live stock, the trim and option availability, the pricing policy, the finance structure, and the service rules, so it can answer the repeat questions without guessing, and it prepares enquiries in the form the sales and service teams work with. Anything involving a commitment to a price or a booking is confirmed by a person.',
      qAr: 'ماذا يفعل الذكاء الاصطناعي فعليًا في موقع وكالة؟',
      aAr: 'يقع بين العميل والإجابات التي تملكها الوكالة بالفعل. يقرأ المخزون المنشور وتوفر الدرجات والخيارات وسياسة التسعير وهيكل التمويل وقواعد الصيانة، فيجيب عن الأسئلة المتكررة دون تخمين، ويجهّز الطلبات بالصيغة التي يعمل بها فريقو المبيعات والصيانة. وأي أمر يتضمن التزامًا بسعر أو حجز يُعتمد من شخص.',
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
  const linkLogistics = isArabic ? 'مواقع الذكاء الاصطناعي لشركات الشحن واللوجستيات' : 'AI websites for logistics and freight companies'
  const linkHomeServices = isArabic ? 'مواقع الذكاء الاصطناعي للخدمات المنزلية' : 'AI websites for home services'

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
          {isArabic ? whyAr2 : 'It is worth being precise here about what we promise and what we do not. We build a website that works, not a vehicle management system. We do not replace your internal system and we do not take control of it, and we do not sell you a second dashboard that somebody has to keep updated. We build the layer the customer touches: the inventory search, the test-drive and service booking, the trade-in request, the enquiry handling, and the assistant. What passes through to your system passes through as it does today, but through one channel instead of several.'}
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
            href={`/${locale}/ai-websites-for-logistics-freight-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkLogistics}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/ai-websites-for-home-services-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkHomeServices}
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
