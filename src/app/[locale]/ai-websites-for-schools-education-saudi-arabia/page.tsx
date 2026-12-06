import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'ai-websites-for-schools-education-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  return {
    title: isArabic
      ? 'مواقع الذكاء الاصطناعي للمدارس في السعودية | بريمييرا لايف'
      : 'AI Websites for Schools in Saudi Arabia | Premiera Live',
    description: isArabic
      ? 'مواقع ثنائية اللغة للمدارس في السعودية — استفسارات القبول وبوابة أولياء الأمور وأتمتة التواصل مع الأسر.'
      : 'Bilingual AI websites for Saudi schools — admissions enquiries, a parent portal, and automated parent communication.',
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
        ? 'مواقع الذكاء الاصطناعي للمدارس في السعودية | بريمييرا لايف'
        : 'AI Websites for Schools in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'نبني مواقع ثنائية اللغة للمدارس في السعودية — استفسارات القبول وبوابة أولياء الأمور وأتمتة التواصل مع الأسر.'
        : 'We build bilingual websites for schools in Saudi Arabia — admissions enquiries, a parent portal, and automated parent communication.',
      url: canonical,
      locale: isArabic ? 'ar_SA' : 'en_SA',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic
        ? 'مواقع الذكاء الاصطناعي للمدارس في السعودية | بريمييرا لايف'
        : 'AI Websites for Schools in Saudi Arabia | Premiera Live',
      description: isArabic
        ? 'مواقع ثنائية اللغة للمدارس ومجموعات التعليم في السعودية — استفسارات القبول وبوابة أولياء الأمور وأتمتة التواصل مع الأسر.'
        : 'Bilingual, AI-driven websites for schools and education groups in Saudi Arabia — admissions enquiries, a parent portal, and parent communication.',
    },
  }
}

