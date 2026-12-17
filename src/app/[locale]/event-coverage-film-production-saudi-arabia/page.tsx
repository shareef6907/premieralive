import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'event-coverage-film-production-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'تصوير تغطية الفعاليات في السعودية | بريمييرا لايف'
    : 'Event Coverage Filming in Saudi Arabia | Premiera Live'
  const description = isArabic
    ? 'تغطية الفعاليات في السعودية — تصوير بعدة كاميرات، وتوثيق الجلسات، ومونتاج أبرز اللقطات في نفس اليوم. فريق واحد من التخطيط حتى النشر.'
    : 'Event coverage filming in Saudi Arabia — multi-camera capture, session records, and same-day highlight edits. One team from planning to publish.'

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

export default async function EventCoverageFilmProductionPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'تصوير تغطية الفعاليات' : 'Event Coverage Filming'

  const h1En = 'Event Coverage Filming in Saudi Arabia'
  const h1Ar = 'تصوير تغطية الفعاليات في السعودية'

  const heroEn =
    'An event is a live event. Nobody can be in the room and on the stage at the same time, and nobody who was in the room can tell you exactly what it felt like afterwards — they saw it from one angle, at their own speed, while they were also working. Event coverage filming exists to solve that specific problem: it records the thing from more than one point of view so that the version your audience eventually sees actually resembles what happened. Premiera Live covers conferences, exhibitions, product launches, brand activations, opening ceremonies, and corporate gatherings across Saudi Arabia, and the coverage is planned before the doors open rather than improvised once the audience is inside. We arrive with a run-of-show, we know where each speaker stands, and we know which moments the event is actually built around. That preparation is the difference between a recording and coverage. A recording is a camera pointed at a stage. Coverage is a camera at the stage, a camera in the audience, a camera on the crowd reacting to something that was said, a second angle on the panel while the first follows the moderator, and a record of the moments that will be played back to the people who could not attend.'
  const heroAr =
    'الفعالية شيء حيّ. لا أحد يكون في القاعة وعلى المسرح في الوقت نفسه، ولا يستطيع من كان في القاعة أن يصف لك بدقة كيف كانت الفعالية بعد انتهائها — فقد رآها من زاوية واحدة، وبإيقاعه الخاص، وهو يعمل في الوقت ذاته. وُجد تصوير تغطية الفعاليات لحل هذه المشكلة تحديدًا: يسجّل الحدث من أكثر من زاوية واحدة، حتى تكون النسخة التي يشاهدها جمهورك لاحقًا تشبه ما حدث فعلًا. تغطي بريمييرا لايف المؤتمرات والمعارض وإطلاقات المنتجات وتفعيلات العلامات وحفلات الافتتاح والتجمّعات المؤسسية في مختلف أنحاء السعودية، ويُخطَّط التغطية قبل فتح الأبواب لا ارتجالًا بعد دخول الجمهور. نصل ومعنا جدول زمني مفصّل، ونعرف أين يقف كل متحدث، ونعرف أي اللحظات بُنيت حولها الفعالية. هذا التحضير هو الفرق بين التسجيل والتغطية. التسجيل كاميرا موجّهة إلى مسرح. أما التغطية فكاميرا عند المسرح، وكاميرا في القاعة، وكاميرا على الجمهور وهو يستجيب لما قيل، وزاوية ثانية على الحلقة بينما الأولى تتبع الميسّر، وسجل للحظات ستُعاد إلى من تعذّر حضوره.'

  const whyHeadingEn = 'Why event footage usually disappoints'
  const whyHeadingAr = 'لماذا يخيب ظن الجمهور في لقطات الفعاليات'

  const whyEn =
    'Most disappointing event footage was not filmed badly. It was filmed with the wrong priorities. The camera was left on the stage, so the film shows the speaker for forty minutes and the room for none of it. The sound was captured on the presentation feed rather than on the room, so applause turns into a whisper and a confident question arrives as noise. The edit was assembled the following week from whatever survived the transfer, so the opening that justified the whole event is missing and the applause runs over the first line of the introduction. And the result was published as a single long recording, which is the format that gets skipped. Every one of those failures is a planning failure, not an equipment failure. We fix them by deciding in advance what the film has to prove: that the turnout was strong, that a particular speaker said something worth quoting, that a launch happened, that a new facility opened and people are already using it. That decision determines camera positions, how many operators we need, which moments get dedicated cameras rather than a roaming one, and how the edit is built. It also stops the most common mistake of all, which is covering everything and therefore remembering nothing.'
  const whyAr =
    'لم تُصوَّر معظم اللقطات المُحبطة تصويرًا سيئًا، بل صُوِّرت أولوياتها في غير موضعها. تركت الكاميرا على المسرح، فظهر الحديث أربعين دقيقة والقاعة لم تظهر إطلاقًا. وسُجّل الصوت من تغذية العرض لا من القاعة، فصار التصفيق همسًا والسؤال الواثق ضجيجًا. وجُمع المونتاج في الأسبوع التالي من ما نجا من النقل، فغاب الافتتاح الذي برّر جدارة الفعالية كلها وامتدّ التصفيق فوق أول سطر في التقديم. ونُشر الناتج تسجيلًا طويلًا واحدًا، وهو الشكل الذي يتجاوزه المشاهد. كل واحد من هذه الإخفاقات إخفاق تخطيط لا إخفاق معدات. نعالجها بتحديد مسبقًا ما يجب أن يُثبته الفيلم: أن الإقبال كان قويًا، أو أن متحدثًا بعينه قال شيئًا يستحق الاقتباس، أو أن إطلاقًا قد تم، أو أن منشأة جديدة افتُتحت والناس يستخدمونها بالفعل. هذا القرار يحدد مواضع الكاميرات وعدد المشغّلين، واللحظات التي تستحق كاميرا مخصصة لا كاميرا تجوّل، وكيفية بناء المونتاج. وهو أيضًا يوقف أكثر الأخطاء شيوعًا على الإطلاق، وهو تغطية كل شيء وبالتالي عدم تذكّر شيء.'

  const typesHeadingEn = 'The events we cover'
  const typesHeadingAr = 'الفعاليات التي نغطيها'

  const typesEn = [
    {
      title: 'Conferences and summits',
      body: 'Multi-day programmes with parallel tracks, so the coverage has to follow a schedule rather than a single stage. We capture the plenary sessions for the record and the track highlights for the people who could not be in that room.',
    },
    {
      title: 'Product launches',
      body: 'The moment the product is revealed is the only part that cannot be reshot, so we plan camera positions and lighting around it in advance. We also capture the reaction in the room, because that reaction is usually the most persuasive shot available.',
    },
    {
      title: 'Exhibitions and trade shows',
      body: 'Stand footage, visitor traffic, and the demonstrations happening at the booth. Exhibitions are uncontrolled environments, so we work with a small crew that can move without needing a locked-off position for every shot.',
    },
    {
      title: 'Brand activations',
      body: 'Experiential setups where the content comes from people taking part rather than from a stage. The camera goes where the interaction happens, and the piece is built to show how it felt to be there.',
    },
    {
      title: 'Opening ceremonies and inaugurations',
      body: 'Official openings, ribbon cuttings, and facility inaugurations, where the sequence itself carries meaning. We plan the camera moves around the protocol so the important moments are not missed by a crew that was still finding its position.',
    },
    {
      title: 'Corporate gatherings and galas',
      body: 'Annual gatherings, awards evenings, and formal dinners where the content is as much about the room as the stage. We record the speeches properly and we look for the moments that show the organisation working as one.',
    },
  ]

  const typesAr = [
    {
      title: 'المؤتمرات والقمم',
      body: 'برامج تمتد أيامًا على مسارات متوازية، فتضطر التغطية إلى اتباع جدول لا مسرحًا واحدًا. نسجّل الجلسات العامة سجلًا كاملًا، ونلتقط أبرز المسارات لمن لم يكن في تلك القاعة.',
    },
    {
      title: 'إطلاقات المنتجات',
      body: 'لحظة كشف المنتج هي الجزء الوحيد الذي لا يمكن إعادة تصويره، فنخطط مواضع الكاميرات والإضاءة حولها مسبقًا. ونلتقط استجابة القاعة أيضًا، لأن تلك الاستجابة عادةً هي اللقطة الأكثر إقناعًا.',
    },
    {
      title: 'المعارض التجارية ومعارض المنتجات',
      body: 'لقطات الجناح وحركة الزوّار والعرض التجريبي داخل الجناح. المعارض بيئات غير مضبوطة، فنعمل بطاقم صغير يتحرك دون الحاجة إلى موقع ثابت لكل لقطة.',
    },
    {
      title: 'تفعيلات العلامات',
      body: 'تجارب تفاعلية يأتي فيها المحتوى من المشاركين لا من مسرح. تذهب الكاميرا إلى موضع التفاعل نفسه، وتُبنى القطعة على إحساس الحضور كما عاشه المشاركون.',
    },
    {
      title: 'حفلات الافتتاح',
      body: 'الافتتاحات الرسمية ومراسم قصّ الشريط وإطلاق المنشآت، حيث يحمل التسلسل نفسه معنى. نخطط حركات الكاميرا حول المراسم حتى لا تفوت اللحظات المهمة طاقمًا كان لا يزال يبحث عن موقعه.',
    },
    {
      title: 'التجمّعات المؤسسية والحفلات الرسمية',
      body: 'التجمّعات السنوية وحفلات الجوائز والعشاءات الرسمية التي يكون فيها المحتوى عن القاعة بقدر ما هو عن المسرح. نسجّل الخطب تسجيلًا صحيحًا، ونبحث عن اللحظات التي تُظهر العمل مؤسسيًا.',
    },
  ]

  const processHeadingEn = 'How event coverage is planned'
  const processHeadingAr = 'كيف تُخطَّط تغطية الفعاليات'

  const processEn = [
    {
      step: 'Run-of-show and moment mapping',
      body: 'We take your programme and mark the moments the event is built around — the opening, the reveal, the keynote, the award, the closing. Everything else is covered as it happens, but those moments get planned positions and dedicated cameras.',
    },
    {
      step: 'Venue and technical survey',
      body: 'We look at the room, the light, the power, the internet, and the way sound behaves in that space. Event audio is decided by the room, not by preference, and a venue with hard reflective surfaces needs a different approach from one that does not.',
    },
    {
      step: 'Crew and camera plan',
      body: 'A small event gets two operators. A large multi-stage event gets a director, a switcher, and a wider crew. We agree on who shoots what in advance so two cameras are never pointed at the same thing while an important moment goes uncovered.',
    },
    {
      step: 'Capture day',
      body: 'Sessions recorded properly, room atmosphere covered, and the same-day edit started while the event is still running. If the brief includes same-day social content, highlights are cut during the event and delivered within hours of the finish.',
    },
    {
      step: 'Edit and package',
      body: 'A highlight reel that holds the story, full-length session recordings for the archive, and short vertical cuts for social. The edit follows the moments we mapped, so the opening and the reveal are in the film instead of being trimmed away.',
    },
    {
      step: 'Delivery and reuse',
      body: 'Masters, session recordings, and social cuts, with a written note on what each file contains. Where the material is published on a site or platform we build for you, the event page can carry the film, the schedule, and the registration or enquiry form together.',
    },
  ]

  const processAr = [
    {
      step: 'الجدول الزمني ورسم اللحظات',
      body: 'نأخذ برنامج فعاليتك ونحدّد اللحظات التي بُنيت حولها الفعالية — الافتتاح، والكشف، والكلمة الرئيسية، والجائزة، والختام. أما ما عدا ذلك فيُغطّى فور حدوثه، لكن تلك اللحظات تحصل على مواقع مخطط لها وكاميرات مخصصة.',
    },
    {
      step: 'مسح الموقع والظروف التقنية',
      body: 'ننظر إلى القاعة، والإضاءة، والكهرباء، والإنترنت، وطريقة سلوك الصوت في تلك المساحة. صوت الفعاليات تحدده القاعة لا التفضيل، والقاعة ذات الأسطح الصلبة العاكسة تحتاج معالجة مختلفة عن غيرها.',
    },
    {
      step: 'خطة الطاقم والكاميرات',
      body: 'الفعالية الصغيرة تحصل على مشغّلَين. أما الفعالية الكبيرة متعددة المسارات فتحصل على مخرج وغرفة تحويل وطاقم أوسع. نتفق مسبقًا على من يصوّر ماذا، حتى لا تتوجه كاميرتان إلى الشيء نفسه بينما تمر لحظة مهمة بلا تغطية.',
    },
    {
      step: 'يوم التصوير',
      body: 'تُسجَّل الجلسات تسجيلًا صحيحًا، وتُغطى أجواء القاعة، ويبدأ المونتاج السريع في اليوم نفسه والفعالية ما زالت جارية. وإذا كان المطلوب يشمل محتوى اجتماعي في اليوم نفسه، فتُقتطع أبرز اللقطات أثناء الفعالية وتُسلَّم خلال ساعات من انتهائها.',
    },
    {
      step: 'المونتاج والتغليف',
      body: 'مونتاج أبرز اللقطات الذي يحمل القصة، وتسجيلات كاملة للجلسات لأرشيفك، ومقاطع قصيرة عمودية للنشر الاجتماعي. يتبع المونتاج اللحظات التي رسمناها، فيبقى الافتتاح والكشف داخل الفيلم بدل أن يُقصّفا.',
    },
    {
      step: 'التسليم وإعادة الاستخدام',
      body: 'النسخ الرئيسية وتسجيلات الجلسات ومقاطع النشر الاجتماعي، مع ملف مكتوب يوضّح محتوى كل ملف. وإذا نُشر المحتوى على موقع أو منصة نبنيها لكم، تستطيع صفحة الفعالية أن تجمع الفيلم والجدول ونموذج التسجيل أو الاستفسار في مكان واحد.',
    },
  ]

  const usageHeadingEn = 'What event coverage is used for afterwards'
  const usageHeadingAr = 'أين تُستخدم تغطية الفعاليات بعد انتهائها'

  const usageEn =
    'Event footage usually has to do three jobs at once, and most events are only planned for the first one. The first job is the immediate one: a highlight that goes out while the event is still being talked about, ideally on the same day, because the attention around an event is at its highest in the hours after it ends and falls away quickly. The second job is the sales and recruitment one, because a well-cut event film showing a full room is evidence of scale that a photograph cannot carry, and organisations use it to explain what they do to people who were not in the room. The third job is the archive one: the session recordings, which have a much longer life than the highlight and which are frequently the reason a client comes back. Planning for the first job only means the other two get whatever the edit happened to leave behind, and that is usually a badly assembled highlight reel with the speeches cut to fragments. We plan for all three, because the same coverage session produces them, and the cost of capturing a session properly once is far lower than trying to reconstruct it later. It also matters that the material is usable in the places your audience actually is. A film published only on a channel is watched by the people who already follow that channel. Published on a site, captioned, searchable, and connected to an enquiry form, it reaches the people who were looking for you and never knew the event existed.'
  const usageAr =
    'لابد أن يؤدي لقطات الفعاليات مهمة ثلاث في وقت واحد، ومعظم الفعاليات لا تُخطَّط إلا للمهمة الأولى. المهمة الأولى هي العاجلة: فيلم أبرز يُنشر والفعالية ما زالت موضع حديث، والأفضل في اليوم نفسه، لأن الاهتمام بالفعالية يكون في أعلى مستوياته في الساعات التالية لانتهائها ويتناقص سريعًا بعد ذلك. والمهمة الثانية هي مهمة المبيعات والتوظيف، لأن فيلم فعالية جيد يُظهر قاعة ممتلئة دليلٌ على الحجم لا تحمله صورة واحدة، وتستخدمه المؤسسات لشرح ما تقوم به لمن لم يكن في القاعة. والمهمة الثالثة هي مهمة الأرشيف: تسجيلات الجلسات، ولها عمر أطول بكثير من فيلم أبرز، وكثيرًا ما تكون هي سبب عودة العميل. أما إن خططنا للمهمة الأولى وحدها، فالحصيلتان الآخريان تأخذان ما تبقّى من المونتاج بالصدفة، وهو عادةً فيلم أبرز مُجمّع بعجلة والكلمات مقطعة إلى شذرات. نخطّط للمهام الثلاث، لأن جلسة التغطية نفسها تنتجها، وتكلفة التسجيل الصحيح مرة واحدة أقل بكثير من محاولة إعادة بنائه لاحقًا. ويهم أيضًا أن تكون المواد قابلة للاستخدام في الأماكن التي يوجد فيها جمهورك فعلًا. الفيلم الذي يُنشر على قناة فقط شاهده من يتابع تلك القناة أصلًا. أما إذا نُشر على موقع، بترجمة نصية، وقابلًا للبحث، وموصولًا بنموذج استفسار، فيصل إلى من كان يبحث عنك ولم يعرف أن الفعالية موجودة أصلًا.'

  const faqData = [
    {
      qEn: 'How many cameras do you bring to an event?',
      aEn: 'Standard coverage is two to four cameras depending on the size of the event and how many moments matter. We assess the schedule, the venue, and the key moments during planning and then set the setup, so you are not paying for cameras pointed at an empty corridor while a stage goes uncovered.',
      qAr: 'كم كاميرا تحضرون إلى الفعالية؟',
      aAr: 'التغطية المعيارية باثنتين إلى أربع كاميرات حسب حجم الفعالية وعدد اللحظات المهمة. نقيّم الجدول والمكان واللحظات الرئيسية أثناء التخطيط ثم نحدّد الإعداد، حتى لا تدفع ثمن كاميرات موجّهة إلى ممر خالٍ بينما يبقى مسرح بلا تغطية.',
    },
    {
      qEn: 'Can you deliver highlight content the same day?',
      aEn: 'Yes, when same-day social content is part of the brief. We cut highlights while the event is still running and deliver them within hours of the finish. Standard edited deliverables are typically delivered within one to two days.',
      qAr: 'هل يمكنكم تسليم أبرز اللقطات في اليوم نفسه؟',
      aAr: 'نعم، عندما يكون المحتوى الاجتماعي في اليوم نفسه جزءًا من المطلوب. نقتطع أبرز اللقطات والفعالية ما زالت جارية ونسلّمها خلال ساعات من الانتهاء. أما التسليمات التحريرية المعيارية فتأتي عادة خلال يوم إلى يومين.',
    },
    {
      qEn: 'Do you cover the session recordings as well as the highlights?',
      aEn: 'Yes. A highlight reel and full-length session recordings are different products with different uses, and we capture both in the same session rather than making you book a second crew for the archive. The session recordings are usually the longer-lived asset, and they are frequently the reason clients come back.',
      qAr: 'هل تغطون تسجيلات الجلسات إضافة إلى أبرز اللقطات؟',
      aAr: 'نعم. فيلم أبرز اللقطات وتسجيلات الجلسات الكاملة منتجان مختلفان لهما استخدامان مختلفان، ونلتقطهما في الجلسة نفسها بدل أن تضطر لحجز طاقم ثانٍ من أجل الأرشيف. وتسجيلات الجلسات عادةً هي الأصل الأطول عمرًا، وكثيرًا ما تكون سبب عودة العملاء.',
    },
    {
      qEn: 'Do you handle live streaming at the same time?',
      aEn: 'We do. We offer multi-cam live streaming as a separate service, and it can also be integrated with on-site coverage when you need both a broadcast for people who are not there and a polished film for the people who were.',
      qAr: 'هل تتولون البث المباشر في الوقت نفسه؟',
      aAr: 'نعم. نقدّم البث المباشر متعدد الكاميرات كخدمة منفصلة، ويمكن دمجه مع التغطية في الموقع عندما تحتاج إلى بثّ لمن لم يحضر وإلى فيلم متقن لمن حضر.',
    },
    {
      qEn: 'Do you travel for events outside the main cities?',
      aEn: 'Yes. Our office is in Al Khobar and we cover events across Saudi Arabia — in Riyadh, Jeddah, Dammam, Jubail, and smaller cities when the brief takes us there.',
      qAr: 'هل تسافرون إلى فعاليات خارج المدن الرئيسية؟',
      aAr: 'نعم. مقرنا في الخبر ونغطي الفعاليات في أرجاء المملكة — في الرياض وجدة والدمام والجبيل والمدن الأصغر حين يأخذنا المطلوب إليها.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'لنغطي فعاليتك كما ينبغي.' : "Let's Cover Your Event Properly."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkEventService = isArabic ? 'خدمات تغطية الفعاليات' : 'event coverage services'
  const linkLive = isArabic ? 'البث المباشر متعدد الكاميرات' : 'multi-cam live streaming'
  const linkBroadcast = isArabic ? 'إنتاج البث المباشر للفعاليات' : 'live event broadcast production'
  const linkCorporate = isArabic ? 'إنتاج الأفلام المؤسسية' : 'corporate film production'
  const linkCommercial = isArabic ? 'الأفلام الإعلانية' : 'commercial film production'
  const linkPodcast = isArabic ? 'إنتاج البودكاست' : 'podcast production'
  const linkTraining = isArabic ? 'فيديوهات التدريب' : 'training video production'
  const linkDammam = isArabic ? 'إنتاج الأفلام في الدمام' : 'film production in Dammam'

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
            serviceType: 'Event Coverage Filming',
            name: isArabic ? 'تصوير تغطية الفعاليات | بريمييرا لايف' : 'Event Coverage Filming | Premiera Live',
            description: isArabic
              ? 'تصوير تغطية الفعاليات في السعودية — تصوير بعدة كاميرات وتوثيق الجلسات ومونتاج أبرز اللقطات.'
              : 'Event coverage filming in Saudi Arabia — multi-camera capture, session records, and highlight edits.',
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

      {/* Why event footage usually disappoints */}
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

      {/* The events we cover */}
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

      {/* How event coverage is planned */}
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

      {/* What event coverage is used for afterwards */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? usageHeadingAr : usageHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? usageAr : usageEn}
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
            href={`/${locale}/services/event-coverage-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkEventService}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/multi-cam-live-streaming-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkLive}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/live-event-broadcast-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkBroadcast}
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
            href={`/${locale}/podcast-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPodcast}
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
            href={`/${locale}/film-production-company-dammam`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkDammam}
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
