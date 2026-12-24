import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'documentary-production-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'إنتاج الأفلام الوثائقية في السعودية | بريمييرا لايف'
    : 'Documentary Production in Saudi Arabia | Premiera Live'
  const description = isArabic
    ? 'إنتاج الأفلام الوثائقية في السعودية — بناء السرد، وإخراج المقابلات، وتصوير الحكايات الحقيقية من الرياض وجدة والخبر والدمام.'
    : 'Documentary production in Saudi Arabia — narrative development, real interviews, and true stories filmed in Riyadh, Jeddah, Al Khobar, and Dammam.'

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

export default async function DocumentaryProductionPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'إنتاج الأفلام الوثائقية' : 'Documentary Production'

  const h1En = 'Documentary Production in Saudi Arabia'
  const h1Ar = 'إنتاج الأفلام الوثائقية في السعودية'

  const heroEn =
    'A documentary is the one film that cannot be rescued in the edit. A commercial can be rescued by a good frame. A corporate film can be rescued by a strong structure. But a documentary is built out of the real thing — a person telling their own experience, a place that means something to them, a practice that has survived longer than the company that runs it. If the truth was not captured on the day, it cannot be reconstructed afterwards. That is why documentary production runs on a different discipline from other filming: the story has to be understood before the camera arrives, the people have to be ready to be themselves on camera, and the shoot has to be generous enough to find the moment that the plan could not have predicted. Premiera Live produces documentaries across Saudi Arabia for organisations that need something real on record — an institutional history, a craft, a community, a founder, a place. We work out of Al Khobar and travel across the Kingdom to find the story and shoot it properly.'
  const heroAr =
    'الفيلم الوثائقي هو الفيلم الوحيد الذي لا يمكن إنقاذه في المونتاج. فالإعلان التجاري يمكن إنقاذه بإطار جيد، والفيلم المؤسسي يمكن إنقاذه ببنية محكمة. أما الوثائقي فيُبنى من الحقيقة نفسها — شخص يحكي تجربته، ومكان يعني له شيئًا، وممارسة صمدت أطول من الشركة التي تديرها. وإن لم تُلتقط الحقيقة يوم التصوير فلا يمكن إعادة بنائها بعد ذلك. ولذلك يُعمل إنتاج الأفلام الوثائقية بمنهج مختلف عن التصوير المعتاد: يجب أن تُفهم القصة قبل وصول الكاميرا، وأن يكون الناس مستعدين لأن يكونوا أنفسهم أمام العدسة، وأن يكون التصوير سخيًا بما يكفي لالتقاط اللحظة التي لم تكن الخطة لتتوقعها. وتُبنى السرديات على هذا الأساس: نبدأ من البحث، ونضع للرواية بنية واضحة قبل التصوير، ثم نمنح الشخص الذي يحكي القصة وقتًا كافيًا ليقول ما لا يقال في الوقائع الرسمية. تنتج بريمييرا لايف أفلامًا وثائقية في أنحاء السعودية للمنظمات التي تحتاج شيئًا حقيقيًا مسجلًا — تاريخًا مؤسسيًا، أو حرفة، أو مجتمعًا، أو مؤسسًا، أو مكانًا. نعمل من الخبر ونتنقل في أنحاء المملكة لنجد القصة ونصوّرها كما ينبغي.'

  const whyHeadingEn = 'Why documentary is a different kind of production'
  const whyHeadingAr = 'لماذا الإنتاج الوثائقي نوع مختلف من الإنتاج'

  const whyEn =
    'The temptation with documentary is to treat it as a polished version of an interview. That produces something watchable and forgettable: a talking head on a clean background, a sequence of answers cut to order, a subject who performs rather than speaks. Real documentary work goes the other way. The research comes first, and it is heavier than it looks — reading what has been written about the subject, finding the people who were there, understanding what the organisation actually does and what the conflict or the change actually was. Then the story is structured, not merely assembled: what the audience needs to know first, what has to be held back, where the turn sits. On set, the shot that matters is usually the one nobody planned. A craftsman corrects a junior without being asked. A customer explains a decision that contradicts what the company said in an interview. The crew has to be quiet enough, patient enough, and present enough to catch it, and the edit has to be built to accommodate it. Finally, a documentary carries a duty the other formats do not. It shows real people, often identified by name, saying things they did not expect to say on record. The consent, the accuracy, and the right of reply are not optional courtesies in this format; they are how the format stays credible.'
  const whyAr =
    'الإغراء في الوثائقي أن نتعامل معه كنسخة مصقولة من مقابلة. ينتج عن ذلك شيء قابل للمشاهدة وسهل النسيان: رأس متحدث أمام خلفية نظيفة، ومتتالية من الإجابات مرتبة، وشخص يؤدي دوره بدل أن يتكلم. أما العمل الوثائقي الحقيقي فيسير في الاتجاه المعاكس. البحث يأتي أولًا، وهو أثقل مما يبدو — قراءة ما كُتب عن الموضوع، وإيجاد من كانوا حاضرين، وفهم ما تفعله المؤسسة فعليًا وما كان الصراع أو التغيير الحقيقي. ثم تُبنى السردية لا تُجمَّع فحسب: ما الذي يحتاج المشاهد أن يعرفه أولًا، وما الذي يجب أن يُؤجَّل، وأين يقع المنعطف، وكيف تنتهي القصة. وفي موقع التصوير، اللقطة المهمة غالبًا هي التي لمخطّط لها. حرفي يصحّح تلميذًا من تلقاء نفسه، أو عميل يشرح قرارًا يخالف ما قالته الشركة في المقابلة، أو مسؤول يروي تجربة لا تظهر في أي تقرير. يجب أن يكون الطاقم هادئًا بما يكفي وصبورًا بما يكفي وحاضرًا بما يكفي لالتقاط ذلك، وأن يُبنى المونتاج لاستيعابه. وأخيرًا، يحمل الوثائقي التزامًا لا تحمله الأشكال الأخرى. فهو يُظهر أشخاصًا حقيقيين، معروفين بأسمائهم في الغالب، يقولون أشياء لم يتوقعوا قولها على السجل. والموافقة والدقة وحق الرد ليست مجاملات اختيارية في هذا الشكل، بل هي ما يحافظ على مصداقية هذا الشكل. لأن جمهور الفيلم الوثائقي لا يصدّق ما تقوله المؤسسة عن نفسها، بل يصدّق ما يراه بعينه.'

  const typesHeadingEn = 'The documentaries we produce'
  const typesHeadingAr = 'الأفلام الوثائقية التي ننتجها'

  const typesEn = [
    {
      title: 'Institutional and heritage documentaries',
      body: 'The story of an organisation that has outlived several generations of its own management — how it began, who built it, what it stood for when it was hard. Built from archives, old photographs, family material, and interviews with the people who were actually there.',
    },
    {
      title: 'Craft and industry documentaries',
      body: 'The hands behind a sector: a craft that predates the industry it now feeds. Filmed in working environments rather than studios, with the practitioners doing the thing while they explain it, because the doing is the evidence.',
    },
    {
      title: 'Founder and leadership stories',
      body: 'The personal account of a founder or an executive, told in their own words and with the detail that only they hold. Structured as a narrative rather than an interview sequence, so it holds an audience past the first answer.',
    },
    {
      title: 'Community and social documentaries',
      body: 'Neighbourhoods, diasporas, charitable programmes, and the people running them without cameras in their lives. Sensitive access, informed consent, and a story that treats its subjects as people rather than as material.',
    },
    {
      title: 'Brand documentary films',
      body: 'A company film that tells the truth about the company instead of claiming for it. The result is slower and quieter than a corporate film, and it is the format that survives scrutiny from staff, clients, and the public alike.',
    },
    {
      title: 'Short-form documentary series',
      body: 'A single subject developed across several connected episodes rather than one long piece — for streaming platforms, for internal use across a group of sites, and for release as individual chapters.',
    },
    {
      title: 'Archive-led documentaries',
      body: 'Stories built from material that already exists: recorded footage, photographs, letters, and tape, cleaned up and woven into the present-day filming. Useful for organisations with a buried past they have never told properly.',
    },
    {
      title: 'Documentaries with a social or public message',
      body: 'Content for campaigns, schools, and public programmes, where the aim is not a commercial outcome but a shift in understanding — which changes how a story is framed, paced, and finished.',
    },
  ]

  const typesAr = [
    {
      title: 'أفلام وثائقية مؤسسية وتراثية',
      body: 'قصة منظمة سبت أجيالًا من إدارتها — كيف بدأت، ومن بناها، وماذا مثلت حين كان الأمر صعبًا. تُبنى من الأرشيف والصور القديمة والمواد العائلية ومقابلات مع من كانوا حاضرين فعلًا، فتُستخدم المادة القديمة دليلًا على ما جرى لا زينةً للمشهد.',
    },
    {
      title: 'أفلام وثائقية عن الحرف والقطاعات',
      body: 'الأيدي خلف قطاع ما: حرفة سبقت الصناعة التي تغذّيها اليوم. تُصوَّر في بيئات العمل لا في الاستوديو، ومع الممارسين يؤدون عملهم وهم يشرحونه، لأن الأداء نفسه هو الدليل. ولا ينتهي التصوير عند نهاية الدوام، إذ تُلتقط التفاصيل التي تظهر في لحظات العمل الهادئة.',
    },
    {
      title: 'قصص المؤسسين والقيادات',
      body: 'الحساب الشخصي لمؤسس أو مسؤول تنفيذي، بلغته هو وبالتفاصيل التي يملكها وحده. يُبنى كسردية لا كمتتالية مقابلات، فيحافظ على الجمهور بعد الإجابة الأولى. ومن المفيد أن يُبنى هذا النوع على الذاكرة قبل السجلات: فحكاية الشخص لنفسه أصدق حين يُترك بلا ترتيب.',
    },
    {
      title: 'أفلام وثائقية مجتمعية واجتماعية',
      body: 'الأحياء والجاليات والبرامج الخيرية ومن يديرونها من دون كاميرات في حياتهم. وصول حساس وموافقة مستنيرة وقصة تعامل موادها كالناس لا كخام. ويُحفظ في هذه الصيغة حق السرد: فالوصول إلى هذه المجتمعات يكون ببطء وبوساطة.',
    },
    {
      title: 'أفلام وثائقية للعلامات التجارية',
      body: 'فيلم شركة يروي الحقيقة عن الشركة بدل أن يدّعي لها. النتيجة أبطأ وأهدأ من الفيلم المؤسسي، وهي الصيغة التي تصمد أمام التدقيق من الموظفين والعملاء والجمهور على حد سواء، لأنها لا تبالغ في الوعد.',
    },
    {
      title: 'سلاسل وثائقية قصيرة',
      body: 'موضوع واحد يُطوَّر عبر عدة حلقات مترابطة بدل شريط واحد طويل — لمنصات البث، ولاستخدام داخلي في مجموعة من المواقع، ولنشره فصولًا منفصلة. وتُبنى الحلقات على أساس بحث مشترك، فلا تتكرر نقطة البداية في كل حلقة.',
    },
    {
      title: 'أفلام وثائقية يقودها الأرشيف',
      body: 'قصص مبنية على مادة موجودة أصلًا: تسجيلات مصوّرة وصور وخطابات وأشرطة، تُنظَّف وتُدمج مع التصوير المعاصر. مفيدة للمنظمات التي تملك ماضيًا مدفونًا لم تروه قط، لأنها تمنح المادة القديمة فرصة ثانية للظهور.',
    },
    {
      title: 'أفلام وثائقية برسالة اجتماعية أو عامة',
      body: 'محتوى للحملات والمدارس والبرامج العامة، حيث ليس المقصود نتيجة تجارية بل تغييرًا في الفهم — وهو ما يغيّر طريقة تأطير القصة وإيقاعها ونهايتها. ويُختار المنظور في هذه النماذج بعناية، لأن الفكرة لا تصمد إن عُرضت من خارج القصة.',
    },
  ]

  const processHeadingEn = 'How a documentary is made'
  const processHeadingAr = 'كيف يُصنع الفيلم الوثائقي'

  const processEn = [
    {
      step: 'Research and access',
      body: 'We start by learning the subject and finding the people worth hearing: those who built it, those who disagreed with it, and those it served. This is often the longest part of the job, and it is what makes the difference between a documentary that sounds informed and one that sounds like it was written from a press release.',
    },
    {
      step: 'Story structure and written treatment',
      body: 'Before a camera is booked we agree the shape of the film in writing — where it opens, what it withholds, where the turn is and where it ends. This document is what the edit is built against, and what keeps a long shoot from becoming a shapeless archive.',
    },
    {
      step: 'Access, permissions, and consent',
      body: 'Documentary subjects are real. We handle permissions in advance, explain what a film will be used for, agree what can be shown, and keep a record of it. Filming happens with informed consent, because material obtained without it is not usable and is not defensible.',
    },
    {
      step: 'Interview and observational filming',
      body: 'Two kinds of camera work, interleaved. The interview is filmed to hold attention rather than to flatter: the framing is considered, the lighting is natural, the room is quiet, and the conversation is allowed to run long enough to reach something real. The observational work follows the subject doing the thing rather than describing it.',
    },
    {
      step: 'Archival and graphics integration',
      body: 'Old footage, photographs, documents, and maps are cleaned, corrected for tone and scale, and woven into the present-day material with titles that orient the viewer. The past is used as evidence, not as decoration.',
    },
    {
      step: 'Edit, grade, sound, and delivery',
      body: 'The cut is built against the written treatment, the grade holds skin tones and daylight correctly, and the sound is designed for the languages actually spoken. We deliver the master, the shorter versions, the still frames, and the subtitle files.',
    },
  ]

  const processAr = [
    {
      step: 'البحث والوصول',
      body: 'نبدأ بالتعرّف على الموضوع وإيجاد الأشخاص يستحقون الاستماع إليهم: من بنوه، ومن اختلف معه، ومن خدمهم. غالبًا ما يكون هذا أطول أجزاء العمل، وهو ما يصنع الفرق بين وثائقي يبدو مطّلعًا وآخر يبدو مكتوبًا من بيان صحفي. وتساعدنا هذه المرحلة أيضًا في تقدير عدد أيام التصوير قبل أن نلتزم بها.',
    },
    {
      step: 'بنية السرد والمعالجة المكتوبة',
      body: 'قبل حجز أي كاميرا نتفق على شكل الفيلم كتابةً — أين يبدأ، وما الذي يحجب، وأين يقع المنعطف وأين ينتهي. هذه الوثيقة هي التي يُبنى عليها المونتاج، وهي التي تمنع تصويرًا طويلًا من أن يتحول إلى أرشيف بلا شكل. ومراجعتها مع العميل قبل التصوير توفّر إعادة عمل في مرحلة المونتاج.',
    },
    {
      step: 'الوصول والإذونات والموافقة',
      body: 'موضوعات الوثائقي الحقيقيون. نتعامل مع الإذونات مسبقًا، ونشرح ما سيُستخدم فيه الفيلم، ونتفق على ما يمكن عرضه، ونحتفظ بسجل بذلك. يتم التصوير بموافقة مستنيرة، لأن المادة المحصَّلة دونها غير صالحة للاستخدام وغير قابلة للدفاع عنها. ومنعت الأسماء والتصاريح من التردد بعد التصوير.',
    },
    {
      step: 'تصوير المقابلات والملاحظة',
      body: 'نوعان من التصوير يُداخلان. تُصوَّر المقابلة للاحتفاظ بانتباه المشاهد لا لتجميله: تأطير متأنٍ، وإضاءة طبيعية، وهدوء في المكان، وسؤال يُسمح له بالطول حتى يصل إلى شيء حقيقي. أما العمل الملاحِظ فيتبع الموضوع وهو يؤدي العمل بدل أن يصفه. ويُصوَّر الصوت على مصادر متعددة لأن خللًا واحدًا في التسجيل يُفسد جلسة كاملة.',
    },
    {
      step: 'دمج الأرشيف والرسوم',
      body: 'المادة القديمة من تسجيلات وصور ووثائق وخرائط تُنظَّف وتُصحَّح من حيث الدرجة اللونية والمقياس وتُدمج مع المادة المعاصرة بعناوين توجّه المشاهد. يُستخدم الماضي دليلًا لا زينة. وتُعالَج مشكلات المادة القديمة من حيث الصوت والنسبة قبل إدخالها في المونتاج.',
    },
    {
      step: 'المونتاج والتلوين والصوت والتسليم',
      body: 'يُبنى المونتاج على المعالجة المكتوبة، ويحافظ التلوين على ألوان البشرة وعلى ضوء النهار كما هو، ويُصمَّم الصوت للغات التي تُتحدث فعلًا. نسلّم النسخة النهائية والنسخ الأقصر والصور الثابتة وملفات الترجمة. ويُسلَّم العمل في صيغ مناسبة لكل منصة مع الحفاظ على نسخة رئيسية عالية الجودة.',
    },
  ]

  const deliveryHeadingEn = 'What a documentary leaves you with'
  const deliveryHeadingAr = 'ما يتركه الفيلم الوثائقي وراءه'

  const deliveryEn =
    'A documentary is the longest-lived content a company produces, and that is its real return. A commercial has a campaign cycle. A corporate film gets watched a few times by the people who were in the room. A documentary becomes part of how the organisation is understood — it is shown to new staff, used at conferences, cited in proposals, and revisited years later when the company has changed. Because we also build websites and digital platforms, the same production is designed to be published properly: a documentary page with a player that loads fast, a chapter structure so a visitor can find the section that matters to them, a downloadable press version, and capture for the enquiries that film generates. For clients who need their story preserved rather than promoted, we also deliver the archive: the source files, the transcripts, the still frames, and the research notes. Those are the assets that let a second documentary be made without starting the research from scratch, and the reason a series becomes affordable after the first film.'
  const deliveryAr =
    'الفيلم الوثائقي أطول العمر من المحتوى الذي تنتجه الشركة، وعائده الحقيقي هو بقاؤه. فالإعلان التجاري له دورة حملة تنتهي، والفيلم المؤسسي يُشاهد بضع مرات من قبل من كانوا في القاعة. أما الوثائقي فيصبح جزءًا من فهم الناس للمؤسسة — يُعرض على الموظفين الجدد، ويُستخدم في المؤتمرات، ويُستشهد به في العروض، ويُعاد النظر إليه بعد سنوات عندما تكون الشركة قد تغيّرت. ولأننا نبني المواقع والمنصات الرقمية أيضًا، يُصمَّم الإنتاج نفسه ليُنشر كما يجب: صفحة وثائقية بمشغّل سريع التحميل، وبنية فصول يجد فيها الزائر القسم الذي يعنيه، ونسخة صحفية قابلة للتحميل، ومسار التقاط للاستفسارات التي يولّدها الفيلم. أما العملاء الذين يحتاجون حفظ حكايتهم لا ترويجها، فنسلّم لهم الأرشيف أيضًا: ملفات المصدر والنصوص المكتوبة والصور الثابتة وملاحظات البحث. تلك هي الأصول التي تتيح فيلمًا وثائقيًا ثانيًا دون البدء في البحث من الصفر، وهي ما يجعل إنتاج سلسلة وثائقية ممكنة بعد الفيلم الأول. ومن المفيد أن يُذكر هنا أن الوثائقي جزء من المنظومة الرقمية التي نبنيها، لا منتجًا منفصلًا عنها: فالصفحة والمشغّل والبنية الفصولية والتسجيل كلها مصمَّمة معًا، فيصل المشاهد إلى الفيلم دون أن يضطر إلى البحث عنه في مكان آخر.'

  const faqData = [
    {
      qEn: 'How long does a documentary take to produce?',
      aEn: 'A short documentary of five to fifteen minutes is usually a small number of shoot days, plus research, edit, and approval time. A long-form piece of an hour or more is a different undertaking — it needs a larger interview base, more archive material, and a narrative with enough substance to justify the runtime rather than padding it. We scope the runtime against the story, not against a format.',
      qAr: 'كم يستغرق إنتاج فيلم وثائقي؟',
      aAr: 'الفيلم الوثائقي القصير من خمس إلى خمس عشرة دقيقة يحتاج عادةً عددًا أيام تصوير محدودًا، إضافة إلى وقت البحث والمونتاج والاعتماد. أما العمل الطويل الذي يزيد عن ساعة فهو مشروع مختلف — يحتاج قاعدة أوسع من المقابلات، ومادة أرشيفية أكثر، وسردية ذات جوهر كافٍ يبرر زمن المشاهدة بدل حشوّه. نحدّد المدة وفق القصة لا وفق صيغة جاهزة، ونعرض عليك خطة التصوير بتفصيل قبل الالتزام.',
    },
    {
      qEn: 'Do you work with people who have never been interviewed before?',
      aEn: 'Yes, and directing unscripted contributors is one of the skills this format depends on. We prepare people properly before the camera is on, we explain what the film is for and how it will be used, and we give them time to speak before the formal interview. Many of the strongest moments in a documentary come from the conversation that happens once the formal part is over.',
      qAr: 'هل تعملون مع أشخاص لم يجرّوا مقابلة من قبل؟',
      aAr: 'نعم، وإخراج المشاركين غير المحترفين من المهارات التي يعتمد عليها هذا الشكل. نُهيّئ الناس جيدًا قبل تشغيل الكاميرا، ونشرح ما هذا الفيلم من أجله وكيف سيُستخدم، ونمنحهم وقتًا للحديث قبل المقابلة الرسمية. وكثير من أقوى اللحظات في الوثائقي تأتي من الحديث الذي يحدث بعد انتهاء الجزء الرسمي، حين يخرج الناس من أداء دورهم ويبدأون بالحديث كأنهم يخبرون صديقًا.',
    },
    {
      qEn: 'What if we do not have a story yet?',
      aEn: 'That is the normal starting point. Documentary begins with research, and the research is how the story is found — what the organisation has actually done, what the founder actually said, what the community actually is. A commissioned documentary that has no agreed narrative yet becomes an interview list, and the film is built around what those interviews reveal rather than around a conclusion decided in advance.',
      qAr: 'ماذا لو لم تكن لدينا قصة محددة بعد؟',
      aAr: 'هذه نقطة البداية المعتادة. يبدأ الوثائقي بالبحث، والبحث هو طريقة العثور على القصة — ما الذي فعلته المؤسسة فعلًا، وما الذي قاله المؤسس فعلًا، وما الذي عليه المجتمع فعلًا. الوثائقي الذي يُطلب دون سردية متفق عليها يصبح قائمة مقابلات، فيُبنى الفيلم حول ما تكشفه تلك المقابلات لا حول نتيجة يُتَّفق عليها مسبقًا. وهذا لا يعني أن نبدأ التصوير بلا خطة، بل يعني أن الخطة الأولى قائمة على سؤال أفضل.',
    },
    {
      qEn: 'Can we film at our own sites and offices?',
      aEn: 'Yes, and that is usually where the strongest material is. Working environments tell the truth in a way an office does not, and filming people in the place where they do the work produces footage that cannot be recreated later. We survey the location beforehand for access, power, sound conditions, and what can be rearranged, and we work around the operation of the site rather than through it.',
      qAr: 'هل يمكننا التصوير في مواقعنا ومكاتبنا؟',
      aAr: 'نعم، وعادةً ما تكون هناك أقوى المادة. بيئات العمل تقول الحقيقة بطريقة لا تقولها المكتب، وتصوير الناس في المكان الذي يؤدون فيه عملهم ينتج مادة لا يمكن إعادة إنشائها لاحقًا. ونعاين الموقع مسبقًا من حيث الوصول والكهرباء وظروف الصوت وما يمكن ترتيبه، ونعمل مع سير العمل في الموقع لا ضده. كما ننسّق مع إدارات السلامة والفرق قبل التصوير حتى لا يتعطل العمل بسبب معداتنا.',
    },
    {
      qEn: 'Is the finished documentary published anywhere automatically?',
      aEn: 'No. We deliver the master, the cutdowns, the still frames, and the subtitle files, and we build the web page that presents the film so it is published properly on your own domain rather than relying on a third-party channel. If you want it distributed on external platforms, that is a separate decision about your account on that platform and we leave it to you.',
      qAr: 'هل يُنشر الفيلم الوثائقي النهائي تلقائيًا في أي مكان؟',
      aAr: 'لا. نسلّم النسخة النهائية والنسخ الأقصر والصور الثابتة وملفات الترجمة، ونبني صفحة الويب التي تعرض الفيلم ليُنشر بشكل صحيح على نطاقك أنت بدل الاعتماد على قناة طرف ثالث. وإذا أردت توزيعه على منصات خارجية، فذلك قرار منفصل بشأن حسابك على تلك المنصة ونتركه لك. ويمكننا المساعدة في إعداد نسخة منشورة من الصفحة إن أردت ذلك.',
    },
    {
      qEn: 'Do we need archival material to make a documentary?',
      aEn: 'Not to start, though it often strengthens the film. Old photographs, existing recordings, internal documents, and family material give the documentary something no new filming can replace, and they let earlier periods of the story be shown rather than described. If nothing exists, we build the historical layer from interviews and records instead.',
      qAr: 'هل نحتاج مادة أرشيفية لصنع فيلم وثائقي؟',
      aAr: 'ليس لبدء العمل، وإن كانت تقوّي الفيلم غالبًا. الصور القديمة والتسجيلات القائمة والوثائق الداخلية والمواد العائلية تمنح الوثائقي ما لا يحلّه تصوير جديد أبدًا، وتتيح عرض فترات سابقة من القصة بدل وصفها. وإذا لم توجد مادة، نبني الطبقة التاريخية من المقابلات والسجلات بدلًا من ذلك. ونطلب منكم في البداية أي أرشيف متوفر لديكم، حتى لو كان صورًا ملتقطة بالهاتف أو تسجيلات قديمة، فالأرشيف المتواضع غالبًا أثمن من أرشيف منظم.',
    },
  ]

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkCorporate = isArabic ? 'الأفلام المؤسسية' : 'corporate film production'
  const linkBrief = isArabic ? 'كيف توجّه شركة إنتاج أفلام' : 'how to brief a film production company'
  const linkLocation = isArabic ? 'كيف تجهّز موقعك للتصوير' : 'prepare a film shoot location'
  const linkService = isArabic ? 'إنتاج الأفلام الوثائقية' : 'documentary production service'
  const linkRiyadh = isArabic ? 'إنتاج الأفلام في الرياض' : 'film production in Riyadh'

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

      {/* Service JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Documentary Production',
            name: isArabic ? 'إنتاج الأفلام الوثائقية | بريمييرا لايف' : 'Documentary Production | Premiera Live',
            description: isArabic
              ? 'إنتاج الأفلام الوثائقية في السعودية — بحث وبناء سرد وتصوير مقابلات حقيقية وحكايات موثقة.'
              : 'Documentary production in Saudi Arabia — research, narrative development, real interviews, and documented true stories.',
            provider: {
              '@type': 'Organization',
              name: isArabic ? 'بريمييرا لايف' : 'Premiera Live',
              url: DOMAIN,
            },
            areaServed: {
              '@type': 'Place',
              name: 'Saudi Arabia',
            },
            url: `${DOMAIN}/${locale}/${PATH}`,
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

      {/* Why documentary is a different kind of production */}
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

      {/* The documentaries we produce */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? typesHeadingAr : typesHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? typesAr : typesEn).map((s, i) => (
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

      {/* How a documentary is made */}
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

      {/* What a documentary leaves you with */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? deliveryHeadingAr : deliveryHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? deliveryAr : deliveryEn}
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
            href={`/${locale}/corporate-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkCorporate}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/how-to-brief-a-film-production-company`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkBrief}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/prepare-location-for-film-shoot`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkLocation}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/documentary-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkService}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-riyadh`}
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