export default async function AIWebsitesSchoolsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  // -----------------------------------------------------------------
  // Copy
  // -----------------------------------------------------------------
  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'مواقع ذكاء اصطناعي للمدارس في السعودية'
    : 'AI Websites for Schools in Saudi Arabia'

  const h1En = 'AI Websites for Schools in Saudi Arabia'
  const h1Ar = 'مواقع ذكاء اصطناعي للمدارس في السعودية'

  const heroEn =
    'Premiera Live builds bilingual, AI-powered websites for private schools, education groups, and training institutes across Saudi Arabia. A school website is judged in two minutes by a parent who is deciding where to place a child, and then it has to work for years as an operational tool for the administration team. That combination is unusual, and it is where most school websites fail. The pages look like a brochure that was published once and never updated, while the real questions about fees, timings, curriculum, transport, and registration dates sit in a PDF or in a parent messaging group where nobody can find them. We build the site so that the same content serves both jobs. The assistant answers the standard parent question in Arabic or English at any hour, the admissions calendar becomes one structured source rather than three, and the school keeps control of every published word.'
  const heroAr =
    'تبني بريمييرا لايف مواقع ثنائية اللغة مدعومة بالذكاء الاصطناعي للمدارس الخاصة ومجموعات التعليم ومعاهد التدريب في أنحاء السعودية. يُحكم على موقع المدرسة في دقيقتين من ولي أمر يقرر أين يوضع طفله، ثم يجب أن يعمل الموقع سنوات بعد ذلك كأداة تشغيلية لفريق الإدارة. وهذه التركيبة غير معتادة، وهي الموضع الذي تفشل فيه معظم مواقع المدارس. تبدو الصفحات ككتيّب نشر مرة واحدة ولم يُحدَّث بعدها، بينما تجلس الأسئلة الحقيقية عن الرسوم وأوقات الدراسة والمنهج والنقل وتواريخ التسجيل في ملف PDF أو في مجموعة مراسلة لا يجد فيها أحد ما يبحث عنه. نبني الموقع بحيث يخدم المحتوى نفسه المهمّتين معًا. فيجيب المساعد عن السؤال المعتاد من ولي الأمر بالعربية أو الإنجليزية في أي ساعة، ويصبح تقويم القبول مصدرًا واحدًا مهيكَلًا بدل ثلاثة، وتحتفظ المدرسة بالسيطرة على كل كلمة تُنشر.'

  const whyHeadingEn = 'What makes a school website different'
  const whyHeadingAr = 'ما الذي يميّز موقع المدرسة'

  const whyEn =
    'The first difference is that a school has two audiences reaching the same site with opposite priorities. A prospective parent is comparing options under time pressure, usually on a phone, often in the evening after work, and often with a child sitting next to them. An existing parent needs something entirely different: a notice, a date, a teacher contact, a document, a change to a timetable. Most school websites are designed around the first audience and quietly fail the second, which is why the administrative team ends up running communication through private messaging groups and photographs of notices. The second difference is the admissions cycle. Enquiries are seasonal and clustered. There are a few weeks when the volume of questions about fees, curriculum, and registration rises sharply, followed by long quiet periods. A site that depends on a person answering every message is either slow during the peak or idle for the rest of the year. The third difference is that a school owns a great deal of published material that has to stay accurate, including curricula, staff profiles, policies, calendars, fee structures, and transport routes. Much of it is duplicated across a website, a printed handbook, and a set of internal tools that drift apart from one another. That is a content problem, and it is where an AI layer earns its place. Not by inventing content, but by making approved content findable and answerable wherever the question comes from.'
  const whyAr =
    'الفرق الأول أن للمدرسة جمهورين يصلان إلى الموقع نفسه بأولويّات متعارضة. ولي الأمر المحتمل يقارن الخيارات تحت ضغط الوقت، غالبًا من الهاتف، وكثيرًا في المساء بعد الدوام، وكثيرًا وطفله بجانبه. أما ولي الأمر القائم فيحتاج شيئًا مختلفًا تمامًا: تنبيهًا أو تاريخًا أو مرجعًا لمعلم أو مستندًا أو تغييرًا في الجدول. ومعظم مواقع المدارس مصممة حول الجمهور الأول، وتخفق بصمت أمام الثاني، فينتهي الأمر بالإدارة إلى إدارة التواصل عبر مجموعات مراسلة خاصة وصور لإعلانات. والفرق الثاني هو دورة القبول. فالاستفسارات موسمية ومجمّعة: بضعة أسابيع يرتفع فيها حجم الأسئلة عن الرسوم والمنهج والتسجيل فجأة، تليها فترات هدوء طويلة. والموقع الذي يعتمد على إنسان للرد على كل رسالة يكون بطيئًا في الذروة أو عاطلًا في بقية العام. والفرق الثالث أن المدرسة تملك قدرًا كبيرًا من المواد المنشورة التي يجب أن تبقى دقيقة، ومنها المناهج والملفات الشخصية للكوادر التعليمية وسياسات التقويم وبنى الرسوم ومسارات النقل. وكثير من ذلك مكرر في الموقع وفي دليل مطبوع وفي مجموعة من الأدوات الداخلية تتباعد عن بعضها. وهذه مشكلة محتوى، وهنا تتأهلّ طبقة الذكاء الاصطناعي. لا باختراع المحتوى، بل بجعل المحتوى المعتمد قابلًا للعثور عليه وقابلًا للإجابة عنه أينما جاء السؤال.'

  const capabilitiesHeadingEn = 'What we build into the site'
  const capabilitiesHeadingAr = 'ماذا نُدمج في الموقع'

  const capabilitiesEn = [
    {
      title: 'An admissions assistant that answers in both languages',
      body: 'An assistant trained on your own approved material, handling the questions that arrive every admissions season in Arabic and English: curriculum, age groups, timings, and what to bring to registration. Anything about a specific child or a place offer goes to a person.',
    },
    {
      title: 'One admissions calendar, not three',
      body: 'Registration dates, open days, term dates, and deadlines published as structured pages that the assistant reads from, so a parent never receives a date from a source that contradicts the admissions office.',
    },
    {
      title: 'A parent portal that removes the repeat questions',
      body: 'A structured area for announcements, forms, class information, and documents, with an assistant that answers the recurring questions about attendance, medical notes, supply lists, and deadlines before the office answers them one reply at a time.',
    },
    {
      title: 'Programme and curriculum pages that stay current',
      body: 'Each programme, grade level, and extracurricular activity published as a page your own team can update, so a curriculum change becomes a content edit rather than a rebuild.',
    },
    {
      title: 'Arabic and English parity',
      body: 'Every page, programme, and enquiry path available in both languages with full right-to-left support, because a parent who reads in one language should not have to switch languages to find out what they need.',
    },
    {
      title: 'Private, controlled publishing',
      body: 'Everything published on the site is written, reviewed, and approved by your team. The assistant works from that approved material, and it is configured with a written boundary of what it may and may not answer.',
    },
  ]

  const capabilitiesAr = [
    {
      title: 'مساعد قبول يجيب باللغتين',
      body: 'مساعد مُدرَّب على موادّكم المعتمدة، يعالج الأسئلة التي تصل في كل موسم قبول بالعربية والإنجليزية: المنهج والفئات العمرية وأوقات الدراسة وما يُحضره ولي الأمر عند التسجيل. ويُحوَّل كل ما يخص طفلًا بعينه أو عرض مقعد إلى شخص.',
    },
    {
      title: 'تقويم قبول واحد لا ثلاثة',
      body: 'تواريخ التسجيل والأيام المفتوحة وتواريخ الفصول والمهل النهائية منشورة كصفحات مهيكلة يقرأ منها المساعد، فلا يحصل ولي الأمر على تاريخ من مصدر يناقض مكتب القبول.',
    },
    {
      title: 'بوابة لولي الأمر تُنهي الأسئلة المتكررة',
      body: 'منطقة مهيكلة للإعلانات والنماذج ومعلومات الصفوف والمستندات، مع مساعد يجيب عن الأسئلة المتكررة حول الحضور والملاحظات الطبية وقوائم الأدوات والمهل قبل أن يجيب عنها المكتب رسالةً رسالة.',
    },
    {
      title: 'صفحات البرامج والمناهج تبقى محدّثة',
      body: 'كل برنامج أو صف دراسي أو نشاط لاصري منشور كصفحة يستطيع فريقكم تحديثها، فيكون تعديل المنهج تعديلًا في المحتوى لا إعادة بناء للموقع.',
    },
    {
      title: 'تكافؤ عربي وإنجليزي',
      body: 'كل صفحة وبرامج ومسار استفسار متاح باللغتين مع دعم كامل للـ RTL، لأن ولي الأمر الذي يقرأ بلغة واحدة لا ينبغي أن يضطر إلى تبديل اللغات ليعرف ما يحتاجه.',
    },
    {
      title: 'نشر خاص تحت السيطرة',
      body: 'كل ما يُنشر على الموقع يكتبه فريقكم ويراجعه ويعتمده. ويعمل المساعد على هذه المادة المعتمدة، ويُعدّ بحدّ مكتوب لما يمكنه الإجابة عنه وما لا يمكن.',
    },
  ]

  const fitHeadingEn = 'Who this is built for'
  const fitHeadingAr = 'لمن نبني هذا الحل'

  const fitEn =
    'We build these sites for private schools and bilingual schools, for education groups operating several campuses, for training institutes, and for the small independent school that has outgrown a social media page but does not have a web team. The strongest fit is the school whose enquiries have grown past what a phone and a messaging group can absorb. You can see it in the pattern: the same question answered by a different person each time it arrives, two different answers about the same registration date, and a member of staff spending part of every day resending information that already exists somewhere. We also build for schools preparing for an international curriculum or a bilingual programme, where parents need to read the same material in Arabic and English, and where the site has to carry both languages without either one being an afterthought.'
  const fitAr =
    'نبني هذه المواقع للمدارس الخاصة والمدارس ثنائية اللغة، ولمجموعات التعليم التي تدير عدة مبانٍ، ولمعاهد التدريب، وللمدرسة المستقلة الصغيرة التي تجاوزت صفحة التواصل الاجتماعي لكنها لا تملك فريق ويب. وأقوى حالة مناسبة هي المدرسة التي تجاوزت استفساراتها ما يستطيع الهاتف ومجموعة المراسلة استيعابه. ويظهر ذلك في النمط: سؤال واحد يُجاب عنه شخص مختلف في كل مرة، وإجابةان مختلفتان عن تاريخ التسجيل نفسه، وموظف يقضي جزءًا من يومه في إعادة إرسال معلومة موجودة أصلًا في مكان ما. نبني أيضًا للمدارس التي تستعد لمنهج دولي أو برنامج ثنائي اللغة، حيث يحتاج أولياء الأمور إلى قراءة المادة نفسها بالعربية والإنجليزية، وحيث يجب أن يحمل الموقع اللغتين دون أن تكون إحداهما إضافة متأخرة.'

  const processHeadingEn = 'How a build like this runs'
  const processHeadingAr = 'كيف يسير بناء كهذا'

  const processEn = [
    {
      step: 'Content and enquiry review',
      body: 'We go through your handbook, programme pages, past enquiries, and the questions your office actually answers, then map what parents ask against what the site currently publishes.',
    },
    {
      step: 'Structure and information architecture',
      body: 'We design the site map around the two audiences, prospective parents and current parents, and agree what the assistant may answer before anything is built.',
    },
    {
      step: 'Design and build',
      body: 'A bilingual design system and a fast, mobile-first build, because most parents reach a school site from a phone, and because the site has to load properly on the connections people actually have.',
    },
    {
      step: 'Assistant training and integrations',
      body: 'The assistant is trained on your approved material and connected to the channels enquiries arrive on: the site form, WhatsApp, email, or the phone line your office answers.',
    },
    {
      step: 'Launch and seasonal maintenance',
      body: 'We launch with monitoring in place, review the first enquiries and answers, and keep the calendar, programmes, and assistant responses current through the admissions season.',
    },
  ]
  const processAr = [
    {
      step: 'مراجعة المحتوى والاستفسارات',
      body: 'نراجع دليل المدرسة وصفحات البرامج والاستفسارات السابقة والأسئلة التي يجيب عنها مكتبكم فعلًا، ثم نقابل ما يسأله أولياء الأمور إلى ما ينشره الموقع حاليًا.',
    },
    {
      step: 'الهيكلة وهندسة المعلومات',
      body: 'نصمم خريطة الموقع حول الجمهورين، أولياء الأمور المحتملين وأولياء الأمور القائمين، ونتفق على ما يمكن للمساعد الإجابة عنه قبل بناء أي شيء.',
    },
    {
      step: 'التصميم والبناء',
      body: 'نظام تصميم ثنائي اللغة وبنية سريعة تُبنى أولًا للهاتف، لأن معظم أولياء الأمور يصلون إلى موقع المدرسة من الهاتف، ولأن الموقع يجب أن يعمل على الاتصالات التي يستخدمها الناس فعلًا.',
    },
    {
      step: 'تدريب المساعد والتكاملات',
      body: 'يُدرَّب المساعد على موادّكم المعتمدة ويُربط القنوات التي تصل الاستفسارات عبرها: نموذج الموقع أو واتساب أو البريد أو خط الهاتف الذي يرد عليه مكتبكم.',
    },
    {
      step: 'الإطلاق والصيانة الموسمية',
      body: 'نُطلق الموقع مع المراقبة، ونراجع أول الاستفسارات والإجابات، ونُبقي التقويم والبرامج وإجابات المساعد محدّثة خلال موسم القبول.',
    },
  ]

  const stackHeadingEn = 'How it sits in the daily work of the school'
  const stackHeadingAr = 'كيف يتموضع في العمل اليومي للمدرسة'

  const stackEn =
    'The site does not sit apart from the way the school already communicates. It becomes the front of it. The administration team keeps control of what parents read. The admissions calendar, programme pages, announcements, and fee information stay content your team updates and approves, with a record of what changed and when. The assistant layer is configured rather than improvised, so the question answered on Monday evening is answered the same way on Thursday morning, and anything involving a specific child, a medical matter, or a place offer is handed to a person with the context attached. Where the school already keeps its information, whether that is a management system, a shared drive, or a spreadsheet of enrolments, we connect to it rather than asking anyone to maintain a second version. And the same architecture scales. A single-programme site for an international or bilingual track can launch on its own when the school wants to enrol a specific cohort without rebuilding the main site.'
  const stackAr =
    'لا يقف الموقع بمعزل عن الطريقة التي تتواصل بها المدرسة اليوم، بل يصبح واجهته الأمامية. يبقى فريق الإدارة ماسكًا بما يقرأه أولياء الأمور. فيبقى تقويم القبول وصفحات البرامج والإعلانات ومعلومات الرسوم محتوى يحدّثه فريقكم ويعتمده، مع سجل لما تغيّر ومتى. وتُضبط طبقة المساعد ولا تُبتكر ارتجالًا، فالسؤال الذي يُجاب عنه مساء الاثنين يُجاب بالطريقة نفسها صباح الخميس، وأي شيء يخص طفلًا بعينه أو مسألة طبية أو عرض مقعد يُحوَّل إلى شخص مع السياق مرفقًا. وإذا كانت المدرسة تحتفظ بمعلوماتها بالفعل، سواء كان ذلك نظام إدارة أو مجلدًا مشتركًا أو جدول بيانات للقيد، نتكامل معه بدل أن نطلب من أحد صيانة نسخة ثانية. وتُقاس نفس الهندسة. فيمكن إطلاق موقع لبرنامج واحد، سواء كان مسارًا دوليًا أو ثنائي اللغة، منفردًا حين تريد المدرسة فتح باب التسجيل لفوج بعينه دون إعادة بناء الموقع الرئيسي.'

  const faqData = [
    {
      qEn: 'Will an AI assistant be appropriate for a school website?',
      aEn: 'Yes. It handles the informational questions that arrive repeatedly, drawn from your own approved material, in the language the question was written in. Anything involving a specific child, a medical detail, a complaint, or a place offer is routed to a person, and that boundary is written down before launch rather than improvised.',
      qAr: 'هل يناسب المساعد الذكي موقع مدرسة؟',
      aAr: 'نعم. يتعامل مع الأسئلة المعلوماتية التي تتكرر وتصل من موادّكم المعتمدة، بلغة الاستفسار الذي كُتب به. ويُحوَّل كل ما يخص طفلًا بعينه أو تفصيلًا طبيًا أو شكوى أو عرض مقعد إلى شخص، ويُعدّ هذا الحدّ مكتوبًا قبل الإطلاق لا ارتجالًا.',
    },
    {
      qEn: 'How do you handle the admissions season when enquiries spike?',
      aEn: 'The recurring questions are answered by the assistant while the season is open, so the volume does not depend on how many people are in the office that day. Anything specific to an application, and anything a parent asks twice because the answer was unclear, reaches a person.',
      qAr: 'كيف تتعاملون مع موسم القبول حين تتضاعف الاستفسارات؟',
      aAr: 'يجيب المساعد عن الأسئلة المتكررة طوال فترة فتح التسجيل، فلا يتوقف حجم الاستفسارات على عدد من في المكتب في ذلك اليوم. ويصل إلى شخص كل ما يخص طلبًا بعينه، وكل ما يسأله ولي الأمر مرتين بسبب غموض الإجابة.',
    },
    {
      qEn: 'Can parents see individual student information?',
      aEn: 'Not through the public site. The assistant answers general questions only and holds no student records. Anything specific to a child goes through a login or to the office, and we design that boundary as part of the build rather than adding it afterwards.',
      qAr: 'هل يستطيع أولياء الأمور رؤية معلومات الطالب الفردي؟',
      aAr: 'ليس عبر الموقع العام. يجيب المساعد عن الأسئلة العامة فقط ولا يحتفظ بسجلات طلاب. وكل ما يخص طفلًا بعينه يمر عبر تسجيل دخول أو عبر المكتب، ونصمم هذا الحد ضمن البناء لا نضيفه بعد ذلك.',
    },
    {
      qEn: 'Does the site work in Arabic and English equally?',
      aEn: 'Yes. Every page, programme, and enquiry path is available in both languages with full right-to-left support, and the assistant answers in whichever language the enquiry was written in. Neither version is an afterthought added later.',
      qAr: 'هل يعمل الموقع بالعربية والإنجليزية بالتساوي؟',
      aAr: 'نعم. كل صفحة وبرامج ومسار استفسار متاح باللغتين مع دعم كامل للـ RTL، والمساعد يجيب بلغة الاستفسار الذي كُتب به. ولا تُعدّ أي من النسختين إضافة متأخرة.',
    },
    {
      qEn: 'Who owns the content and the assistant once it is live?',
      aEn: 'You do. The content lives in a system your own team can operate after handover, and the assistant is configured against that content rather than rebuilt each time something changes. We hand over the structure, the training material, and the operating instructions.',
      qAr: 'من يملك المحتوى والمساعد بعد الإطلاق؟',
      aAr: 'أنتم. يعيش المحتوى في نظام يستطيع فريقكم تشغيله بعد التسليم، ويُضبط المساعد على هذا المحتوى بدل أن يُعاد بناؤه في كل مرة يتغير فيها شيء. ونسلّمكم البنية ومادة التدريب وتعليمات التشغيل.',
    },
  ]

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkDigital = isArabic ? 'المنصات الرقمية' : 'digital platforms'
  const linkWebsites = isArabic ? 'بناء مواقع الأعمال' : 'business website development'
  const linkAI = isArabic ? 'المساعدون الذكياء والأتمتة' : 'AI assistants and automation'
  const linkPlatforms = isArabic ? 'بناء منصات الأعمال' : 'business platform development'
  const linkClinics = isArabic ? 'مواقع الذكاء الاصطناعي للعيادات' : 'AI websites for clinics'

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

      {/* What makes a school website different */}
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

      {/* Who it is built for */}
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
