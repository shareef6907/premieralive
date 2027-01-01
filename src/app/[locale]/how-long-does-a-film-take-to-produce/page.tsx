import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'how-long-does-a-film-take-to-produce'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'كم يستغرق إنتاج الفيلم؟ دليل الجدول الزمني'
    : 'How Long Does a Film Take to Produce?'
  const description = isArabic
    ? 'دليل عملي لمراحل إنتاج الفيلم في السعودية: ما يستغرقه التحضير والتصوير والمونتاج، وما الذي يطيل الجدول وكيف تضغطه.'
    : 'A practical guide to film production timelines in Saudi Arabia: how long pre-production, filming and editing take, and what extends a schedule.'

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

export default async function FilmProductionTimelinePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'كم يستغرق إنتاج الفيلم؟ دليل الجدول الزمني' : 'How long does a film take to produce?'

  const h1En = 'How Long Does a Film Take to Produce?'
  const h1Ar = 'كم يستغرق إنتاج الفيلم؟'

  const heroEn =
    'The honest answer to "how long will this take" depends on which kind of film you are making, and most people asking the question have not separated those kinds. A short studio interview and a three-location corporate film are both "a video", and they differ by weeks of work that never happens on camera. Clients usually assume the timeline is set by the shoot — that the crew arrives, films for a day or two, and the project is nearly done. In practice the shoot is the shortest and most predictable part of a production, and the part that feels longest is usually the one happening before anyone turns a camera on. This guide sets out the phases of a film production in the order they run, explains what each phase actually involves, and shows which parts of a schedule can be shortened and which cannot. It is written for the person who has to answer for the timeline inside their organisation — a marketing lead, a communications manager, a business owner, or an operations manager who has been handed a deadline. It is not a proposal and it is not a quotation. Its purpose is to let you understand a production calendar well enough to know which questions are worth asking before you commit to a date, and which questions will only be answered once the scope is written down. We produce films, corporate videos, event coverage, podcasts, and photography across Saudi Arabia from our base in Al Khobar, and we travel to sites across the Kingdom, so the timelines described here are the ones our producers actually work to.'
  const heroAr =
    'تعتمد الإجابة الصادقة على سؤال "كم يستغرق هذا" على نوع الفيلم الذي تنتجه، وكثير ممن يسألون السؤال لا يميزون بين هذه الأنواع. فالمقابلة القصيرة في الاستوديو وفيلم مؤسسي بثلاثة مواقع كلاهما "فيديو"، والفارق بينهما أسابيع من العمل لا يحدث أمام الكاميرا. ويفترض العملاء عادة أن الجدول تحدده أيام التصوير — أن يصل الطاقم ويصوّر يومًا أو يومين ويكاد المشروع ينتهي. لكن الواقع أن التصوير هو أقصر أجزاء الإنتاج وأكثرها قابلية للتنبؤ، وأن أطول جزء هو ما يحدث قبل أن يوجه أحدهم الكاميرا. ويعرض هذا الدليل مراحل إنتاج الفيلم بترتيبها، ويشرح ما تتطلبه كل مرحلة، ويبيّن أي أجزاء من الجدول يمكن ضغطها وأيها لا يمكن. وهو مكتوب لمن يضطلع بمسؤولية الجدول الزمني داخل جهته — مسؤول تسويق أو مدیر اتصالات أو صاحب عمل أو مدير عمليات مُكلَّف بمهلة. وهو ليس عرض سعر ولا مقترحًا، بل غرضه أن تفهم تقويم الإنتاج بما يكفي لتعرف أي الأسئلة تستحق طرحها قبل الالتزام بتاريخ، وأيها لا يجيب عنها إلا بعد تدوين نطاق العمل. ننتج الأفلام وأفلام الشركات وتغطية الفعاليات والبودكاست والتصوير في أنحاء السعودية انطلاقًا من مقرنا في الخبر، ونتنقل إلى المواقع في أنحاء المملكة، فالجداول الموصوفة هنا هي التي يعمل منتجونا وفقها فعليًا.'

  const phasesHeadingEn = 'The four phases, and what each one is really for'
  const phasesHeadingAr = 'المراحل الأربع، وما يؤديه كل منها فعليًا'

  const phasesEn = [
    {
      title: 'Pre-production: the phase that decides the schedule',
      body: 'This is the part of a production that most clients never see and that therefore causes most of the surprises. Pre-production covers everything that must be settled before a crew can film: the objective the film has to achieve, the format and where it will be published, the script and its storyboard, casting, location scouting and permissions, scheduling around the light and around your operating hours, equipment and crew booking, and the paperwork that lets people appear on camera. Its output is a document called the shooting schedule — a plan, usually by location and by half-day, that names every setup and who appears in it. This is where a timeline is genuinely set rather than merely estimated, because a shoot day is the sum of its setups, and the setups come from the plan. A project that skips or short-circuits this phase does not get faster; it gets less certain. Everything the client has not decided moves into the schedule as an open question, and open questions are the most expensive thing on any film set.',
    },
    {
      title: 'Production: short, fixed, and mostly waiting',
      body: 'The shoot itself is the part with the clearest end. It has a start time, a wrap time, and a number of setups, and it does not extend by itself: a crew that films what the schedule says wraps on time. What looks like inactivity on a set is mostly preparation and adjustment — waiting for a light to change, repositioning for a frame that has to be right, resetting between takes, and moving between locations. Those are the mechanics of the day, not delays, and they are the reason a day is planned conservatively. The number of shoot days a project needs follows from the number of distinct setups, and setups follow from the script, the locations and the people appearing. One interview in one room is a short day. A film that shows a working site, a team in operation, and leadership on camera is a multi-day job, and trying to compress it into a single day is the most common way Saudi clients lose quality — the schedule that looks ambitious on paper produces a film where every scene is hurried and none of them is right.',
    },
    {
      title: 'Post-production: where most of the elapsed time goes',
      body: 'Editing is the phase in which the film becomes a film, and it is where a surprisingly large share of the calendar usually sits. It covers the assembly of the footage into a structure, the first cut, the client review round, revisions, colour, sound mixing, music, subtitles and any voiceover, then the technical delivery of every format the film is needed in. The elapsed time here is not a sign of inefficiency; it is a consequence of how many decisions have to be made and by whom. Each review round takes a fixed amount of time on its own, and each round that comes back with a different set of notes pushes the next one further out. The way to protect the post-production window is not to rush the edit but to make the review cheap: one person collecting all the notes, one agreed list, and a clear deadline for turning them around. A review that arrives from three people separately takes roughly three times as long and produces a cut that answers none of them fully.',
    },
    {
      title: 'Delivery and distribution: the phase clients forget to plan',
      body: 'The last stage is short in effort and easy to lose time on because nobody treats it as work. A finished film usually has to exist in several forms: a full-length master for presentations and the website, shorter versions for social platforms, a version with subtitles, a version without sound for silent playback in a trade-show loop, and stills pulled from the shoot for print and social. Each of these is a decision about aspect ratio, text placement and length, and each decision made late costs time. Deciding at the start which versions the film needs — and in which language — removes a stage that would otherwise be built in a hurry at the end, when the material that has to be cropped is already locked.',
    },
  ]

  const phasesAr = [
    {
      title: 'ما قبل الإنتاج: المرحلة التي تحدد الجدول',
      body: 'هذه هي الجزء من الإنتاج الذي لا يراه معظم العملاء، وهي بالتالي سبب معظم المفاجآت. فما قبل الإنتاج تشمل كل ما يجب حسمه قبل أن يتمكن طاقم من التصوير: الهدف الذي должен تحقيقه الفيلم، وصيغته ومكان نشره، والنص والتخطيط، واختيار ممثليين، واستكشاف المواقع والتصاريح، وجدولة العمل حول الضوء وحول ساعات عملكم، وحجز المعدات والطاقم، والأوراق التي تسمح بالظهور أمام الكاميرا. ومخرج هذه المرحلة وثيقة تسمى جدول التصوير — خطة، عادةً حسب الموقع وحسب نصف اليوم، تذكر كل لقطة ومن يظهر فيها. وهنا يُضبط الجدول الزمني فعليًا لا تقديرًا فحسب، لأن يوم التصوير مجموع لقطاته، واللقطات تأتي من الخطة. والمشروع الذي يتخطى هذه المرحلة أو يختصرها لا يصبح أسرع، بل يصبح أقل يقينًا. فكل ما لم يقرره العميل ينتقل إلى الجدول بوصفه سؤالًا مفتوحًا، والأسئلة المفتوحة أغلى ما في أي موقع تصوير.',
    },
    {
      title: 'الإنتاج: قصير وثابت، وأغلبه انتظار',
      body: 'التصوير نفسه هو الجزء ذا النهاية الأوضح. له وقت بدء ووقت انتهاء وعدد من اللقطات، وهو لا يمتد من تلقاء نفسه: طاقم يصور ما يقوله الجدول ينهي في وقته. وما يبدو خمولًا في موقع التصوير هو في معظمه تحضير وضبط — انتظار تغيّر الضوء، وإعادة الوضع لأداء إطار لا بد أن يكون صحيحًا، وإعادة الضبط بين اللقطات، والانتقال بين المواقع. وهذه آليات اليوم لا تعطيلات، وهي سبب التخطيط اليومي بشكل محافظ. وعدد أيام التصوير التي يحتاجها المشروع يتبع عدد اللقطات المتميزة، واللقطات تتبع من النص والمواقع والأشخاص الظاهرين. فمقابلة واحدة في غرفة واحدة يوم قصير، أما الفيلم الذي يعرض موقع عمل وفريقًا أثناء العمل وقيادات أمام الكاميرا فهو عمل متعدد الأيام، ومحاولة ضغطه في يوم واحد هي أشيع طريقة يخسر بها العملاء في السعودية الجودة — فالجدول الذي يبدو طموحًا على الورق ينتج فيلمًا كل مشهد فيه مستعجل ولا واحد منها مضبوط.',
    },
    {
      title: 'ما بعد الإنتاج: حيث يذهب معظم الوقت المنقضي',
      body: 'المونتاج هو المرحلة التي يتحول فيها الفيلم إلى فيلم، وهو حيث تستقر حصة غير متوقعة من التقويم عادة. فهو يشمل تجميع اللقطات في بنية، والنسخة الأولى، وجولة مراجعة العميل، والتعديلات، والتدرّج اللوني، ومزج الصوت، والموسيقى، والترجمة، والتعليق الصوتي إن وُجد، ثم التسليم الفني لكل الصيغ التي يحتاجها الفيلم. والوقت المنقضي هنا ليس دليل عدم كفاءة، بل نتيجة لعدد القرارات التي يجب اتخاذها وبمن. كل جولة مراجعة تستغرق قدرًا ثابتًا من وقتها وحدها، وكل جولة تعود بملاحظات مختلفة تدفع التالية إلى الوراء. والطريقة لحماية نافذة ما بعد الإنتاج ليست استعجال المونتاج، بل جعل المراجعة رخيصة: شخص واحد يجمع كل الملاحظات، وقائمة متفق عليها، وموعد نهائي واضح للرد عليها. أما المراجعة التي تصل من ثلاثة أشخاص على حدة فتستغرق نحو ثلاثة أضعاف الوقت وتنتج نسخة تجيب عن أحدهم بالكامل.',
    },
    {
      title: 'التسليم والنشر: المرحلة التي ينساها العميل في التخطيط',
      body: 'المرحلة الأخيرة قصيرة الجهد وسهلة الخسارة في الوقت لأن لا أحد يعاملها عملًا. فالفيلم المكتمل يحتاج عادةً أن يوجد بأشكال عدة: نسخة رئيسية كاملة للعرض التقديمي والموقع، ونسخ أقصر لمنصات التواصل، ونسخة بترجمة، ونسخة بلا صوت للتشغيل الصامت في حلقة بالعرض التجاري، ولقطات ثابتة مستخرجة من التصوير للطباعة والتواصل. وكل واحد من هذه قرار بشأن نسبة العرض وموضع النص والمدة، وكل قرار يُتخذ متأخرًا يكلّف وقتًا. وتقرير أي نسخ يحتاجها الفيلم — وبأي لغة — في بدايته يزيل مرحلة كانت ستُبنى على عجل في النهاية، حين تكون المادة المراد قصّها مقفلة أصلًا.',
    },
  ]

  const driversHeadingEn = 'What actually extends a timeline'
  const driversHeadingAr = 'ما الذي يطيل الجدول الزمني فعليًا'

  const driversEn =
    'Every schedule that slips has a reason, and the reasons are predictable. The first is scope that arrives late. When the objective, the audience, the messages or the number of locations change after the plan has been written, the plan is wrong, and someone has to rewrite it — usually while pretending the date has not moved. The second is decisions that sit outside the production. A product claim that must be approved by a legal team in another city, a logo that must be cleared by a brand owner, a location that must be approved by a landlord or a government office: each of these is a small decision with a long reach, and each of them can stop a shoot day from starting. The third is approvals on the shoot itself. Every take that cannot proceed because a question needs an answer from someone who is not present adds its length to the day, and a day is a fixed number of usable hours. The fourth is weather and light. In Saudi Arabia this matters more than in many markets, and the answer is not to hope for good conditions but to write the alternative into the plan for each outdoor sequence: a covered option, an indoor option, and a point at which the decision changes. The fifth is review rounds that are not agreed. If the number of rounds and who reviews are not settled in advance, the post-production window has no fixed end, because each round is an opportunity to ask for more. The sixth is travel. A shoot in a city outside the Eastern Province is a national production: the crew, the equipment, the accommodation and the transport all have to be arranged, and equipment that arrives somewhere other than where the crew is will stop a day before anyone films. Producers plan around these six things because they are the ones that happen. Clients who plan around them too tend to be pleasantly surprised by the schedule they are given, and clients who do not tend to be the ones asking for an impossible date.'
  const driversAr =
    'كل جدول يتأخر له سبب، والأسباب متوقعة. الأول هو نطاق عمل يصل متأخرًا. فإذا تغيّر الهدف أو الجمهور أو الرسائل أو عدد المواقع بعد كتابة الخطة، تكون الخطة خاطئة، وعلى أحد أن يعيد كتابتها — عادةً مع التظاهر بأن التاريخ لم يتحرك. والثاني هو قرارات تقع خارج الإنتاج. فادعاء عن منتج يجب أن يوافق عليه فريق قانوني في مدينة أخرى، أو شعار يجب أن يوافق عليه مالك العلامة، أو موقع يجب أن يوافق عليه مالك العقار أو جهة حكومية: كل منها قرار صغير ذا أثر بعيد، وكل منها قادر على منع يوم تصوير من أن يبدأ. والثالث هو الموافقات في يوم التصوير نفسه. فكل لقطة لا يمكن المضي بها بسبب سؤال يحتاج إجابة من شخص غير موجود تضيف طولها إلى اليوم، واليوم عدد ساعات صالحة محدود. والرابع هو الطقس والضوء. في السعودية لهذا أثر أكبر مما هو في أسواق كثيرة، والحل ليس تفاؤلًا بالطقس الجيد بل كتابة البديل في الخطة لكل لقطة خارجية: خيار مغطى، وخيار داخلي، ونقطة قرار. والخامس هو جولات المراجعة غير المتفق عليها. فإن لم يُتَفق مسبقًا على عدد الجولات ومن يراجع، فلا نهاية ثابتة لنافذة ما بعد الإنتاج، لأن كل جولة فرصة لطلب المزيد. والسادس هو السفر. فالتصوير في مدينة خارج المنطقة الشرقية إنتاج وطني: الطاقم والمعدات والإقامة والنقل كلها تحتاج ترتيبًا، والمعدات التي تصل إلى مكان غير الذي وصل إليه الطاقم توقف يومًا قبل أن يصوّل أحد. والمنتجون يخطّطون حول هذه الأمور الستة لأنها التي تحدث فعلًا. والعملاء الذين يخطّطون حولها يتفاجأون بالجدول الموعود لهم، والذين لا يخطّطون حولها هم من يطلبون تاريخًا مستحيلًا.'

  const compressHeadingEn = 'What can be compressed, and what cannot'
  const compressHeadingAr = 'ما الذي يمكن ضغطه وما الذي لا يمكن'

  const compressEn =
    'Clients usually arrive asking for a shorter timeline, and the useful answer is not "no" but a map of what is genuinely compressible. The shoot day itself is the least compressible part of the whole production, and the reason is structural: a setup needs the light, the frame and the performance to be right, and there is no way to make that happen faster. Attempts to compress it produce rushed coverage and extra days later, because the material that was not usable on the day has to be reshot. Pre-production can be compressed, but only by removing scope, and the scope that comes out has to come out on purpose. A single location, one speaker, no interviews with staff, no second camera — that is a smaller film, and it can be produced faster because there is less to settle. What you cannot do is compress pre-production and keep the scope, because the plan will simply be wrong and the uncertainty will reappear as a schedule slip on the shoot day. Post-production can be compressed meaningfully, and this is usually where the biggest saving is available. The levers are the number of review rounds, the number of people who review, and the number of versions requested at the end. If the client agrees to one review round with one collected set of notes, and agrees the final versions in advance, the editing window can shorten considerably. But it cannot be compressed to nothing: the film still has to be assembled, corrected, mixed, subtitled and delivered, and each of those steps has a real minimum. Delivery formats are compressible almost entirely, at zero cost, by deciding them in the pre-production phase instead of discovering them at the end. And travel is compressible only when the city allows it: a shoot that stays in the Eastern Province is a local production, and one that goes to another city is a national one, planned and budgeted as such.'
  const compressAr =
    'يصل العملاء عادة وطالبين جدولًا أقصر، والجواب المفيد ليس "لا" بل خريطة لما يمكن ضغطه فعلًا. فيوم التصوير أقل أجزاء الإنتاج قابلية للضغط، والسبب بنيوي: فكل لقطة تحتاج الضوء والإطار والأداء لتكون صحيحة، ولا سبيل إلى أن يحدث ذلك أسرع. والمحاولات لضغطه تنتج تغطية مستعجلة وأيامًا إضافية لاحقًا، لأن المادة التي لم تكن صالحة في يوم التصوير يجب إعادة تصويرها. ويمكن ضغط ما قبل الإنتاج، لكن فقط بإزالة نطاق العمل، والنطاق الذي يخرج يجب أن يخرج بقصد. فموقع واحد ومتحدث واحد ولا مقابلات مع الموظفين ولا كاميرا ثانية — فيلم أصغر، ويمكن إنتاجه أسرع لوجود ما هو أقل بندًا. ولا يمكن الضغط في ما قبل الإنتاج مع الإبقاء على النطاق، لأن الخطة ستكون خاطئة ببساطة، وسيظهر عدم اليقين مجددًا كتأخر في الجدول يوم التصوير. ويمكن ضغط ما بعد الإنتاج بشكل ذي معنى، وهنا غالبًا أكبر توفير متاح. والمحرّكات هي عدد جولات المراجعة، وعدد المراجعين، وعدد النسخ المطلوبة في النهاية. فإذا اتفق العميل على جولة مراجعة واحدة بملاحظات مجموعة واحدة، وعلى النسخ النهائية مسبقًا، لأمكن تقصير نافذة المونتاج إلى حد ملحوظ. لكنها لا يمكن ضغطها إلى لا شيء: لا يزال الفيلم يحتاج تجميعًا وتصحيحًا ومزجًا وترجمة وتسليمًا، ولكل خطوة حد أدنى حقيقي. أما نسخ التسليم فيمكن ضغطها تقريبًا بالكامل بلا تكلفة، بقرارها في مرحلة ما قبل الإنتاج لا لاكتشافها في النهاية. والسفر يمكن ضغطه فقط حين تسمح المدينة بذلك: فالتصوير داخل المنطقة الشرقية إنتاج محلي، أما التصوير في مدينة أخرى فهو إنتاج وطني يُخطط له ويُحسب على هذا الأساس.'

  const planningHeadingEn = 'How to ask the right timeline questions before you commit'
  const planningHeadingAr = 'كيف تطرح الأسئلة الصحيحة عن الجدول الزمني قبل الالتزام'

  const planningEn = [
    {
      title: 'Ask what the film has to do, before asking how long it takes',
      body: 'The duration of a film is a consequence of its scope. A film with one objective, one location and one speaker is a short production; a film that has to show a working operation, several audiences and several locations is a longer one. When a producer answers a timeline question before the scope is written down, the answer can only be a range, and a range is not a date you can plan a launch around.',
    },
    {
      title: 'Ask which phases are included in the date',
      body: 'A date that covers pre-production, filming and a final delivery is a different commitment from a date that covers filming and a rough cut. Both are legitimate, and both are useful, but they are not the same promise. Ask for the date to be broken into phases, and know which phase the date refers to before you begin to plan around it.',
    },
    {
      title: 'Ask what the shoot days are based on',
      body: 'The number of shoot days is calculated from setups, and setups come from the script, the locations and the people appearing. If a producer can tell you what the shoot days are based on, you can test the plan yourself: does that number of locations and that number of speakers make sense for the days quoted? If the reasoning is not visible, the number is a guess with a date attached.',
    },
    {
      title: 'Ask what happens if one thing moves',
      body: 'Every real production has a contingency, and the useful question is not whether there is one but what it covers. A contingency that is only about weather is thin. A good one names the alternative for the outdoor sequences, the decision point at which it changes, and what happens to the rest of the schedule when it does.',
    },
    {
      title: 'Ask who approves, and how quickly',
      body: 'The most common reason a production overruns is not technical and not creative: it is a decision that had to travel. Ask who can approve the script, the cut, the final film and any claim about the product, and by what route each of those approvals moves. If an approval has to cross the Kingdom or wait on an international time zone, that route belongs in the schedule.',
    },
    {
      title: 'Ask what happens after delivery',
      body: 'A film that is finished and then cannot be published is a film that did not finish. Ask which versions are delivered, in which languages, in which aspect ratios, and where the master files go. This is a short question and it removes the phase that most often turns a completed project into an incomplete one.',
    },
  ]

  const planningAr = [
    {
      title: 'اسأل ما الذي يجب أن يؤديه الفيلم قبل أن تسأل كم يستغرق',
      body: 'مدة الفيلم نتيجة لنطاقه. فالفيلم الذي له هدف واحد وموقع واحد ومتحدث واحد إنتاج قصير، أما الفيلم الذي عليه أن يعرض عملية تشغيل وجمهورًا متعددًا ومواقع متعددة فهو أطول. وحين يجيب المنتج عن سؤال الجدول قبل كتابة نطاق العمل، لا يمكن إلا أن تكون الإجابة نطاقًا، والنطاق ليس تاريخًا يمكنك التخطيط للإطلاق حوله.',
    },
    {
      title: 'اسأل أي المراحل يشملها التاريخ',
      body: 'التاريخ الذي يغطي ما قبل الإنتاج والتصوير والتسليم النهائي التزام مختلف عن تاريخ يغطي التصوير ونسخة أولية. كلاهما مشروع وكلاهما مفيد، لكنهما ليسا الوعد نفسه. اسأل أن يُقسَّم التاريخ إلى مراحل، واعرف أي مرحلة يشير إليها التاريخ قبل أن تبدأ التخطيط حوله.',
    },
    {
      title: 'اسأل على أي أساس حُسبت أيام التصوير',
      body: 'تُحسب أيام التصوير من اللقطات، واللقطات تأتي من النص والمواقع والأشخاص الظاهرين. فإذا استطاع المنتج أن يخبرك على أي أساس حُسبت أيام التصوير، استطعت أنت اختبار الخطة: هل ينتج ذلك العدد من المواقع ذلك العدد من المتحدثين عن الأيام المذكورة؟ وإذا لم تكن الحجة ظاهرة، فالأمر تخمين عليه تاريخ.',
    },
    {
      title: 'اسأل ماذا يحدث إذا تغيّر شيء واحد',
      body: 'كل إنتاج حقيقي لديه خطة بديلة، والسؤال المفيد ليس هل توجد بل ماذا تغطي. فخطة بديلة لا تتحدث إلا عن الطقس ضعيفة. والخطة الجيدة تسمّي البديل لكل لقطات التصوير الخارجي، ونقطة القرار التي يتغير عندها، وماذا يحدث لبقية الجدول عند حدوثه.',
    },
    {
      title: 'اسأل من يعتمد ومتى',
      body: 'أشيع سبب لتجاوز الإنتاج ليس تقنيًا ولا إبداعيًا، بل قرار كان عليه أن ينتقل. اسأل من يستطيع اعتماد النص والنسخة والفيلم النهائي وأي ادعاء عن المنتج، وبأي مسار تتحرك كل واحدة من هذه الموافقات. فإذا كانت الموافقة تعبر المملكة أو تنتظر منطقة زمنية دولية، فإن ذلك المسار ينتمي إلى الجدول.',
    },
    {
      title: 'اسأل ماذا يحدث بعد التسليم',
      body: 'الفيلم الذي ينتهي ثم لا يمكن نشره هو فيلم لم ينتهِ. اسأل أي نسخ تُسلَّم، وبأي لغات، وبأي نسب عرض، وأين تذهب الملفات الأصلية. وهذا سؤال قصير يزيل المرحلة التي تحوّل المشروع المكتمل إلى مشروع غير مكتمل أكثر من غيرها.',
    },
  ]

  const faqData = [
    {
      qEn: 'How long does a corporate film take to produce from start to finish?',
      aEn: 'It depends on scope, not on the subject matter. A film with one location and one speaker is a short production; a film showing a working site, several teams and multiple locations runs across several weeks because pre-production, the shoot days and post-production all lengthen with the number of setups. A producer can give a reliable range once the objective, the locations and the speakers are written down, and a meaningful date once the shooting schedule exists.',
      qAr: 'كم يستغرق إنتاج فيلم مؤسسي من البداية إلى النهاية؟',
      aAr: 'يعتمد على نطاق العمل لا على موضوع الفيلم. فالفيلم بموقع واحد ومتحدث واحد إنتاج قصير، أما الفيلم الذي يعرض موقع عمل وفرقًا ومواقع متعددة فيمتد عبر أسابيع، لأن ما قبل الإنتاج وأيام التصوير وما بعد الإنتاج كلها تطول مع عدد اللقطات. ويستطيع المنتج إعطاء مدى موثوق بعد تدوين الهدف والمواقع والمتحدثين، وتاريخًا ذا معنى بعد وجود جدول التصوير.',
    },
    {
      qEn: 'Can we shorten the production timeline if we need the film quickly?',
      aEn: 'Sometimes, but only by changing scope rather than by working faster. The shoot day is the least compressible part of the job, and rushing it produces unusable coverage that has to be reshot. What can genuinely shorten a production is reducing the number of locations, the number of speakers, the number of review rounds, and the number of final versions — and agreeing those in advance rather than during the project.',
      qAr: 'هل يمكننا تقصير الجدول الزمني إذا احتجنا الفيلم بسرعة؟',
      aAr: 'أحيانًا، لكن ذلك بتغيير نطاق العمل لا بالعمل أسرع. فيوم التصوير أقل أجزاء العمل قابلية للضغط، واستعجاله ينتج تغطية غير صالحة تحتاج إعادة تصوير. وما يمكن تقصيره فعلًا هو تقليل عدد المواقع وعدد المتحدثين وعدد جولات المراجعة وعدد النسخ النهائية — والاتفاق عليها مسبقًا لا أثناء المشروع.',
    },
    {
      qEn: 'How much of the timeline is the actual filming?',
      aEn: 'The shooting days are usually the shortest stage of the whole production. Pre-production has to settle the script, the locations, the people and the schedule before a camera can be turned on, and editing, review, colour, sound, subtitles and delivery all come after the wrap. That is why the number of setups, rather than the number of filming hours, is the number that drives the shoot days.',
      qAr: 'كم من الجدول الزمني يمثل التصوير الفعلي؟',
      aAr: 'أيام التصوير عادة أقصر مراحل الإنتاج كلها. فعلى ما قبل الإنتاج أن يحسم النص والمواقع والأشخاص والجدول قبل أن تُدار الكاميرا، ويأتي المونتاج والمراجعة والتدرّج اللوني والصوت والترجمة والتسليم بعد انتهاء التصوير. ولهذا السبب فإن عدد اللقطات، لا عدد ساعات التصوير، هو الرقم الذي يحرك أيام التصوير.',
    },
    {
      qEn: 'What delays a film project most often?',
      aEn: 'Decisions that sit outside the production. A claim to be signed off, a logo to be cleared, a script to be approved, a location to be confirmed — each is small and each can stop a shoot day from starting. Late-arriving scope and unfinished review rounds run a close second. Weather matters in Saudi Arabia too, which is why the plan for outdoor work needs a written alternative rather than an assumption.',
      qAr: 'ما أكثر ما يؤخر مشروع الفيلم؟',
      aAr: 'القرارات التي تقع خارج الإنتاج. فادعاء يُعتمد، أو شعار يُوافق عليه، أو نص يُدعم، أو موقع يُؤكد — كل منها صغير وكل منها قادر على منع يوم تصوير من أن يبدأ. ويأتي نطاق العمل المتأخر وجولات المراجعة غير المنتهية في المرتبة الثانية القريبة. والطقس مؤثر في السعودية أيضًا، ولهذا تحتاج خطة العمل في الخارج بديلًا مكتوبًا لا افتراضًا.',
    },
    {
      qEn: 'Do we need to be in the Kingdom for the shoot, and does the city change the timeline?',
      aEn: 'Our base is in Al Khobar and we travel to sites across Saudi Arabia, so the production is national rather than local. Travel is planned and budgeted as part of the job, and a shoot in a city outside the Eastern Province adds travel time on top of the shoot days rather than replacing them. If your production is in another city, tell us early, because the route and the crew arrangements affect the shape of the calendar.',
      qAr: 'هل نحتاج أن نكون داخل المملكة للتصوير، وهل تغيّر المدينة الجدول الزمني؟',
      aAr: 'مقرنا في الخبر ونتنقل إلى المواقع في أنحاء السعودية، فالإنتاج وطني لا محلي. ويُخطَّط للسفر ويُخصَّم له كجزء من العمل، والتصوير في مدينة خارج المنطقة الشرقية يضيف وقت سفر فوق أيام التصوير لا بدلاً منها. فإذا كان إنتاجك في مدينة أخرى فأخبرنا مبكرًا، لأن الطريق وترتيبات الطاقم تؤثر في شكل التقويم.',
    },
  ]

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkBrief = isArabic ? 'كيف تكتب بريف إنتاج فيلم' : 'how to brief a production company'
  const linkLocation = isArabic ? 'كيف تجهّز موقع التصوير' : 'how to prepare a location'
  const linkCorporate = isArabic ? 'الأفلام المؤسسية' : 'corporate film production'
  const linkEvents = isArabic ? 'تغطية الفعاليات' : 'event coverage'
  const linkServices = isArabic ? 'كل خدمات الإنتاج' : 'all production services'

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

      {/* The four phases */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? phasesHeadingAr : phasesHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? phasesAr : phasesEn).map((s, i) => (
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

      {/* What extends a timeline */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? driversHeadingAr : driversHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? driversAr : driversEn}
        </p>
      </Section>

      {/* What can be compressed */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? compressHeadingAr : compressHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? compressAr : compressEn}
        </p>
      </Section>

      {/* Questions to ask */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? planningHeadingAr : planningHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? planningAr : planningEn).map((s, i) => (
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
            href={`/${locale}/corporate-film-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkCorporate}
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
            href={`/${locale}/services`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkServices}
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
