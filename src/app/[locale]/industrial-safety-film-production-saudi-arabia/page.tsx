import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'industrial-safety-film-production-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'إنتاج أفلام السلامة والصناعة في السعودية | بريمييرا لايف'
    : 'Industrial and Safety Film Production | Premiera Live'
  const description = isArabic
    ? 'إنتاج أفلام السلامة والتعريف الصناعي في السعودية — محتوى تدريب عملي يُصوَّر في موقع العمل نفسه بالعربية والإنجليزية.'
    : 'Industrial and safety film production in Saudi Arabia — practical training content filmed on your own site, in Arabic and English.'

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
    robots: { index: true, follow: true },
  }
}

export default async function IndustrialSafetyFilmPage({ params }: Props): Promise<React.ReactElement> {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'إنتاج أفلام السلامة والصناعة' : 'Industrial and Safety Films'

  const h1En = 'Industrial and Safety Film Production in Saudi Arabia'
  const h1Ar = 'إنتاج أفلام السلامة والصناعة في السعودية'

  const heroEn =
    'Safety training is the content most likely to be watched by someone who does not want to be there. That is the condition it has to work under, and it changes how it is made. A worker arriving on a site for the first time has already decided the video is going to be boring and that the important part is the certificate at the end. They are partly right, and a safety film that behaves like an induction slideshow proves it. What works instead is filmed where the work happens, in the actual corridor, on the actual equipment, in the actual light, with the actual noise in the background — because a person who has seen their own workplace on screen recognises the place and starts paying attention before anyone has said anything important. Premiera Live produces industrial and safety films for Saudi companies — construction, contracting, manufacturing, logistics, utilities, and the industrial suppliers who serve them. Every film is produced to be shown to the crew and the new starter, to the safety officer who has to sign it off, and to the client whose site it was filmed in. We shoot with cinema equipment and our own team, we work with the safety team rather than around them, and we deliver in Arabic and English because most Saudi industrial sites run both languages in the same shift.'
  const heroAr =
    'تدريب السلامة هو المحتوى الأكثر احتمالًا أن يشاهده من لا يريد أن يكون هناك. هذه هي الظروف التي يجب أن يعمل فيها، وهي تغيّر طريقة صنعه. فالعامل الذي يصل إلى الموقع للمرة الأولى يكون قد قرر مسبقًا أن الفيديو ممل وأن المهم هو الشهادة في النهاية. وهو محق في جزء منه، وفيلم السلامة الذي يسلك كعرض تقديمي ممل يثبت له ذلك. ما ينجح بدلًا من ذلك هو ما يُصوَّر حيث يجري العمل — في الممر الفعلي، وعلى المعدات الفعلية، وبالإضاءة الفعلية، وبالضجيج الفعلي في الخلفية — لأن من رآه مكان عمله على الشاشة يتعرف على المكان ويبدأ في الانتباه قبل أن ينطق أحد بكلمة مهمة. تنتج بريمييرا لايف أفلام السلامة والصناعة للشركات السعودية — الإنشاءات والمقاولات والتصنيع والخدمات اللوجستية والمرافق وموردي الصناعة الذين يخدمونهم. كل فيلم يُنتج ليُعرض على الطاقم والعامل الجديد، وعلى مسؤول السلامة الذي يجب أن يعتمد عليه، وعلى العميل الذي صُوّر موقعه. نصوّر بمعدات سينمائية بطاقمنا الخاص، ونعمل مع فريق السلامة لا حوله، ونسلّم بالعربية والإنجليزية لأن معظم المواقع الصناعية السعودية تعمل باللغتين في الوردية نفسها.'

  const whyHeadingEn = 'Why safety content behaves differently from every other film'
  const whyHeadingAr = 'لماذا يختلف محتوى السلامة عن كل فيلم آخر'

  const whyEn =
    'Most corporate film is watched by people who chose to watch it. Safety film is watched by people who were told to. That single difference cascades into every decision downstream. There is no appetite for an opening title sequence, because the crew has already decided how long this will take and they are counting. There is no room for a metaphor, because a metaphor needs a second of recognition and recognition is the thing a tired worker does not have. A line read at the pace of a commercial announcement sounds like a commercial announcement, and it gets tuned out within seconds. What works is closer to how people actually learn a procedure: watch somebody competent do it, watch it again from a different angle, and see the mistake that happens when it is done the wrong way. So the film is built around demonstration rather than narration, and the narration that remains is short, specific, and placed where the viewer has just seen why the instruction matters. The second thing that changes is who signs the film off. It is not only the marketing department. It is the safety officer, the site supervisor, and often the client’s own compliance function, because the film is going to be used as part of a real induction and it has to be defensible as evidence that the procedure was communicated. That is why we work with the safety team from the first conversation rather than delivering a finished film for approval at the end. The third difference is that safety content has a shelf life and a revision cycle. Procedures change, equipment changes, a new process is introduced, and every module has to be re-shot rather than re-edited. Building that revision path into the production from the start — the module structure, the file naming, the delivery format — is what makes the second version cheap instead of a new project.'
  const whyAr =
    'أغلب الأفلام المؤسسية يشاهدها من اختار أن يشاهدها. أما فيلم السلامة فيشاهده من أُجبر على ذلك. وهذا الفرق الواحد ينزل إلى كل قرار بعده. فلا مجال لعنوان افتتاحي، لأن الطاقم قرر مسبقًا كم سيستغرق هذا وهو يعدّ. ولا مجال للاستعارة، فالاستعارة تحتاج ثانية من التعرف والتعرف هو الشيء الذي لا يملكه عامل متعب. وجملة تُقرأ بإيقاع إعلان تجاري تبدو إعلانًا تجاريًا، فيُغلق الصوت في ثوانٍ. وما ينجح أقرب إلى الطريقة التي يتعلم بها الناس إجراءً فعليًا: أن يروا أحدًا كفؤًا ينفّذه، ثم يرونه من زاوية أخرى، ثم يروا الخطأ الذي يحدث عند تنفيذه على نحو خاطئ. لذلك يُبنى الفيلم على التنفيذ لا على السرد، والسرد المتبقي قصير ومحدد وموضع بعد أن يرى المشاهد سبب أهمية التعليم. والأمر الثاني الذي يتغير هو من يعتمد الفيلم. ليس قسم التسويق وحده، بل مسؤول السلامة ومشرف الموقع وكثيرًا وظيفة الامتثال لدى العميل، لأن الفيلم سيُستخدم جزءًا من تعريف فعلي، ويجب أن يكون قابلًا للدفاع عنه دليلًا على أن الإجراء تم 전달ه. لهذا نعمل مع فريق السلامة من المحادثة الأولى لا نسلّم فيلمًا جاهزًا للموافقة في النهاية. والأمر الثالث أن محتوى السلامة له عمر صلاحية ودورة مراجعة. فالإجراءات تتغير، والمعدات تتغير، وعملية جديدة تدخل، وكل وحدة يجب أن تُعاد تصويرها لا أن يُعاد مونتاجها. وبناء مسار المراجعة هذا في الإنتاج من البداية — بنية الوحدات، وتسمية الملفات، وصيغة التسليم — هو ما يجعل النسخة الثانية رخيصة لا مشروعًا جديدًا.'

  const typesHeadingEn = 'What we produce for industrial and safety work'
  const typesHeadingAr = 'ما ننتجه لأعمال الصناعة والسلامة'

  const typesEn = [
    {
      title: 'Site induction and onboarding films',
      body: 'The film a contractor sees on their first morning. Short enough to be watched in full and specific enough to name the actual access route, the actual assembly point, and the actual hazard on this site rather than in general.',
    },
    {
      title: 'Safe work procedure films',
      body: 'A single procedure shot properly — the task, the sequence, the tools, the checks, and the failure mode. Built to sit inside a permit or a work instruction rather than to sit alongside it.',
    },
    {
      title: 'Equipment and machine safety films',
      body: 'Isolation, lockout, guarding, pre-start checks, and the correct state of a machine before it is used. Filmed on the equipment itself, because the point is the model in front of the operator.',
    },
    {
      title: 'Construction and progress documentation',
      body: 'Monthly site progress films for clients, investors, and stakeholders, shot to record the state of the work accurately and to the sequence the project was planned in.',
    },
    {
      title: 'Industrial corporate films',
      body: 'Facility films, plant overviews, and capability pieces for a manufacturer or contractor working across multiple Saudi sites, built to be shown to buyers who will never visit the site.',
    },
    {
      title: 'Multilingual safety campaigns',
      body: 'Awareness films for the wider workforce — road safety, pedestrian separation, emergency response, and the behaviours that are difficult to enforce through signage alone.',
    },
  ]

  const typesAr = [
    {
      title: 'أفلام التعريف بالموقع واستقبال العاملين',
      body: 'الفيلم الذي يشاهده المقاول في صباحه الأول. قصير بما يكفي ليُشاهَد كاملًا، ومحدد بما يكفي ليذكر طريق الدخول الفعلي، ونقطة التجمع الفعلية، والخطر الفعلي في هذا الموقع لا خطرًا عامًا.',
    },
    {
      title: 'أفلام إجراءات العمل الآمن',
      body: 'إجراء واحد مصوَّر على نحو صحيح — المهمة، والتسلسل، والأدوات، والفحوص، ووضع الفشل. يُبنى ليُدمج في تصريح عمل أو تعليمة عمل لا ليُوضع بجانبها.',
    },
    {
      title: 'أفلام سلامة المعدات والآلات',
      body: 'العزل، والقفل، والحواجز، والفحوص قبل التشغيل، والحالة الصحيحة للآلة قبل استخدامها. تُصوَّر على المعدات نفسها، لأن المقصود هو الطراز الموجود أمام المشغّل.',
    },
    {
      title: 'أفلام توثيق الإنشاءات والتقدم',
      body: 'أفلام شهرية توثّق تقدم الموقع للعملاء والمستثمرين وأصحاب المصلحة، تُصوَّر لتسجّل حالة العمل بدقة وإلى التسلسل الذي خطط به المشروع.',
    },
    {
      title: 'الأفلام المؤسسية الصناعية',
      body: 'أفلام المنشآت ونظرة عامة على المصنع وأفلام القدرات لمصنّع أو مقاول يعمل في مواقع سعودية متعددة، تُبنى لتُعرض على مشترين لن يروا الموقع أبدًا.',
    },
    {
      title: 'حملات السلامة متعددة اللغات',
      body: 'أفلام توعية لعمالة المنشأة — السلامة المرورية، وفصل المشاة، والاستجابة للطوارئ، والسلوكيات التي يصعب فرضها باللوحات الإرشادية وحدها.',
    },
  ]

  const processHeadingEn = 'How an industrial safety film gets made'
  const processHeadingAr = 'كيف يُصنع فيلم سلامة صناعي'

  const processEn = [
    {
      step: 'The procedure, not the topic',
      body: 'We start from the specific procedure that has to be communicated, not from the general subject of safety. Which task, which site, which shift, which language, and who signs the film off. A brief that names one procedure produces a film; a brief that names a theme produces a slideshow.',
    },
    {
      step: 'Working with the safety team',
      body: 'Your safety officer and site supervisor are in the process before the cameras arrive — because they know which steps are non-negotiable, which can be filmed, and which must never be demonstrated with a real machine running. We also agree on what the film is not allowed to show.',
    },
    {
      step: 'Access, permissions, and safety on the day',
      body: 'Filming on an operating site is an exercise in permissions: entry routes, escorts, restricted areas, protective equipment, and a shot list cleared against the site’s own activity. We confirm those with the location’s team before the date is fixed, not on the morning.',
    },
    {
      step: 'Filming where the work happens',
      body: 'We shoot in the actual location with the actual equipment, because a film that shows a similar-looking corridor teaches nothing about this corridor. Most of the day is spent waiting for the work to be safe to film — which is exactly the discipline the film is teaching.',
    },
    {
      step: 'Edit, caption, and deliver in both languages',
      body: 'Edit, grade, and sound, then the versions each audience actually needs: subtitled, captioned with burned-in text for the shop floor, and a voice-over version in the language of the crew watching it. Modules are structured so a single one can be replaced without rebuilding the rest.',
    },
    {
      step: 'Built for revision, not for a single launch',
      body: 'We deliver the source files, the module structure, and a delivery format that your team can reuse. When a procedure changes or a machine is replaced, the module is re-shot rather than the whole project restarted.',
    },
  ]

  const processAr = [
    {
      step: 'الإجراء لا الموضوع',
      body: 'نبدأ من الإجراء المحدد الذي يجب 전달ه، لا من الموضوع العام للسلامة. أي مهمة، وأي موقع، وأي وردية، وأي لغة، ومن يعتمد الفيلم. الموجز الذي يسمّي إجراءً واحدًا ينتج فيلمًا، والموجز الذي يسمّي موضوعًا ينتج عرضًا تقديميًا.',
    },
    {
      step: 'العمل مع فريق السلامة',
      body: 'مسؤول السلامة ومشرف الموقع معك في العملية قبل وصول الكاميرات — لأنهما يعرفان أي خطوات غير قابلة للتفاوض، وأيها يمكن تصويره، وأيها لا يجوز أبدًا أن يُنفَّذ أمام آلة تعمل فعلاً. ونتفق أيضًا على ما لا يُسمح للفيلم أن يظهره.',
    },
    {
      step: 'الدخول والتصاريح والسلامة في يوم التصوير',
      body: 'التصوير في موقع يعمل فيه نشاط هو تمرين على الأذونات: مسارات الدخول، والمرافقون، والمناطق المقيّدة، ومعدات الوقاية، وقائمة لقطات مُجازة مقابل نشاط الموقع نفسه. نؤكد ذلك مع فريق الموقع قبل تثبيت التاريخ لا في صباحه.',
    },
    {
      step: 'التصوير حيث يجري العمل',
      body: 'نصوّر في الموقع الفعلي بالمعدات الفعلية، لأن فيلمًا يعرض ممرًا يشبه ممرنا لا يعلّم شيئًا عن هذا الممر. ومعظم اليوم يذهب في انتظار أن يصبح العمل آمنًا للتصوير — وهو بالضبط الانضباط الذي يعلّمه الفيلم.',
    },
    {
      step: 'المونتاج والترجمة والتسليم باللغتين',
      body: 'مونتاج وتلوين وصوت، ثم النسخ التي يحتاجها كل جمهور فعلاً: بترجمة نصية، وبترجمة مكتوبة على الصورة لخط الإنتاج، وبنسخة تعليق صوتي بلغة الطاقم الذي يشاهدها. وتُبنى الوحدات بحيث يمكن استبدال وحدة واحدة دون إعادة بناء الباقي.',
    },
    {
      step: 'مبني للمراجعة لا لإطلاق واحد',
      body: 'نسلّم ملفات المصدر وبنية الوحدات وصيغة تسليم يستطيع فريقك إعادة استخدامها. وحين يتغير إجراء أو تُستبدل آلة، تُعاد تصوير الوحدة لا أن يُعاد المشروع من الصفر.',
    },
  ]

  const deliveryHeadingEn = 'How the film gets used after it is delivered'
  const deliveryHeadingAr = 'كيف يُستخدم الفيلم بعد تسليمه'

  const deliveryEn =
    'A safety film usually starts as a single film and then has to become a library. That is the practical difference between a safety film and a corporate film, and it changes how the production is planned. The induction film plays once per new starter, then the procedure films get pulled up when a specific task comes up, then the awareness campaigns run before a shutdown or a high-traffic period. Each of those uses the same material differently, and each needs a cut that stands on its own without the previous film having been watched. So we plan the set rather than the film — modules that reference each other but do not depend on each other, each with its own titles and its own captions, delivered in a structure that a training coordinator can drop into an existing learning system. Two further things follow from the same reasoning. First, the language split is not a translation task: a safety instruction spoken by a supervisor to a crew in Arabic carries different weight from the same instruction in English, and where both languages are used in one shift, the film needs to be understood by both without the viewer feeling it is watching two different films. Second, safety content is evidence. When a client asks whether a procedure was communicated, the training record is what answers that question, and a film that has been produced as a set of named modules with a clear revision history is far easier to account for than a single file on a shared drive. Because we also build the websites and digital platforms that organisations run, we can put the same library behind a bilingual interface that the training coordinator can publish from — so the film and the platform that distributes it are managed as one piece of work.'
  const deliveryAr =
    'عادةً يبدأ فيلم السلامة فيلمًا واحدًا ثم لا بد أن يصير مكتبة. هذا هو الفرق العملي بين فيلم السلامة والفيلم المؤسسي، وهو يغيّر كيف يُخطط الإنتاج. يُعرض فيلم التعريف مرة لكل عامل جديد، ثم تُسحب أفلام الإجراءات حين تطرأ مهمة محددة، ثم تُشغَّل حملات التوعية قبل توقف مخطط أو في فترة ازدحام. وكل واحد من هذه الاستخدامات يتعامل مع المادة نفسها بطريقة مختلفة، وكل واحد يحتاج نسخة قائمة بذاتها دون أن يكون المشاهد قد شاهد الفيلم السابق. لذلك نخطط المجموعة لا الفيلم — وحدات تشير إلى بعضها ولا تعتمد على بعضها، لكل منها عناوينها وترجماتها الخاصة، وتُسلَّم ببنية يستطيع منسق التدريب إدخالها في نظام تعلّم قائم. ويترتب على المنطق نفسه أمران. الأول أن الفصل بين اللغات ليس مهمة ترجمة: فتعليم سلامة يلقاه مشرف على طاقم بالعربية يحمل وزنًا مختلفًا عن التعليم نفسه بالإنجليزية، وحيث تُستخدم اللغتان في وردية واحدة، يحتاج الفيلم أن يفهمه الاثنان دون أن يشعر المشاهد أنه يشاهد فيلمين مختلفين. والثاني أن محتوى السلامة دليل. فحين يسأل عميل عمّا إذا كان إجراء ما قد تم 전달ه، تكون سجلات التدريب هي ما يجيب عن السؤال، والفيلم الذي أُنتج كمجموعة وحدات مسماة ذات تاريخ مراجعة واضح أسهل بكثير في المحاسبة من ملف واحد على قرص مشترك. ولأننا نبني أيضًا المواقع والمنصات الرقمية التي تعمل بها المؤسسات، يمكننا وضع المكتبة نفسها خلف واجهة ثنائية اللغة ينشر منها منسق التدريب — فيُدار الفيلم والمنصة التي توزعه كقطعة عمل واحدة.'

  const faqData = [
    {
      qEn: 'Do you film inside operating industrial sites?',
      aEn: 'Yes. Filming on a working site is standard for us, and it is planned with your site team rather than imposed on it. Entry routes, escorts, restricted areas, and protective equipment are agreed before the shoot date is fixed, and we shoot only when the activity in frame is safe to film. We also agree in advance on what the film is not allowed to show.',
      qAr: 'هل تصوّرون داخل المواقع الصناعية العاملة؟',
      aAr: 'نعم. والتصوير في موقع عامل فيه نشاط هو أمر معتاد لدينا، ويُخطط مع فريق موقعك لا يُفرض عليك. فتُتفق مسارات الدخول والمرافقون والمناطق المقيّدة ومعدات الوقاية قبل تثبيت يوم التصوير، ولا نصوّر إلا حين يصبح النشاط داخل الإطار آمنًا للتصوير. ونتفق مسبقًا أيضًا على ما لا يُسمح للفيلم أن يظهره.',
    },
    {
      qEn: 'Who approves the film before it is used for induction?',
      aEn: 'Your safety function does, and it should. We write the script against the procedure you already work to, send it for review before we shoot rather than after, and revise it against your comments. The finished film is usually signed off by your safety officer or site supervisor as well as by whoever commissioned it.',
      qAr: 'من يعتمد الفيلم قبل استخدامه في التعريف بالعمال؟',
      aAr: 'وظيفة السلامة لديك هي التي تعتمد، وينبغي أن تعتمد. فنكتب السيناريو وفق الإجراء الذي تعملون به أصلاً، ونرسله للمراجعة قبل التصوير لا بعده، ونعدّله وفق ملاحظاتكم. وعادةً يعتمد الفيلم النهائي مسؤول السلامة أو مشرف الموقع لديكم، إضافة إلى من كلّف بالمشروع.',
    },
    {
      qEn: 'Can the film be delivered in Arabic and English?',
      aEn: 'Yes, and for industrial teams it is normally a requirement rather than an option, because most Saudi sites run both languages in the same shift. We deliver a subtitled version, a version with the captions burned in for shop-floor screens where sound is unreliable, and a voice-over version in the language of the crew watching it. The three versions come from the same edit and the same grade.',
      qAr: 'هل يمكن تسليم الفيلم بالعربية والإنجليزية؟',
      aAr: 'نعم، وللفرق الصناعية هذه عادةً مطلب لا خيار، لأن معظم المواقع السعودية تعمل باللغتين في الوردية نفسها. نسلّم نسخة بترجمة نصية، ونسخة كُتبت فيها الترجمة على الصورة لشاشات خط الإنتاج حيث لا يوثوق بالصوت، ونسخة بتعليق صوتي بلغة الطاقم الذي يشاهدها. والنسخ الثلاث من المونتاج والتلوين نفسه.',
    },
    {
      qEn: 'What happens when a procedure changes and the film is out of date?',
      aEn: 'That is why we deliver in modules with a clear structure rather than as one long file. The module that covers the changed procedure is re-shot and swapped in, and the rest of the library stays valid. We keep the source files and the delivery format in a shape your team can reuse, so a revision is a small job instead of a new production.',
      qAr: 'ماذا يحدث إذا تغيّر إجراء وأصبح الفيلم قديمًا؟',
      aAr: 'هذا هو سبب التسليم على شكل وحدات ببنية واضحة لا كملف طويل واحد. فالوحدة التي تغطي الإجراء المتغير تُعاد تصويرها وتُستبدل، وتبقى بقية المكتبة صالحة. ونحتفظ بملفات المصدر وصيغة التسليم بشكل يستطيع فريقك إعادة استخدامه، لتصبح المراجعة عملًا صغيرًا لا إنتاجًا جديدًا.',
    },
    {
      qEn: 'Do you also shoot progress and documentation films for our projects?',
      aEn: 'Yes. Monthly site progress films, facility overviews, and installation records are produced with the same crew and the same standards as the safety work, so the documentation a client receives is accurate and usable rather than a set of phone clips. We shoot to the sequence the project was planned in, which is what makes the film useful later to anyone who was not on site when it was made.',
      qAr: 'هل تصوّرون أيضًا أفلام التقدم والتوثيق لمشاريعنا؟',
      aAr: 'نعم. تُنتج أفلام التقدم الشهرية للموقع، ونظرات عامة على المنشآت، وسجلات التركيب، بالطاقم نفسه وبالمعايير نفسها التي تُنتج بها أعمال السلامة، فيكون التوثيق الذي يستلمه العميل دقيقًا وقابلًا للاستخدام لا مجموعة مقاطع هاتف. ونصوّر وفق التسلسل الذي خطط به المشروع، وهو ما يجعل الفيلم نافعًا لاحقًا لأي لم يكن في الموقع عند صنعه.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'لنصنع محتوى سلامة يعمل على أرض الموقع.' : 'Let’s Make Safety Content That Works on the Floor.'
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'

  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkTraining = isArabic ? 'إنتاج فيديوهات التدريب' : 'training video production'
  const linkCorporate = isArabic ? 'إنتاج الأفلام المؤسسية' : 'corporate film production'
  const linkCommercial = isArabic ? 'الأفلام الإعلانية' : 'commercial film production'
  const linkDocumentary = isArabic ? 'إنتاج الأفلام الوثائقية' : 'documentary production'
  const linkLocation = isArabic ? 'كيف تجهّز موقعك لتصوير فيلم' : 'prepare a film shoot location'
  const linkDammam = isArabic ? 'إنتاج الأفلام في الدمام' : 'film production in Dammam'
  const linkJubail = isArabic ? 'إنتاج الأفلام في الجبيل' : 'film production in Jubail'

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
              { '@type': 'ListItem', name: 'Home', item: `${DOMAIN}/${locale}`, position: 1 },
              { '@type': 'ListItem', name: isArabic ? 'إنتاج الأفلام' : 'Film Production', item: `${DOMAIN}/${locale}/film-production-company-saudi-arabia`, position: 2 },
              { '@type': 'ListItem', name: cornerLabel, item: `${DOMAIN}/${locale}/${PATH}`, position: 3 },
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
            serviceType: 'Industrial and Safety Film Production',
            name: isArabic ? 'إنتاج أفلام السلامة والصناعة | بريمييرا لايف' : 'Industrial and Safety Film Production | Premiera Live',
            description: isArabic
              ? 'إنتاج أفلام السلامة والتعريف الصناعي في السعودية — محتوى تدريب عملي يُصوَّر في موقع العمل بالعربية والإنجليزية.'
              : 'Industrial and safety film production in Saudi Arabia — practical training content filmed on your own site, in Arabic and English.',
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

      {/* Why safety content differs */}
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

      {/* What we produce */}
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

      {/* How an industrial safety film gets made */}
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

      {/* How the film gets used after delivery */}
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
          {faqs.map((item, i) => (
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
                {item.q}
              </p>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--body-sm)',
                color: 'var(--color-text-dim)', lineHeight: 1.7,
              }}>
                {item.a}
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
            href={`/${locale}/training-video-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkTraining}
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
            href={`/${locale}/services/commercial-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkCommercial}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/documentary-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkDocumentary}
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
            href={`/${locale}/film-production-company-dammam`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkDammam}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-jubail`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkJubail}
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
