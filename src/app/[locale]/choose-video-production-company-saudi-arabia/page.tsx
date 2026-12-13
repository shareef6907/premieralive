import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'choose-video-production-company-saudi-arabia'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'كيف تختار شركة إنتاج فيديو في السعودية'
    : 'How to Choose a Video Production Company'
  const description = isArabic
    ? 'دليل عملي لاختيار شركة إنتاج فيديو في السعودية: ما الذي تسأل عنه، وما الذي تكشفه العينة، والبنود التي يجب تثبيتها قبل التوقيع.'
    : 'A practical guide to choosing a video production company in Saudi Arabia: what to ask, what a test sample reveals, and what to fix before signing.'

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

export default async function ChooseProductionCompanyPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'كيف تختار شركة إنتاج فيديو في السعودية'
    : 'How to choose a video production company in Saudi Arabia'

  const h1En = 'How to Choose a Video Production Company in Saudi Arabia'
  const h1Ar = 'كيف تختار شركة إنتاج فيديو في السعودية'

  const heroEn =
    'Choosing a production company in Saudi Arabia is rarely a comparison of equipment lists. By the time a project reaches the stage where two or three companies are being weighed up, the visible work looks broadly similar and the real differences are hidden in things a client rarely thinks to check: how the company handles a brief it does not like, what happens when the shoot runs over, who owns the raw footage, and whether the person who sold the film will be on site when it is actually filmed. These differences are what determine whether a project ends with a film the business can use for years or with an expensive file nobody can get hold of. This guide is written for the client who has budget, has a deadline, and has decided to make a film — a marketing lead, a founder, a communications manager, or an owner of a business in Khobar, Dammam, Riyadh, or anywhere else in the Kingdom. It sets out a selection process you can run yourself, in a small number of steps, using information that a serious production company should be willing to give you before you commit. It does not rank companies, and it does not describe one specific style of filmmaking as better than another. Its purpose is to help you separate the companies that can deliver your film from the ones that can deliver footage, which are not the same thing. We produce films, corporate videos, TV commercials, event coverage, podcasts, training videos, and photography across Saudi Arabia from our base in Al Khobar, and we travel to sites throughout the Kingdom, so the questions below are the ones we ourselves like clients to ask.'
  const heroAr =
    'اختيار شركة إنتاج في السعودية نادرًا ما يكون مقارنة بين قوائم المعدات. فحين تصل إلى المرحلة التي تجري فيها الموازنة بين شركة أو اثنتين، تبدو الأعمال المرئية متشابهة إلى حد كبير، وتختفي الفروق الحقيقية في أشياء نادرًا ما يفكر العميل في فحصها: كيف تتعامل الشركة مع بريف لا تعجبه، وماذا يحدث إذا تجاوز التصوير وقته المحدد، ومن يملك اللقطات الخام، وهل يكون من عرض الفيلم هو نفسه حاضرًا عند التصوير فعلًا. وهذه الفروق هي التي تحدد ما إذا انتهى المشروع بفيلم تستطيع الشركة استخدامه سنوات، أم بملف باهظ لا يجد أحد وسيلة للوصول إليه. كُتب هذا الدليل لمن يملك الميزانية ولديه موعد نهائي وقرر أن ينتج فيلمًا — مسؤول تسويق أو مؤسس أو مدير اتصالات أو صاحب عمل في الخبر أو الدمام أو الرياض أو أي مكان آخر في المملكة. ويضع لك عملية اختيار تستطيع تنفيذها بنفسك، في عدد قليل من الخطوات، باستخدام معلومات ينبغي لشركة إنتاج جادة أن تكون مستعدة لتقديمها قبل التزامك. وهو لا يرتب الشركات، ولا يصف أسلوبًا واحدًا في صناعة الفيلم على أنه أفضل من غيره. غرضه أن يساعدك على الفصل بين الشركات التي تستطيع تسليم فيلمك وتلك التي تستطيع تسليم لقطات فقط، وهما ليسا الشيء نفسه. ننتج الأفلام وأفلام الشركات والإعلانات التلفزيونية وتغطية الفعاليات والبودكاست وفيديوهات التدريب والتصوير في أنحاء السعودية انطلاقًا من مقرنا في الخبر، ونتنقل إلى المواقع فيأنحاء المملكة، فالأسئلة أدناه هي التي نحب أن يسألها عملاؤنا.'

  const modelHeadingEn = 'What you are actually hiring'
  const modelHeadingAr = 'ما الذي تستدعيه فعليًا'

  const modelEn =
    'A production company is not a rental house with a camera attached, and the distinction matters when you are comparing two of them. Renting equipment gives you a crew for a day and leaves you with the edit, the colour grade, and the music licensing to a third party who has never met your business. Hiring a production company means someone is responsible for the film as a finished piece: the idea, the shot list, the lighting, the sound on set, the edit, and the delivery in every format you actually need. The second arrangement is more expensive in the short term and considerably more useful, because the decisions that determine whether a video works are made once, by the same people, rather than three times in three different rooms. When you speak to a company, you are therefore not buying hours. You are buying a chain of decisions. The useful test is whether that chain stays inside one organisation. Companies that rent gear and outsource post-production can produce good work, but they carry more handovers, and every handover is a place where your brief quietly changes shape. Ask who performs each stage and whether it is the same team you met. You will get a clear answer from any company worth hiring, and a vague one from a company that is assembling a bid from several sources.'
  const modelAr =
    'شركة الإنتاج ليست بيت تأجير معدات مع كاميرا ملحقة به، وهذا التميين مهم عند الموازنة بين شركتين. فاستئجار المعدات يمنحك طاقمًا ليوم واحد ويترك لك المونتاج والتدرّج اللوني وترخيص الموسيقى مع طرف ثالث لم يقابل عملك قط. واستئجار شركة إنتاج يعني أن أحدًا مسؤول عن الفيلم بوصفه منتجًا مكتملًا: الفكرة وقائمة اللقطات والإضاءة والصوت في موقع التصوير والمونتاج والتسليم بكل الصيغ التي تحتاجها فعلًا. والترتيب الثاني أعلى كلفة في الأمد القريب وأكثر نفعًا بدرجة كبيرة، لأن القرارات التي تحدد ما إذا كان الفيديو ناجحًا تُتخذ مرة واحدة على يد الفريق نفسه، لا ثلاث مرات في ثلاث غرف مختلفة. وعندما تتحدث مع شركة، فأنت لا تشتري ساعات، بل تشتري سلسلة قرارات. والمعيار المفيد هو ما إذا كانت تلك السلسلة تبقى داخل منظمة واحدة. فالشركات التي تؤجر المعدات وتسند المونتاج لطرف خارجي قد تنتج عملًا جيدًا، لكنها تحمل عمليات تسليم أكثر، وكل عملية تسليم هو موضع يتغير فيه بريفك بهدوء. اسأل من ينفذ كل مرحلة وهل هو الفريق الذي التقيته. ستحصل على إجابة واضحة من أي شركة تستحق التعاقد، وإجابة غامضة من شركة تبني عرضها من عدة مصادر.'

  const signalsHeadingEn = 'The questions that separate companies'
  const signalsHeadingAr = 'الأسئلة التي تفصل بين الشركات'

  const signalsEn = [
    {
      title: 'Ask to see the raw material, not only the finished reel',
      body: 'A showreel is selected to look good and tells you very little. Ask whether you can watch a complete piece from start to finish, including the parts where nothing happens. A company that has made work it is proud of will show it; a company with only highlights to show usually has a reason for it that will surface later.',
    },
    {
      title: 'Ask who will actually be on your shoot',
      body: 'The proposal is often written by the person who sells, and the shoot is often run by someone else. That is fine, as long as you know which. Ask for the name of the producer who will run the shoot, and ask to meet them before you sign. This is the single cheapest protection available to you, and it removes the most common cause of a disappointing result.',
    },
    {
      title: 'Ask what happens when the shoot overruns',
      body: 'Every shoot overruns sometimes. What matters is the agreed response: who decides to continue, what it costs, and what gets dropped from the shot list if you decide to stop early. A company with a fixed two-day plan and no way to trim it will pressure you to spend; a company that can cut scope will protect your deadline instead.',
    },
    {
      title: 'Ask who owns the footage and how long you keep it',
      body: 'You need to know what happens to the unedited material after the edit is delivered. Some companies hand over everything immediately; others keep raw files indefinitely for their own purposes, and some charge to release them. Ask plainly, and get the answer in the agreement rather than in an email, because raw footage is often the only version of a product launch or a speaker that survives after the campaign ends.',
    },
    {
      title: 'Ask what they need from you, and when',
      body: 'A production company that asks for nothing is a production company that will guess. The honest answer is a list of assets, a list of people who can appear, and a set of dates for decisions that belong to you, such as approving the shot list and the final cut. A company that names those early is telling you it knows where your project can stall.',
    },
    {
      title: 'Ask for a scope you can read in one page',
      body: 'A proposal should state the deliverables, the number of shooting days, the inclusions, and the exclusions, in language a non-specialist can read. If the document requires a glossary to interpret, the commercial terms are probably also unclear. Ask for the exclusions explicitly, because the exclusion is where the argument at the end of a project usually lives.',
    },
    {
      title: 'Ask how they will handle the film in Arabic',
      body: 'If your audience includes Arabic speakers, this is not a translation step you should leave to the end. Ask who writes and records the Arabic version, and whether the original audio is still recorded cleanly. Rebuilding a film in a second language after it has been shot is expensive and usually produces a worse result than planning for it from the beginning.',
    },
  ]

  const signalsAr = [
    {
      title: 'اطلب رؤية المادة الخام لا شريط الأعمال النهائي فقط',
      body: 'شريط الأعمال مُنتقى ليبدو جيدًا، ولا يخبرك بشيء كثير. اسأل هل يمكنك مشاهدة عمل كامل من أوله إلى آخره، بما في ذلك الأجزاء التي لا يحدث فيها شيء. الشركة التي أنتجت عملًا تفخر به ستعرضه، والشركة التي لا تملك سوى مقاطع مختارة عادةً لها سبب سيظهر لاحقًا.',
    },
    {
      title: 'اسأل من سيكون في تصويرك فعليًا',
      body: 'العرض يُكتب غالبًا من كتب البيع، والتصوير يُدار غالبًا من شخص آخر. هذا مقبول ما دمت تعرف ذلك. اطلب اسم المنتج الذي سيقود التصوير، واطلب لقاؤه قبل التوقيع. هذه أرخص حماية متاحة لك، وتزيل السبب الأكثر شيوعًا لنتيجة مخيبة.',
    },
    {
      title: 'اسأل ماذا يحدث إذا تجاوز التصوير وقته',
      body: 'كل تصوير يتجاوز وقته أحيانًا. المهم هو المتفق عليه: من يقرر الاستمرار، وما تكلفته، وما الذي يُحذف من قائمة اللقطات إذا قررت التوقف مبكرًا. الشركة التي تلتزم بيومين ثابتين بلا وسيلة للاختصار ستضغط عليك لتنفق، والشركة التي تستطيع تخفيض النطاق ستحمي موعدك النهائي بدلًا من ذلك.',
    },
    {
      title: 'اسأل من يملك اللقطات وكم تحتفظ بها',
      body: 'تحتاج أن تعرف ما يحدث للمادة غير المونتجة بعد تسليم المونتاج. فبعض الشركات تسلّم كل شيء فورًا، وبعضها يحتفظ بالملفات الخام إلى أجله الخاص، وبعضها يفرض رسومًا لتحريرها. اسأل بوضوح، واحصل على الإجابة في الاتفاق لا في رسالة بريد، لأن اللقطات الخام غالبًا هي النسخة الوحيدة من إعلان منتج أو كلمة محاضرة تبقى بعد انتهاء الحملة.',
    },
    {
      title: 'اسأل عمّا يحتاجونه منك ومتى',
      body: 'شركة الإنتاج التي لا تطلب شيئًا هي شركة ستخمّن. والإجابة الصادقة هي قائمة مواد، وقائمة أشخاص يمكن ظهورهم، ومواعيد للقرارات التي تخصك مثل اعتماد قائمة اللقطات والنسخة النهائية. والشركة التي تسمّي هذه مبكرًا تخبرك إنها تعرف أين يمكن لمشروعك أن يتعثر.',
    },
    {
      title: 'اسأل عن نطاق عمل تقرؤه في صفحة واحدة',
      body: 'يجب أن يذكر العرض المخرجات وعدد أيام التصوير والمشمولات وغير المشمولات بلغة يستطيع غير المتخصص قراءتها. فإذا احتاج المستند إلى معجم لفهمه، فالشروط التجارية غالبًا مبهمة أيضًا. اطلب غير المشمولات صراحة، فغير المشمول هو موضع الخلاف في نهاية المشروع عادةً.',
    },
    {
      title: 'اسأل كيف سيتعاملون مع الفيلم بالعربية',
      body: 'إذا كان جمهورك يشمل الناطقين بالعربية، فهذه ليست خطوة ترجمة تتركها إلى النهاية. اسأل من يكتب النسخة العربية ويسجلها، وهل يُسجَّل الصوت الأصلي نظيفًا. وإعادة بناء فيلم بلغة ثانية بعد تصويره مكلفة وتنتج عادةً نتيجة أسوأ من التخطيط لها منذ البداية.',
    },
  ]


  const testHeadingEn = 'The test sample, and what it tells you'
  const testHeadingAr = 'العينة التجريبية وما تكشفه'

  const testEn =
    'Some companies will shoot a short test piece for you, and it is the most informative part of the whole process — but only if you treat it as a test of the working relationship rather than as a free sample of the final film. A useful test is short: one location, one person talking, one problem that has to be solved, such as a room with difficult light or a busy corridor outside. It is long enough to reveal how the team plans, how they communicate with you during the shoot, and how they respond when something does not go to plan. What you are watching for is not only the image. It is whether they ask you questions before they start, whether the person who met you is the person directing on the day, whether they show you the rough cut before the final cut, and whether they explain their choices in terms you can act on. A company that treats a test as a chance to impress you with one beautiful shot is showing you something different from a company that treats it as a chance to show you how they work. Both can produce good films. Only one of them is telling you what your project will be like.'
  const testAr =
    'بعض الشركات ستصوّر لك عينة تجريبية قصيرة، وهي أكثر جزء مفيد في العملية كلها، لكن ذلك فقط إذا تعاملتها كاختبار لعلاقة العمل لا كعيّنة مجانية من الفيلم النهائي. والعينة المفيدة قصيرة: موقع واحد، وشخص واحد يتكلم، ومشكلة واحدة لا بد من حلها، مثل غرفة بإضاءة صعبة أو ممر مزدحم في الخارج. وهي طويلة بما يكفي لتكشف كيف يخطط الفريق، وكيف يتواصل معك أثناء التصوير، وكيف يستجيب حين لا يسير شيء كما هو مخطط. وما تراقبه ليس الصورة وحدها، بل هل يسألونك أسئلة قبل أن يبدؤوا، وهل من التقى بك هو من يقود التصوير في اليوم، وهل يعرضون عليك النسخة الأولية قبل النهائية، وهل يشرحون اختياراتهم بصيغة يمكنك التصرف بناءً عليها. الشركة التي تتعامل مع العينة كفرصة لتبهرنا بلقطة واحدة جميلة تعرض شيئًا مختلفًا عن شركة تتعامل معها كفرصة لتعرض كيف تعمل. وكلاهما يستطيع إنتاج أفلام جيدة، لكن واحدهما فقط يخبرك كيف سيكون مشروعك.'

  const contractHeadingEn = 'Put the important things in writing'
  const contractHeadingAr = 'دوّن المهم في الاتفاق'

  const contractEn =
    'Most disagreements about a video project are not creative. They are about what was assumed. The agreement should name the deliverables precisely, because "a promotional video" covers a single edit for one platform and a multi-format package with cutdowns for several, and the difference between those two is the difference between a project that gets used and one that sits on a drive. It should state the shooting days, the number of locations, what happens if the shoot needs an additional day, what is excluded, and what the client must provide. It should say how many rounds of revisions are included and what triggers an additional round, because revision rounds are the most common place where a production budget quietly disappears. It should specify the delivery formats, the resolution and aspect ratios you need, the language versions, and the handover of the raw material. It should state the ownership of the final film and what happens to the raw footage after delivery. And it should set out how either side ends the agreement if the project stops, which is the clause that protects you most if the internal priority changes halfway through. None of this needs to be adversarial. Most production companies will welcome a clear agreement, because it is the same protection for them: it removes the ambiguity that turns a normal conversation into a dispute. If a company resists writing down these points, that reaction is itself the most useful information you will receive in the whole selection process.'
  const contractAr =
    'معظم الخلافات حول مشروع فيديو ليست إبداعية، بل تتعلق بما كان مفترضًا. وينبغي أن يذكر الاتفاق المخرجات بدقة، لأن عبارة "فيديو ترويجي" تغطي نسخة واحدة لمنصة واحدة أو حزمة بصيغ متعددة مع نسخ مختصرة لعدة منصات، والفرق بين الأمرين هو الفرق بين مشروع يُستخدم وآخر يبقى في مجلد. وينبغي أن يحدد أيام التصوير وعدد المواقع، وماذا يحدث إذا احتاج التصوير يومًا إضافيًا، وما هو مستثنى، وما يجب أن يقدمه العميل. وينبغي أن يذكر عدد جولات التعديلات المشمولة وما الذي يُطلق جولة إضافية، فجولات التعديل هي المكان الأكثر شيوعًا الذي تختفي فيه ميزانية الإنتاج بهدوء. وينبغي أن يحدد صيغ التسليم والدقة ونسب الأبعاد التي تحتاجها ولغات النسخ وتسليم المادة الخام. وينبغي أن يحدد ملكية الفيلم النهائي وماذا يحدث للقطات الخام بعد التسليم. وينبغي أن يضع آلية انتهاء الاتفاق من أي طرف إذا توقف المشروع، وهي البند الذي يحميك أكثر حين تتغير الأولويات الداخلية في منتصف المشروع. ولا يحتاج أي من هذا إلى أن يكون تصادميًا. فمعظم شركات الإنتاج ترحب باتفاق واضح، لأنه الحماية نفسها بالنسبة إليها: فهو يزيل الغموض الذي يحوّل محادثة عادية إلى خلاف. وإذا رفضت شركة تدوين هذه النقاط، فإن هذا الرفض بحد ذاته هو المعلومة الأكثر فائدة التي ستتلقاها في عملية الاختيار كلها.'

  const timelineHeadingEn = 'The commercial picture, and the two numbers that matter'
  const timelineHeadingAr = 'الجانب التجاري والرقمان المهمان'

  const timelineEn =
    'Price is usually the last thing discussed and the first thing that decides, so it is worth being clear about what you are actually comparing when two quotes arrive. Two proposals for the same film can look very different on paper while describing a very similar piece of work: one may include a location scout, a day of filming with two cameras, an edit with sound design and music, and delivery in several formats, while another may describe the same outcome in fewer words. Compare on deliverables rather than on total, because a lower number that omits the things you need is not a cheaper film, it is a different film. Two things carry more weight than the rest. The first is the number of shooting days, because it sets the ceiling on how many ideas can be attempted and how many mistakes can be absorbed; a single day cannot deliver the range of a two-day shoot. The second is the number of revision rounds included, because that is where the scope of the project quietly expands, and it is the first place to agree a limit. Ask every company quoting to state both numbers plainly. A company that answers clearly on both is telling you that it has a production process behind the quote, rather than a number assembled to match the competition. We do not publish prices on this site, because the cost of a film depends on the scope, the number of shooting days, the locations, and the crew required — but any company you speak to should be willing to explain how their quote is built, and to tell you plainly which line items would move if your scope changed.'
  const timelineAr =
    'السعر هو آخر ما يُناقش وأول ما يقرر، فيستحق الأمر أن يكون واضحًا فيما تقارنه فعليًا عند وصول عرضين. فقد يبدو عرضان لفي نفسهما مختلفًا جدًا على الورق ووصفين لعمل متقارب جدًا: أحدهما قد يشمل استطلاع الموقع ويوم تصوير بكاميرتين ومونتاج مع معالجة صوت وموسيقى وتسليمًا بصيغ متعددة، والآخر قد يصف النتيجة نفسها بكلمات أقل. فقارن على المخرجات لا على الإجمالي، لأن الرقم الأقل الذي يحذف ما تحتاجه ليس فيلمًا أرخص بل فيلم مختلف. وأمران يحملان وزنًا أكبر من البقية. الأول هو عدد أيام التصوير، لأنه يحدد السقف لأفكار يمكن تجربتها وأخطاء يمكن استيعابها؛ فاليوم الواحد لا يستطيع أن يقدم مدى اليومين. والثاني هو عدد جولات التعديلات المشمولة، لأنه المكان الذي يتوسع فيه نطاق المشروع بهدوء، وهو أول ما ينبغي الاتفاق على حده. اطلب من كل شركة تعرض أن تذكر الرقمين بوضوح. الشركة التي تجيب بوضوح عنهما تخبرك أن خلف العرض عملية إنتاج، لا رقمًا جُمّع ليطابق المنافسة. ولا ننشر أسعارًا على هذا الموقع، لأن تكلفة الفيلم تعتمد على النطاق وعدد أيام التصوير والمواقع وطاقم العمل اللازم، لكن أي شركة تتحدث إليها ينبغي أن تكون مستعدة لشرح كيف بُني عرضها، ولتقول لك بصراحة أي البنود ستتحرك إذا تغيّر نطاقك.'

  const faqData = [
    {
      qEn: 'How many production companies should I approach?',
      aEn: 'Two or three is usually enough, and more than that rarely improves the decision. The purpose of asking several companies is not to find the cheapest, but to find out what the project actually involves when you describe it properly, and to have a real alternative when one quote or one timeline does not suit you. Once you have two written proposals that answer the same questions, you can compare them on the same terms.',
      qAr: 'كم شركة إنتاج ينبغي أن أتواصل معها؟',
      aAr: 'شركتان أو ثلاث كافية عادةً، وأكثر من ذلك نادرًا ما يحسن القرار. فالغرض من سؤال عدة شركات ليس най الأرخص، بل أن تعرف ما يتطلبه المشروع فعلًا حين تصفه وصفًا صحيحًا، وأن يكون لديك بديل حقيقي حين لا يناسبك عرض واحد أو جدول زمني واحد. ومتى حصلت على عرضين مكتوبين يجيبان عن الأسئلة نفسها، استطعت المقارنة بينهما على الأسس نفسها.',
    },
    {
      qEn: 'Should I choose the company that shows the best showreel?',
      aEn: 'A showreel tells you whether a company can make something beautiful; it does not tell you whether they can make your film. It is worth asking to watch a complete piece from start to finish, including the quiet parts, and to pay more attention to how the team explains its decisions than to how the footage looks in the first ten seconds. You are also buying a working relationship, and that is much better judged in a conversation than in a highlight reel.',
      qAr: 'هل ينبغي أن أختار الشركة التي تعرض أفضل شريط أعمال؟',
      aAr: 'شريط الأعمال يخبرك بأن الشركة تستطيع صنع شيء جميل، ولا يخبرك بأنهم يستطيعون صنع فيلمك. ويستحق الأمر أن تطلب مشاهدة عمل كامل من أوله إلى آخره بما في ذلك الأجزاء الهادئة، وأن تنتبه أكثر إلى كيف يشرح الفريق قراراته مما تنتبه إلى مظهر اللقطات في أول عشر ثوانٍ. فأنت تشتري أيضًا علاقة عمل، وهي تُحكم بالحديث لا بشريط الأعمال.',
    },
    {
      qEn: 'What should I have ready before I approach a company?',
      aEn: 'The objective of the film, who it is for, where it will be used, who can appear on camera, and any date that is fixed. You do not need a finished brief. Most production companies can develop the treatment themselves, and the more precisely you describe the audience and the intended use, the more useful their response will be. Writing the brief yourself in detail is covered in our guide to briefing a production company.',
      qAr: 'ما الذي ينبغي أن أجهّزه قبل التواصل مع شركة؟',
      aAr: 'هدف الفيلم، ومن هو جمهوره، وأين سيُستخدم، ومن يمكنه الظهور أمام الكاميرا، وأي تاريخ ثابت. ولا تحتاج بريفًا مكتملًا. فمعظم شركات الإنتاج تستطيع تطوير المعالجة بنفسها، وكلما وصفت الجمهور والاستخدام المقصود بدقة كان ردها أنفع. أما كتابة البريف بالتفصيل فيغطيها دليلنا عن كتابة بريف إنتاج فيلم.',
    },
    {
      qEn: 'Do I need a local company, or can I hire one from another city?',
      aEn: 'Location matters less than most people expect, because a production company working outside its home city brings the same crew and the same process. What does matter is whether the team can be on site for the whole shoot, and whether they can reach you if a problem arises on the day. A company based in Al Khobar that travels across Saudi Arabia and a company based in another city that comes to Al Khobar both work, provided the arrangement is that the crew is present and accountable during filming.',
      qAr: 'هل أحتاج شركة محلية أم يمكنني التعاقد مع شركة من مدينة أخرى؟',
      aAr: 'الموقع أقل أهمية مما يظن كثيرون، فشركة الإنتاج التي تعمل خارج مدينتها تجلب الطاقم نفسه والعملية نفسها. والمهم فعلًا هو ما إذا كان الفريق حاضرًا في الموقع طوال التصوير، وقدرة الوصول إليك عند وقوع مشكلة في اليوم. فشركة مقرها في الخبر تسافر في أنحاء السعودية، وشركة مقرها في مدينة أخرى تسافر إلى الخبر، وكلاهما يعمل بشرط أن يكون الطاقم حاضرًا ومساءلًا أثناء التصوير.',
    },
    {
      qEn: 'Can one company make both the film and the website for it?',
      aEn: 'They can, and it sometimes makes sense when the film is for a website that the same company is building. The value is that the two are designed together: the format, the length, and the structure of the film follow from how the page works, rather than being adapted afterwards. If the film is for broadcast or social distribution instead, it is better judged on its production capability than on whether the same company also builds websites.',
      qAr: 'هل يمكن لشركة واحدة أن تنتج الفيلم والموقع الخاص به؟',
      aAr: 'يمكنها، وقد يكون ذلك منطقيًا حين يكون الفيلم لموقع تبنيه الشركة نفسها. وقيمته أن الأمرين يُصممان معًا: فتُشتق الصيغة والمدة وبنية الفيلم من طريقة عمل الصفحة بدل أن تُكيَّف بعد ذلك. أما إذا كان الفيلم للبث أو للنشر على وسائل التواصل، فيُحكم على الشركة بقدرتها الإنتاجية لا على كونها تبني مواقع أيضًا.',
    },
  ]

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkBrief = isArabic ? 'كيف تكتب بريف إنتاج فيلم' : 'how to brief a production company'
  const linkLocation = isArabic ? 'كيف تجهّز موقعك للتصوير' : 'how to prepare a shoot location'
  const linkCorporate = isArabic ? 'الأفلام المؤسسية' : 'corporate video production'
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

      {/* What you are actually hiring */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? modelHeadingAr : modelHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? modelAr : modelEn}
        </p>
      </Section>

      {/* The questions that separate companies */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? signalsHeadingAr : signalsHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? signalsAr : signalsEn).map((s, i) => (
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

      {/* The test sample */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? testHeadingAr : testHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? testAr : testEn}
        </p>
      </Section>

      {/* Put the important things in writing */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? contractHeadingAr : contractHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? contractAr : contractEn}
        </p>
      </Section>

      {/* The commercial picture */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? timelineHeadingAr : timelineHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? timelineAr : timelineEn}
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
      <Section elevated>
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
