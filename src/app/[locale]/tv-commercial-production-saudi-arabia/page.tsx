import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'tv-commercial-production-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'إنتاج الإعلانات التلفزيونية في السعودية | بريمييرا لايف'
    : 'TV Commercial Production in Saudi Arabia | Premiera Live'
  const description = isArabic
    ? 'إنتاج إعلانات تلفزيونية في السعودية — فكرة وسيناريو وتصوير سينمائي ومونتاج بنسخ جاهزة للتلفزيون والمنصات الرقمية.'
    : 'TV commercial production in Saudi Arabia — concept, script, cinematic shoot, and edits cut for television and digital platforms.'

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

export default async function TvCommercialProductionPage({ params }: Props): Promise<React.ReactElement> {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'إنتاج الإعلانات التلفزيونية' : 'TV Commercial Production'

  const h1En = 'TV Commercial Production in Saudi Arabia'
  const h1Ar = 'إنتاج الإعلانات التلفزيونية في السعودية'

  const heroEn =
    'A television commercial is not a long film trimmed to thirty seconds. It has to hold a viewer who is not looking for it, in a room where the sound is often quieter than the film assumes, and against a remote control that gets picked up the moment the idea stops earning attention. That constraint is the craft. Premiera Live produces TV commercials for Saudi brands — idea, script, casting, shoot, colour, sound, and every cut the campaign needs — with one crew responsible from the first brief to the final file. We shoot on cinema equipment with our own team, finish the grade and the mix in-house, and hand over the broadcast master alongside the versions the rest of the campaign runs on. Whether the spot airs on a national network, a regional channel, a streaming service, or a screen in a mall, the discipline is the same. The first three seconds have to be worth the twenty-seven that follow.'
  const heroAr =
    'الإعلان التلفزيوني ليس فيلمًا طويلًا اقتُطع منه ثلاثون ثانية. عليه أن يشدّ مشاهدًا لا يبحث عنه، في غرفة يكون الصوت فيها أضعف مما يفترضه الفيلم غالبًا، وأمام زر تحكم يُضغط في اللحظة التي تتوقف فيها الفكرة عن كسب الانتباه. هذا القيد هو الحرفة نفسها. تنتج بريمييرا لايف الإعلانات التلفزيونية للعلامات السعودية — الفكرة، والسيناريو، واختيار الممثلين، والتصوير، والتلوين، والصوت، وكل نسخ الحملة — بفريق واحد مسؤول من الموجز الأول حتى الملف الأخير. نصوّر بمعدات سينمائية بطاقمنا الخاص، وننهي التلوين ومزج الصوت داخل الاستوديو، ونسلّم نسخة البث إلى جانب النسخ التي تحتاجها الحملة. سواء عرض الإعلان على شبكة وطنية أو قناة إقليمية أو منصة بث أو شاشة في مركز تجاري، فالانضباط نفسه. أول ثلاث ثوانٍ تستحق السبع والعشرين التالية لها.'

  const whyHeadingEn = 'What a thirty-second slot actually demands'
  const whyHeadingAr = 'ما الذي يتطلبه فاصل الثلاثين ثانية'

  const whyEn =
    'Every decision inside a television commercial is made inside a constraint the audience never sees. The runtime is fixed, so the number of ideas is fixed too. A thirty-second spot has room for one idea and one feeling. A second message does not get diluted; it gets cut. The sound has to work at any volume, because a living room at nine in the evening is not a screening room, and a phone speaker in a shop corridor is even less forgiving. The image has to read in the first second, because a viewer reaches for the remote faster than they reach for patience. The finished spot also has to survive a cut in vertical format for social, a shorter version for pre-roll, and a version in the other language. A campaign that only works in its original format runs once and dies. We plan those versions from the script stage, not after the edit, so the extra cuts come from the same material and read as the same idea rather than as separate films that happen to share a logo. That is the difference between a commercial that was produced and a commercial that was designed.'
  const whyAr =
    'كل قرار داخل الإعلان التلفزيوني يُتخذ ضمن قيد لا يراه الجمهور. المدة ثابتة، ولذلك ثبات عدد الأفكار أيضًا. إعلان من ثلاثين ثانية يتسع لفكرة واحدة وإحساس واحد. أما الفكرة الثانية فلا تضعف بل تُحذف. والصوت يجب أن يعمل عند أي مستوى، فغرفة المعيشة في التاسعة مساءً ليست قاعة عرض، ومكبر الهاتف في ممر محل أقل تسامحًا منه. والصورة يجب أن تُفهم في الثانية الأولى، لأن المشاهد يمد يده إلى الريموت أسرع مما يحتمله صبره. كما أن الإعلان النهائي يجب أن ينجو من نسخة عمودية للمنصات الاجتماعية، ونسخة أقصر تسبق الفيديو، ونسخة بلغة أخرى. والحملة التي لا تعمل إلا في صيغتها الأصلية تُشغَّل مرة واحدة ثم تنتهي. نخطط لهذه النسخ من مرحلة السيناريو لا بعد المونتاج، فتُصنع النسخ الإضافية من المادة نفسها وتُقرأ كفكرة واحدة لا كأفلام منفصلة تشترك في شعار فقط. هذا هو الفرق بين إعلان أُنتج وإعلان صُمِّم.'

  const typesHeadingEn = 'What we produce'
  const typesHeadingAr = 'ما الذي ننتجه'

  const typesEn = [
    {
      title: 'National television spots',
      body: 'Films built for a network slot, delivered to the delivery specification the broadcaster asks for — a clean frame with no visible tape on the edges, correct safe areas, and the loudness level the channel expects.',
    },
    {
      title: 'Regional and local campaigns',
      body: 'The same discipline at a different scale, for a regional channel or a group of local screens where the audience is smaller and the buy is more targeted.',
    },
    {
      title: 'Product and launch films',
      body: 'A launch spot where the product has to carry the idea — so the camera spends its time on how the thing works rather than on slow motion for its own sake.',
    },
    {
      title: 'Brand and image campaigns',
      body: 'A spot with no product to sell and no offer to announce. Its only job is to change what the audience believes about the brand, and that is a harder thing to film than a product.',
    },
    {
      title: 'Commercials with a spokesperson',
      body: 'A presenter-led spot where the person on screen is part of the message. We cast, rehearse, and shoot the performance so it holds in both languages.',
    },
    {
      title: 'Multi-version campaign packages',
      body: 'One shoot, a matched set of cuts: the main film, a shorter version, vertical formats for social, and still frames for outdoor and in-store placement.',
    },
  ]

  const typesAr = [
    {
      title: 'إعلانات التلفزيون الوطنية',
      body: 'أفلام مبنية لتدخل فاصلًا زمنيًا على شبكة، تُسلَّم وفق مواصفات التسليم التي تطلبها القناة — إطار نظيف بلا أشرطة ظاهرة على الأطراف، ومناطق آمنة صحيحة، ومستوى الصوت الذي تعتمده الشبكة.',
    },
    {
      title: 'الحملات الإقليمية والمحلية',
      body: 'الانضباط نفسه على مقياس مختلف، لقناة إقليمية أو لمجموعة شاشات محلية يكون الجمهور فيها أصغر والشراء أكثر تخصيصًا.',
    },
    {
      title: 'أفلام المنتجات والإطلاقات',
      body: 'إعلان إطلاق تحمله الفكرة — فتذهب الكاميرا إلى طريقة عمل المنتج بدلًا من التصوير البطيء وحده.',
    },
    {
      title: 'حملات العلامة والصورة',
      body: 'إعلان لا يبيع منتجًا ولا يعلن عرضًا. مهمته الوحيدة أن تغيّر ما يعتقده الجمهور عن العلامة، وهذه مهمة أصعب من تصوير منتج.',
    },
    {
      title: 'إعلانات بشخصية متحدث',
      body: 'إعلان يقوده مقدم على الشاشة، يكون فيه الشخص جزءًا من الرسالة. نختار الممثلين ونجرّب الأداء معهم ونصوّره بحيث يثبت باللغتين.',
    },
    {
      title: 'حزم حملات متعددة النسخ',
      body: 'يوم تصوير واحد، ومجموعة نسخ متطابقة: الفيلم الرئيسي، ونسخة أقصر، وصيغ عمودية للمنصات الاجتماعية، وصور إطار للاستخدام في الخارج وداخل المتجر.',
    },
  ]

  const processHeadingEn = 'How a commercial gets made'
  const processHeadingAr = 'كيف يُصنع الإعلان'

  const processEn = [
    {
      step: 'The brief behind the brief',
      body: 'We start with the business objective, not the shot list. What has to be true after the spot airs? Who is watching, what do they already believe about the brand, and what single idea would change that? We write that down before anyone talks about locations.',
    },
    {
      step: 'Concept and script',
      body: 'Written for the ear and for the stopwatch. A script that has to be read aloud gets tested out loud, because a line that works on the page can fall flat in a living room. The script arrives with timings that leave room for the silence a good commercial depends on.',
    },
    {
      step: 'Casting and pre-production',
      body: 'Casting, location scouting, wardrobe, and the paper work that lets a shoot happen on schedule — permits, contracts, and clearances agreed before the crew is loaded, so the day is spent filming rather than waiting.',
    },
    {
      step: 'Production day',
      body: 'Cinema cameras, a crew that has worked together before, and a schedule built around light and locations rather than around convenience. Most of the day is spent waiting for the light to be right and the frame to be right — that wait is the work.',
    },
    {
      step: 'Post, grade, and sound',
      body: 'Edit, colour, and sound design finished by the same team that shot it, so the picture is graded for how it was lit and the mix is built for the channels it will run on rather than for a monitor in the edit room.',
    },
    {
      step: 'Versions and delivery',
      body: 'The main film, the shorter cut, the vertical cut, the still frames, and the caption files — all from the same grade and mix, delivered with the broadcast specs the channels require and with the source files kept so a later revision is quick.',
    },
  ]

  const processAr = [
    {
      step: 'الموجز خلف الموجز',
      body: 'نبدأ بهدف العمل لا بقائمة اللقطات. ما الذي يجب أن يتحقق بعد عرض الإعلان؟ من يشاهد، وما الذي يظنّه عن العلامة أصلًا، وما الفكرة الواحدة التي تغيّر ذلك؟ نكتب ذلك قبل أن يتحدث أحد عن المواقع.',
    },
    {
      step: 'الفكرة والسيناريو',
      body: 'يُكتب للأذن ومؤقّت التصوير معًا. فالسيناريو الذي سيُقرأ بصوت مسموع يُختبر منطوقًا، لأن جملة تنجح على الورق قد تسقط في غرفة معيشة. ويصل السيناريو بتوقيتات تترك مجالًا للصمت الذي تعتمد عليه الإعلانات الجيدة.',
    },
    {
      step: 'اختيار الممثلين وما قبل الإنتاج',
      body: 'اختيار الممثلين، ومعاينة المواقع، وتنسيق الأزياء، والأوراق التي تجعل التصوير ممكنًا في موعده — التصاريح والعقود وإخلاءات الاستخدام متفق عليها قبل تحميل الطاقم، فيُقضى اليوم في التصوير لا في الانتظار.',
    },
    {
      step: 'يوم الإنتاج',
      body: 'كاميرات سينمائية، وطاقم عمل معًا من قبل، وجدول مبني على الضوء والمواقع لا على الراحة. ومعظم اليوم يذهب في انتظار الضوء الصحيح والإطار الصحيح — وهذا الانتظار هو العمل نفسه.',
    },
    {
      step: 'المعالجة والتلوين والصوت',
      body: 'مونتاج وتلوين وتصميم صوت ينهيها الفريق نفسه الذي صوّر، فيُلوَّن الصورة وفق إضاءتها، ويُبنى المزج للقنوات التي سيُعرض عليها الإعلان لا لشاشة في غرفة المونتاج.',
    },
    {
      step: 'النسخ والتسليم',
      body: 'الفيلم الرئيسي، والنسخة الأقصر، والنسخة العمودية، وصور الإطار، وملفات الترجمة — كلها من التلوين والمزج نفسه، وتُسلَّم بالمواصفات التي تطلبها القنوات مع حفظ ملفات المصدر ليكون أي تعديل لاحق سريعًا.',
    },
  ]

  const deliveryHeadingEn = 'How the commercial gets used'
  const deliveryHeadingAr = 'كيف يُستخدم الإعلان'

  const deliveryEn =
    'A commercial that only exists as a thirty-second file is a commercial that has been made once. The useful version of the work is a set of matched cuts that a media team can place without going back to the producer: the main film for a channel slot, a shorter cut for the same campaign, a vertical version for social, a vertical version with the caption baked in for sound-off feeds, and a set of still frames for outdoor, print, and in-store placement. All of them come from the same grade and the same mix, so the spot looks like itself wherever it lands. There is a second reason to plan for this early. Saudi campaigns increasingly run in both languages, and a commercial that was written in one language cannot simply be redubbed — the line breaks, the emphasis, and the visual rhythm that supported the voice all have to be rebuilt for the other. We script and shoot with that in mind rather than treating the second language as a version delivered at the end. Because we also build websites and digital platforms, the same campaign can be wired into the site that the company already owns — with the media plan and the site managed as one piece of work rather than two teams handling two things that were never connected.'
  const deliveryAr =
    'الإعلان الذي لا وجود له إلا في ملف من ثلاثين ثانية هو إعلان أُنتج مرة واحدة. أما النسخة المفيدة من العمل فهي مجموعة نسخ متطابقة يستطيع فريق الإعلام وضعها دون الرجوع إلى المُنتِج: الفيلم الرئيسي لفاصل زمني على قناة، ونسخة أقصر للحملة نفسها، ونسخة عمودية للمنصات الاجتماعية، ونسخة عمودية كُتبت فيها الترجمة على الصورة لخلاصات المشاهدة بلا صوت، ومجموعة صور إطار للاستخدام في الخارج والمطبوعات وداخل المتجر. وكلها من التلوين والمزج نفسه، فيبدو الإعلان كأنه نفسه أينما وصل. وهناك سبب ثانٍ للتخطيط المبكر لهذه النسخ. فالحملات السعودية تُشغَّر باللغتين أكثر من أي وقت مضى، والإعلان المكتوب بلغة واحدة لا يكفي أن يُعاد تسجيله — فمواضع الوقوف في الجمل، وموضع التشديد، والإيقاع البصري الذي دعم الصوت، كلها عناصر يجب بناؤها من جديد للغة الأخرى. ونكتب ونصوّر مع مراعاة ذلك منذ البداية، بدل أن نتعامل مع اللغة الثانية كنسخة تُسلَّم في النهاية. ولأننا نبني المواقع والمنصات الرقمية أيضًا، يمكن توصيل الحملة نفسها بالموقع الذي تملكه الشركة أصلًا — مع إدارة خطة الإعلام والموقع كقطعة عمل واحدة بدل فريقين يتعاملان بشيئين لم يربطهما شيء.'

  const faqData = [
    {
      qEn: 'Do you produce commercials for television networks, or only for social?',
      aEn: 'Television networks, regional channels, streaming platforms, and social — and usually the same campaign needs several of them. We deliver to broadcast delivery specifications with a clean frame and correct safe areas, alongside the social cuts, so one shoot covers the whole plan.',
      qAr: 'هل تنتجون إعلانات لشبكات التلفزيون أم للمنصات الاجتماعية فقط؟',
      aAr: 'لشبكات التلفزيون والقنوات الإقليمية ومنصات البث والمنصات الاجتماعية — وغالبًا ما تحتاج الحملة نفسها إلى أكثر من واحدة منها. نسلّم بمواصفات البث وبإطار نظيف ومناطق آمنة صحيحة، إلى جانب نسخ التواصل، فيغطي تصوير واحد الخطة كلها.',
    },
    {
      qEn: 'How long does a commercial take to produce?',
      aEn: 'A single film is usually planned in a small number of clear stages — idea and script, pre-production, the shoot day, and post. Multi-version campaigns and multi-location shoots take longer, because the schedule is what grows, not the crew. We agree the schedule against a real deadline before the shoot rather than discovering the constraint after it.',
      qAr: 'كم يستغرق إنتاج الإعلان؟',
      aAr: 'الفيلم الواحد يُخطط عادةً على مراحل واضحة قليلة — الفكرة والسيناريو، وما قبل الإنتاج، ويوم التصوير، والمعالجة. أما الحملات متعددة النسخ وذات المواقع المتعددة فتستغرق وقتًا أطول، لأن الجدول هو ما ينمو لا الطاقم. ونتفق على الجدول مقابل موعد نهائي حقيقي قبل التصوير لا أن نكتشف القيد بعده.',
    },
    {
      qEn: 'Do you deliver the commercial in Arabic and English?',
      aEn: 'Yes. For campaigns that run in both languages we write each version as an original, because a line written for English usually needs a different rhythm in Arabic to land with the same effect. If a presenter appears on screen, we shoot the performance so it holds in both languages. You receive two finished masters rather than one film and a translation.',
      qAr: 'هل تسلّمون الإعلان بالعربية والإنجليزية؟',
      aAr: 'نعم. وللحملات التي تُشغَّر باللغتين نكتب كل نسخة أصالةً، لأن الجملة المكتوبة للإنجليزية تحتاج عادةً إيقاعًا مختلفًا بالعربية لتصل بالأثر نفسه. وإذا ظهر مقدم على الشاشة، نصوّر الأداء بحيث يثبت للغتين. ويحصل العميل على نسختين رئيسيتين لا على فيلم واحد وترجمة.',
    },
    {
      qEn: 'Do you handle casting and location, or do we provide them?',
      aEn: 'We handle casting, location scouting, permits, and scheduling, and we work with a location you own when it suits the idea. If you have a hall or a site that matters to the commercial, we plan the shoot around it from the first day rather than treating it as an afterthought.',
      qAr: 'هل تتولون اختيار الممثلين والموقع أم نوفرهما؟',
      aAr: 'نتولى اختيار الممثلين ومعاينة المواقع والتصاريح والجدولة، ونعمل مع موقع تملكه أصلًا عندما يكون مناسبًا للفكرة. وإذا كان لديك قاعة أو موقع مهم للإعلان، نخطط التصوير حوله منذ اليوم الأول لا نستخدمه كفكرة لاحقة.',
    },
    {
      qEn: 'What do you need from us before the shoot?',
      aEn: 'A clear objective for the commercial, the product or service stated plainly, any claims that must appear, the languages and the channels it will run on, and the deadline you have to meet. If the brief reaches us early, the shoot is shorter and the edit has more options. If it reaches us the night before, the same content still gets made — but the decisions get made in a hurry.',
      qAr: 'ما الذي تحتاجونه منا قبل التصوير؟',
      aAr: 'هدف واضح للإعلان، والمنتج أو الخدمة بصيغة مباشرة، وأي ادعاءات يجب أن تظهر، واللغات والقنوات التي سيُشغَّر فيها، والموعد النهائي الواجب الوفاء به. فإذا وصل الموجز مبكرًا، قصّر التصوير وأتاح المونتاج خيارات أكثر. وإذا وصل في الليلة التي تسبق التصوير، يُنتج المحتوى نفسه — لكن القرارات تُتخذ على عجل.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'لنصنع إعلانًا يشاهده الناس.' : "Let's Make a Commercial People Watch."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'

  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkCommercialService = isArabic ? 'الأفلام الإعلانية' : 'commercial film production'
  const linkCorporate = isArabic ? 'إنتاج الأفلام المؤسسية' : 'corporate film production'
  const linkPhotography = isArabic ? 'التصوير الاحترافي' : 'professional photography'
  const linkAnimation = isArabic ? 'الرسوم المتحركة والمؤثرات' : 'animation and CGI'
  const linkDammam = isArabic ? 'إنتاج الأفلام في الدمام' : 'film production in Dammam'
  const linkBrief = isArabic ? 'كيف تكتب بريف إنتاج فيلم' : 'how to brief a production company'
  const linkPodcast = isArabic ? 'إنتاج البودكاست' : 'podcast production'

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
            serviceType: 'TV Commercial Production',
            name: isArabic ? 'إنتاج الإعلانات التلفزيونية | بريمييرا لايف' : 'TV Commercial Production | Premiera Live',
            description: isArabic
              ? 'إنتاج الإعلانات التلفزيونية في السعودية — فكرة وسيناريو وتصوير سينمائي ونسخ جاهزة للبث.'
              : 'TV commercial production in Saudi Arabia — concept, script, cinematic shoot, and broadcast-ready cuts.',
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

      {/* What a thirty-second slot demands */}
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

      {/* How a commercial gets made */}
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

      {/* How the commercial gets used */}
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
            href={`/${locale}/services/commercial-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkCommercialService}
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
            href={`/${locale}/services/professional-photography-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPhotography}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/animation-cgi-studio-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkAnimation}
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
            href={`/${locale}/how-to-brief-a-film-production-company`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkBrief}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/podcast-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPodcast}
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
