import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'live-event-broadcast-production-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'إنتاج البث المباشر للفعاليات في السعودية | بريمييرا لايف'
    : 'Live Event Broadcast Production in Saudi Arabia'
  const description = isArabic
    ? 'إنتاج البث المباشر للفعاليات في السعودية — تصوير متعدد الكاميرات، وخلط مباشر، وتسليم بث موثوق من جدة والرياض والخبر.'
    : 'Live event broadcast production in Saudi Arabia — multi-camera capture, live switching, and a reliable stream from Jeddah, Riyadh, and Al Khobar.'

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

export default async function LiveEventBroadcastPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'إنتاج البث المباشر للفعاليات' : 'Live Event Broadcast'

  const h1En = 'Live Event Broadcast Production in Saudi Arabia'
  const h1Ar = 'إنتاج البث المباشر للفعاليات في السعودية'

  const heroEn =
    'A live broadcast is judged on the one thing you cannot rehearse: whether it holds together when nothing goes according to plan. The speaker arrives late, the presentation file will not open on the venue network, the panel runs long, the second camera loses its feed two minutes before the keynote. A single-camera stream treats those as problems to survive. A multi-camera broadcast is built around them — a switched programme with a director calling shots, a vision mixer feeding the platform, and a team whose only job during the event is to keep the audience watching a clean, well-cut feed while the room does whatever the room does. Premiera Live produces live event broadcasts across Saudi Arabia for companies that need their launch, conference, or corporate event to reach people who are not in the room — with cameras, switching, graphics, audio, and a dedicated streaming operator running the same show from the same plan. We work out of Al Khobar and travel across the Kingdom, so the rig we bring is the rig your venue needs.'
  const heroAr =
    'يُحكم على البث المباشر من أمر واحد لا يمكن تجهيزه: هل يبقى متماسكًا حين لا يسير شيء حسب الخطة. يتأخر المتحدث، ولا يفتح ملف العرض على شبكة القاعة، تطول جلسة النقاش، وتفقد الكاميرا الثانية إشارتها قبل كلمة رئيسية بدقيقتين. والبث أحادي الكاميرا يكتفي بتجاوز هذه المشكلات. أما بث متعدد الكاميرات فيُبنى حولها — برنامج مُبدَّل بمخرج يختار اللقطات، وخلّاط صور يغذّي المنصة، وفريق مهمته الوحيدة أثناء الفعالية أن يبقي الجمهور يشاهد بثًا نظيفًا ومقطّعًا بشكل جيد بينما القاعة تفعل ما تفعله القاعة. تنتج بريمييرا لايف عمليات البث المباشر للفعاليات في أنحاء السعودية للشركات التي تحتاج إطلاق منتجها أو مؤتمرها أو فعاليتها المؤسسية أن يصل إلى من ليسوا في القاعة — بكاميرات وخلط ورسوم وصوت ومشغّل بث مخصص يشغّل البرنامج نفسه من الخطة نفسها. نعمل من الخبر ونتنقل في أنحاء المملكة، فتكون منظومة التصوير التي نجلبها هي التي يحتاجها قاعك.'

  const whyHeadingEn = 'Why a live broadcast is a different production job'
  const whyHeadingAr = 'لماذا البث المباشر عمل إنتاج مختلف'

  const whyEn =
    'Most teams treat live streaming as a camera pointed at a laptop. That works until the moment it matters — the moment a senior executive is on screen in front of the people who pay for the service, or the moment a regional audience is watching a keynote they cannot attend in person. At that point the picture has to look like a broadcast, not like a video call with a good microphone. The difference is entirely in the production around the cameras. A broadcast programme has a director making shot decisions in real time, deciding when to cut to a reaction shot, when to hold on the speaker, when to bring the slide in full screen, and when to take the camera off the speaker at all. It has an audio operator working the levels so a question from the floor is audible in a phone speaker and a silence between speakers does not become noise. It has a graphics operator loading the right lower third for the right person at the right moment. And it has a technical director watching the outgoing stream for the things the room cannot see — dropped frames, buffering on the platform side, a laptop that has throttled its own video card because it is also running a video file, a network that is being used by everyone else in the building at the same time. None of that is visible in the finished recording. All of it is the difference between a stream people watch and a stream people leave. We build for the version nobody in the room notices, because that is the version that keeps the audience there.'
  const whyAr =
    'تعامل معظم الفرق مع البث المباشر بوصفه كاميرا موجّهة إلى حاسوب محمول. ينجح ذلك حتى اللحظة المهمة — لحظة ظهور مسؤول تنفيذي على الشاشة أمام من يدفعون مقابل الخدمة، أو لحظة مشاهدة جمهور إقليمي لكلمة رئيسية لا يستطيع حضورها شخصيًا. عند تلك اللحظة يجب أن تبدو الصورة بثًا لا مكالمة فيديو بميكروفون جيد. الفرق كله في الإنتاج حول الكاميرات. لبرنامج البث مخرج يتخذ قرارات اللقطات لحظيًا، يقرر متى يقطع إلى لقطة رد فعل، ومتى يبقي على المتحدث، ومتى يظهر الشريحة بملء الشاشة، ومتى يترك الكاميرا على المتحدث أصلًا. ويوجد مشغّل صوت يضبط المستويات بحيث يُسمع سؤال من القاعة عبر مكبر الهاتف، ولا يتحوّل الصمت بين المتحدثين إلى ضجيج. ويوجد مشغّل رسوم يحمّل الشريط السفلي الصحيح للشخص الصحيح في اللحظة الصحيحة. ويوجد مدير فني يراقب البث الصادر عن الأمور التي لا يراها القاعة — إطارات متساقطة، وتخزين مؤقت من جهة المنصة، وحاسوب محمول خفّض أداء بطاقة الفيديو الخاصة به لأنه يشغّل أيضًا ملف فيديو، وشبكة يستخدمها كل الآخرين في المبنى في الوقت نفسه. لا شيء من ذلك يظهر في التسجيل النهائي. وكله الفرق بين بث يشاهده الناس وبث يتركونه. نبني للنسخة التي لا يلاحظها أحد في القاعة، لأنها النسخة التي تُبقي الجمهور.'
  // placeholder-guard

  const typesHeadingEn = 'The broadcasts we produce'
  const typesHeadingAr = 'البثوث التي ننتجها'

  const typesEn = [
    {
      title: 'Corporate conferences and summits',
      body: 'A full conference programme with stage coverage, a roaming camera for the floor, panel discussion switching, and a branded holding loop that runs while the room resets between sessions.',
    },
    {
      title: 'Product launches and reveals',
      body: 'The moment the product appears is the moment the audience is watching, so the sequence is rehearsed — reveal timing, presenter framing, a dedicated camera on the product itself, and a graphic build that lands with it.',
    },
    {
      title: 'Keynote and executive addresses',
      body: 'Executive on-camera content that has to survive scrutiny: clean skin tones, balanced lighting that flatters rather than flattens, clean audio on a lapel or boom, and delivery files that can be cut into the wider programme.',
    },
    {
      title: 'Trade shows and exhibitions',
      body: 'Stand coverage on a floor that does not stop for you. A fixed camera on the stand, a presenter set piece for scheduled demonstrations, and a stream that captures the demonstration rather than the aisle behind it.',
    },
    {
      title: 'Internal town halls and all-hands',
      body: 'Company-wide broadcasts for distributed teams — a moderated session with questions routed from staff, leadership framing, and delivery that works on office laptops and home connections alike.',
    },
    {
      title: 'Webinars and panel discussions',
      body: 'Remote and hybrid panels where the room and the audience are in different places. We hold a consistent visual standard for remote contributors so a guest joining from their own desk does not break the look of the programme.',
    },
    {
      title: 'Sports, e-sports, and live entertainment',
      body: 'Live events where the action moves. Multiple angles on the floor, a switching rhythm built to the pace of the event, and an archive cut that can carry the same day into social highlights.',
    },
    {
      title: 'Cultural, educational, and community events',
      body: 'Lectures, ceremonies, workshops, and community gatherings broadcast for an audience that cannot attend — with respect for the room, consent for anyone on camera, and a programme that reflects the occasion rather than overriding it.',
    },
  ]

  const typesAr = [
    {
      title: 'المؤتمرات والقمم المؤسسية',
      body: 'برنامج مؤتمر كامل يغطي المسرح، وكاميرا متحركة على القاعة، وخلط لجلسات النقاش، وحلقة انتظار بالهوية تعمل أثناء فترات تغيير المشهد بين الجلسات.',
    },
    {
      title: 'إطلاقات المنتجات وكشفها',
      body: 'لحظة ظهور المنتج هي لحظة ما يشاهده الجمهور، ولذلك تُجرَّب التسلسُل — توقيت الكشف، وتأطير المقدّم، وكاميرا مخصّصة على المنتج نفسه، وبناء رسومي يصل معه.',
    },
    {
      title: 'الكلمات الرئيسية والكلمات التنفيذية',
      body: 'محتوى تنفيذي على الشاشة يجب أن يصمد أمام التدقيق: ألوان بشرة طبيعية، وإضاءة متوازنة تفضّل الوجه ولا تُسطّحه، وصوت نظيف على ميكروفون مثبّت على الصدر أو ذراع، وملفات تسليم يمكن قصّها داخل البرنامج الأوسع.',
    },
    {
      title: 'المعارض التجارية والمعارض القطاعية',
      body: 'تغطية جناح في قاعة لا تتوقف لأجلك. كاميرا ثابتة على الجناح، ومكان مُعدّ للمقدّم خصوصًا للعروض المجدولة، وبث يلتقط العرض لا الممر خلفه.',
    },
    {
      title: 'الاجتماعات الداخلية وإعلانات الشركات',
      body: 'بثوث على مستوى الشركة للفرق الموزّعة — جلسة بإدارة مُحكَمة تُدار فيها أسئلة الموظفين، ووضوح في إطار حديث القادة، وتسليم يعمل على حواسيب المكاتب واتصالات المنزل على حد سواء.',
    },
    {
      title: 'الندوات ولوحات النقاش',
      body: 'لوحات نقاش عن بُعد أو مختلطة يكون فيها القاعة والجمهور في مكانين مختلفين. نحافظ على معيار بصري ثابت للمشاركين عن بُعد حتى لا يكسر ضيف يكمل من مكتبه شكل البرنامج.',
    },
    {
      title: 'الرياضة والرياضات الإلكترونية والترفيه الحي',
      body: 'فعاليات حيّة تتحرك فيها الحركة. زوايا متعددة على القاعة، وإيقاع خلط مبني على إيقاع الحدث، ومونتاج أرشيف يحمل اليوم نفسه إلى أبرز اللقطات الاجتماعية.',
    },
    {
      title: 'الفعاليات الثقافية والتعلّمية والمجتمعية',
      body: 'محاضرات وحفلات وورش وتجمّعات مجتمعية تُبثّ لجمهور لا يستطيع الحضور — مع احترام القاعة، وموافقة أي شخص يظهر على الكاميرا، وبرنامج يعكس المناسبة لا يفرض عليها.',
    },
  ]

  const processHeadingEn = 'How a live broadcast is planned and run'
  const processHeadingAr = 'كيف يُخطَّط البث المباشر ويُدار'

  const processEn = [
    {
      step: 'Technical and content scoping',
      body: 'We need to know who is watching, from where, on what, and what the event is actually for. A national audience on office laptops is a different technical problem from a hundred remote guests on phones, and a sales webinar is a different production from a keynote. We establish the platform, the audience size, the language mix, and the outcome before anything else is booked.',
    },
    {
      step: 'Venue survey and connectivity check',
      body: 'Before the shoot date we look at the room. Power outlets for the equipment, the distance to the venue internet connection, how the signal arrives, whether the house PA can feed us a clean line, and where a camera can stand without blocking an exit. Most live failures are decided here, weeks before anyone turns a camera on.',
    },
    {
      step: 'Graphics, titles, and run of show',
      body: 'Lower thirds, name titles, sponsor bugs, holding slides, and the order of the programme are agreed and loaded in advance. A run of show gives every cue a time, so the switching follows a plan rather than a director improvising in front of a live audience.',
    },
    {
      step: 'Rehearsal and connection test',
      body: 'We rehearse the opening, the handover from one camera to another, the slide build, and the moment the stream goes live. We run a full test on the actual internet line, from the actual device, to the actual platform, with the actual resolution and bitrate we intend to use on the day.',
    },
    {
      step: 'Production day',
      body: 'Cameras positioned and checked, audio levels set, graphics loaded, and the outgoing stream watched on the same device the audience will use. Then the doors open, the room fills, and the programme runs to the run of show with a director, a vision mixer, and a streaming operator in position.',
    },
    {
      step: 'Delivery, archive, and cutdowns',
      body: 'The broadcast is monitored throughout and the session is recorded as a backup. After the event we deliver the archive, the chaptered highlights, the vertical clips for social, and the still frames — so the live stream becomes usable content rather than a file on a drive.',
    },
  ]

  const processAr = [
    {
      step: 'تحديد النطاق التقني والمحتوى',
      body: 'نحتاج أن نعرف من يشاهد، ومن أين، وعلى أي جهاز، وما الغرض الحقيقي من الفعالية. جمهور وطني على حواسيب المكاتب مشكلة تقنية مختلفة عن مئة ضيف عن بُعد على هواتف، ونشرة مبيعات إنتاج مختلف عن كلمة رئيسية. نُحدد المنصة وحجم الجمهور ومزيج اللغات والهدف المطلوب قبل حجز أي شيء.',
    },
    {
      step: 'معاينة القاعة وفحص الاتصال',
      body: 'قبل يوم التصوير ننظر إلى القاعة. منافذ الكهرباء للمعدات، والمسافة إلى نقطة اتصال الإنترنت في القاعة، وكيف تصل الإشارة، وهل يمكن لنظام الصوت في القاعة تزويدنا بخط نظيف، وأين تقف كاميرا دون أن تسدّ مخرجًا. معظم أعطال البث تُحسم هنا قبل أسابيع من تشغيل أي كاميرا.',
    },
    {
      step: 'الرسوم والعناوين وجدول البرنامج',
      body: 'الأشرطة السفلية وعناوين الأسماء وشعارات الرعاة وشرائح الانتظار وترتيب البرنامج تُتفق عليها وتُحمَّل مسبقًا. ويعطي جدول البرنامج لكل إشارة زمنًا، فيتبع الخلط خطةً معدّةً بدل الارتجال أمام جمهور مباشر.',
    },
    {
      step: 'التجريب واختبار الاتصال',
      body: 'نجرّب الافتتاح وانتقال الكاميرا من أخرى والأخذ بملء الشاشة وبناء الشريحة ولحظة بدء البث. ونجري اختبارًا كاملًا على خط الإنترنت الفعلي، من الجهاز الفعلي، إلى المنصة الفعلية، بالدقة ومعدل البت المستخدمين فعلًا في اليوم.',
    },
    {
      step: 'يوم الإنتاج',
      body: 'تُوضع الكاميرات وتُفحص، وتُضبط مستويات الصوت، وتُحمَّل الرسوم، ويُراقَب البث الصادر على الجهاز نفسه الذي سيستخدمه الجمهور. ثم تُفتح الأبواب، وتمتلئ القاعة، ويسير البرنامج وفق الجدول مع مخرج وخلّاط صور ومشغّل بث في مواقعهم.',
    },
    {
      step: 'التسليم والأرشيف والمقاطع القصيرة',
      body: 'تُراقَب البث طوال الوقت وتُسجَّل الجلسة نسخة احتياطية. وبعد الفعالية نسلّم الأرشيف، وأبرز اللقطات المقسّمة حسب الفصول، والمقاطع العمودية للمنصات الاجتماعية، والصور الثابتة — فيصبح البث المباشر محتوى قابلًا للاستخدام لا ملفًا على قرص.',
    },
  ]

  const deliveryHeadingEn = 'What the broadcast becomes afterwards'
  const deliveryHeadingAr = 'ما يصبح منه البث بعد انتهائه'

  const deliveryEn =
    'A live stream is the most expensive hour of content a company produces, because it cannot be re-shot. That is also why it should not stop at the end of the session. The recording is a full programme archive that supports people who could not attend, and it becomes the raw material for the content that follows: a highlight reel cut to the pace of the event, short vertical clips for social channels that carry a line of speech with no editing context, and still frames for a website, a newsletter, or a proposal. We deliver the broadcast itself, the archive, the chaptered edit, and the short cuts as one package, in Arabic and English where both are needed. Because we also build websites and digital platforms, the same archive can be published on a company site with a landing page for the event, an embedded player, and a signup flow that captures the registrations the broadcast itself generated — so the platform and the video are designed for each other instead of being handed to two separate vendors. And when the next event comes, the setup does not start from zero: the graphics package, the run of show template, and the stream configuration carry over, which is how a company ends up with a consistent broadcast standard across its events instead of a different production every time.'
  const deliveryAr =
    'البث المباشر أغلى ساعة محتوى تنتجها الشركة، لأنه لا يمكن إعادة تصويره. ولهذا السبب أيضًا يجب ألا ينتهي عند ختام الجلسة. التسجيل هو أرشيف برنامج كامل يدعم من تعذّر حضوره، ويصبح المادة الخام للمحتوى الذي يأتي بعده: شريط أبرز مقطع على إيقاع الحدث، ومقاطع عمودية قصيرة لمنصات تحمل سطرًا واحدًا من حديث بلا سياق مونتاجي، وصور ثابتة لموقع أو نشرة بريدية أو عرض تقديمي. نسلّم البث نفسه والأرشيف والمونتاج المقسّم حسب الفصول والمقاطع القصيرة في حزمة واحدة، بالعربية والإنجليزية كلما لزم الأمر. ولأننا نبني المواقع والمنصات الرقمية أيضًا، يمكن نشر الأرشيف نفسه على موقع الشركة مع صفحة هبوط للفعالية ومشغّل مضمّن ومسار تسجيل يلتقط التسجيلات التي أنتجها البث المباشر — فيُصمَّم المنصة والفيديو لبعضهما بدل تسليمهما لمورّدين منفصلين. وحين تأتي الفعالية التالية، لا تبدأ منظومة العمل من الصفر: حزمة الرسوم وقالب جدول البرنامج وإعداد البث تنتقل معًا، وهكذا تكتسب الشركة معيار بث متسقًا عبر فعالياتها بدل إنتاج مختلف في كل مرة.'

  const faqData = [
    {
      qEn: 'How many cameras does a live broadcast need?',
      aEn: 'It depends on the programme, not on a fixed number. A single presenter on a stage with slides can work with one camera and a good audio feed. A panel discussion needs at least a wide shot and a tighter one, because the value is in the reaction. An exhibition floor needs a fixed camera on the stand and a second that can move. We propose the camera count that the event actually needs, because every extra camera is a person, a position, and a cable.',
      qAr: 'كم كاميرا يحتاج البث المباشر؟',
      aAr: 'يعتمد ذلك على البرنامج لا على عدد ثابت. مقدم واحد على مسرح مع شرائح يمكن أن يعمل بكاميرا واحدة وتغذية صوت جيدة. أما جلسة النقاش فتحتاج على الأقل لقطة واسعة وأخرى أقرب، لأن القيمة في ردود الفعل. وقاعة المعرض تحتاج كاميرا ثابتة على الجناح وأخرى تتحرك. ونقترح عدد الكاميرات الذي يحتاجه الحدث فعلًا، لأن كل كاميرا إضافية شخص وموقع وكابل.',
    },
    {
      qEn: 'What internet connection does the venue need?',
      aEn: 'This is the question that decides whether a stream works, so we check it before the event rather than on the day. We look at the line the venue provides, how it is distributed through the building, and whether other systems in the venue are competing for it. When the venue connection cannot carry the broadcast reliably, we plan the stream around that limit or bring our own connectivity, and we test on the real line in a rehearsal rather than assuming it will hold.',
      qAr: 'ما الاتصال بالإنترنت الذي يحتاجه القاعة؟',
      aAr: 'هذا هو السؤال الذي يحدد نجاح البث، لذلك نفحصه قبل الفعالية لا في يومها. ننظر إلى الخط الذي توفره القاعة، وكيف يوزّع داخل المبنى، وهل تتنافس أنظمة أخرى في القاعة معه. وحين لا يحمل اتصال القاعة البث بثبات، نخطّط البث وفق هذا الحد أو نجلب اتصالنا، ونختبر على الخط الحقيقي في التجريب بدل افتراض أنه سيصمد.',
    },
    {
      qEn: 'Can you stream in Arabic and English at the same time?',
      aEn: 'Yes, and it is often the right approach for a Saudi audience. We can run the programme with Arabic and English graphics, or feed two separate streams with different graphic packages and different commentary where the format allows it. We build the language decision into the plan rather than solving it on the day, because separate streams need separate graphics and separate operator attention.',
      qAr: 'هل يمكنكم البث بالعربية والإنجليزية في الوقت نفسه؟',
      aAr: 'نعم، وغالبًا ما يكون الخيار الأنسب لجمهور سعودي. يمكننا تشغيل البرنامج برسوم عربية وإنجليزية، أو تغذية بثّين منفصلين بحزمتي رسوم مختلفتين وتعليق مختلف حيث يسمح التنسيق. نبني قرار اللغة في الخطة لا في يوم التنفيذ، لأن البثّين المنفصلين يحتاجان رسومًا منفصلة واهتمامًا منفصلًا من المشغّل.',
    },
    {
      qEn: 'What happens if the connection drops during the event?',
      aEn: 'It is planned for, not wished away. The session is recorded locally as well as streamed, so the programme itself is never lost. We run a second connection where the venue allows it, we keep the outgoing stream under technical direction the whole time so a problem is caught in seconds, and where the platform supports it we use a redundant feed that takes over without the audience doing anything. The switch is invisible if it works, and if it does not work the archive still holds the full session.',
      qAr: 'ماذا يحدث إذا انقطع الاتصال أثناء الفعالية؟',
      aAr: 'ذلك مخطط له لا مرجوّ به. تُسجَّل الجلسة محليًا إضافة إلى بثّها، فلا يضيع البرنامج نفسه. ونشغّل اتصالًا ثانيًا حيث تسمح القاعة، ونراقب البث الصادر تحت إشراف المدير الفني طوال الوقت فتُلتقط المشكلة خلال ثوانٍ، ونستخدم تغذية احتياطية حيث تدعمها المنصة فتنتقل دون أن يفعل الجمهور شيئًا. الانتقال يكون غير مرئي إن نجح، وإذا لم ينجح فإن الأرشيف يبقى محتفظًا بالجلسة كاملة.',
    },
    {
      qEn: 'Can you handle a hybrid event with remote speakers?',
      aEn: 'Yes. Remote contributors join on a consistent look — same framing, same background treatment, same audio level — so a speaker joining from their own desk does not break the programme visually. We handle the technical check with each remote participant before the event, which is what prevents the delay and the audio problems that make a hybrid broadcast feel amateur.',
      qAr: 'هل يمكنكم إدارة فعالية هجينة بمتحدثين عن بُعد؟',
      aAr: 'نعم. ينضم المشاركون عن بُعد بمظهر متسق — التأطير نفسه، ومعالجة الخلفية نفسها، ومستوى الصوت نفسه — في لا يكسر متحدث يكمل من مكتبه شكل البرنامج. ونجري الفحص التقني مع كل مشارك عن بُعد قبل الفعالية، وهو ما يمنع التأخير ومشاكل الصوت التي تجعل البث الهجين يبدو هاويًا.',
    },
    {
      qEn: 'Do we receive the recording after the event?',
      aEn: 'Yes. The archive, the chaptered edit, the short vertical cuts for social, and the still frames are delivered as one package after the event, in the languages you need. We also keep the source files and the graphics package, so the next event builds on the last one instead of starting from scratch.',
      qAr: 'هل نتسلم التسجيل بعد الفعالية؟',
      aAr: 'نعم. يُسلَّم الأرشيف والمونتاج المقسّم حسب الفصول والمقاطع العمودية القصيرة للمنصات الاجتماعية والصور الثابتة في حزمة واحدة بعد الفعالية، باللغات التي تحتاجها. ونحتفظ كذلك بملفات المصدر وحزمة الرسوم، فيبني الحدث التالي على سابقه بدل أن يبدأ من الصفر.',
    },
  ]

  const faqs = isArabic
    ? faqData.map((f) => ({ q: f.qAr, a: f.aAr }))
    : faqData.map((f) => ({ q: f.qEn, a: f.aEn }))

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkEvents = isArabic ? 'تصوير تغطية الفعاليات' : 'event coverage filming'
  const linkCorporate = isArabic ? 'الأفلام المؤسسية' : 'corporate film production'
  const linkPodcast = isArabic ? 'إنتاج البودكاست' : 'podcast production'
  const linkJeddah = isArabic ? 'إنتاج الأفلام في جدة' : 'film production in Jeddah'
  const linkService = isArabic ? 'البث المباشر متعدد الكاميرات' : 'multi-cam live streaming'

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
            serviceType: 'Live Event Broadcast Production',
            name: isArabic ? 'إنتاج البث المباشر للفعاليات | بريمييرا لايف' : 'Live Event Broadcast Production | Premiera Live',
            description: isArabic
              ? 'إنتاج البث المباشر للفعاليات في السعودية — تصوير متعدد الكاميرات وخلط مباشر وتسليم بث موثوق.'
              : 'Live event broadcast production in Saudi Arabia — multi-camera capture, live switching, and reliable broadcast delivery.',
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

      {/* Why a live broadcast is a different production job */}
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

      {/* The broadcasts we produce */}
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

      {/* How a live broadcast is planned and run */}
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

      {/* What the broadcast becomes afterwards */}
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
            href={`/${locale}/event-coverage-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkEvents}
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
            href={`/${locale}/podcast-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkPodcast}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/film-production-company-jeddah`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkJeddah}
          </Link>
          <span style={{ color: 'var(--color-text-faint)' }}>·</span>
          <Link
            href={`/${locale}/services/multi-cam-live-streaming-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkService}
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
