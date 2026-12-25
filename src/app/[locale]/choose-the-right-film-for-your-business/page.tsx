import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'choose-the-right-film-for-your-business'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'كيف تختار الفيلم المناسب لعملك | بريمييرا لايف'
    : 'How to Choose the Right Film for Your Business | Premiera Live'
  const description = isArabic
    ? 'دليل عملي لاختيار نوع الفيديو المناسب لشركتك: فيلم مؤسسي أو إعلان تلفزيوني أو وثائقي أو تغطية فعاليات أو بودكاست أو فيديو تدريب.'
    : 'A practical guide to choosing the right video for your business: corporate film, TV commercial, documentary, event coverage, podcast or training video.'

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

export default async function ChooseRightFilmPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic
    ? 'اختيار الفيلم المناسب لعملك'
    : 'Choosing the right film for your business'

  const h1En = 'How to Choose the Right Film for Your Business'
  const h1Ar = 'كيف تختار الفيلم المناسب لعملك'

  const heroEn =
    'Most companies that approach a production company do not arrive with a blank page. They arrive with a half-formed feeling: the sales team says we need a video, the marketing team says we need something for social, the operations team says nobody understands how we work, and the founder says we should look more premium. Those are four different problems, and they lead to four very different films. Picking the wrong one is the most common and most expensive mistake in this industry, and it is usually made before anyone picks up a camera. The reason it is expensive is not the cost of the shoot. It is that a well-made film which answers the wrong question performs exactly as badly as a badly-made one, and it often takes a full production cycle before anyone realises the problem. This guide is written for the person who has to decide: a founder, a marketing lead, or a business owner. It starts from the job rather than the format, because the format is the last decision and the goal is the first one. It explains what each type of film is genuinely good at, what it is genuinely bad at, and how to tell which problem you actually have before you commission anything. We produce films and video across Saudi Arabia from our base in Al Khobar, and we work with clients in Riyadh, Jeddah, Dammam and other cities, so what follows is drawn from how these decisions play out in real projects rather than from a list of deliverables.'
  const heroAr =
    'لا تصل معظم الشركات التي تتواصل مع شركة إنتاج بصفحة فارغة. تصل بإحساس نصف مشكّل: فريق المبيعات يقول إننا نحتاج فيديو، وفريق التسويق يقول إننا نحتاج شيئًا لمنصات التواصل، وفريق العمليات يقول إن أحدًا لا يفهم كيف نعمل، والمؤسس يقول إننا ينبغي أن نبدو أكثر رقيًّا. وهذه أربع مشكلات مختلفة، تقود إلى أربعة أنواع مختلفة من الأفلام. وخطأ الاختيار هو الخطأ الشائع والأثمن في هذه الصناعة، وغالبًا ما يقع قبل أن يحمل أحد كاميرا. وخطأ الاختيار مكلف لا لأن تكلفة التصوير مرتفعة، بل لأن الفيلم المتقن الذي يجيب عن السؤال الخطأ لا يؤدي أكثر مما يؤديه الفيلم الرديء، وغالبًا لا يتضح الخطأ إلا بعد أن تمر دورة إنتاج كاملة. كُتب هذا الدليل لمن يقرّر: مؤسس، أو مسؤول تسويق، أو صاحب عمل. يبدأ من الوظيفة لا من الصيغة، لأن الصيغة هي القرار الأخير والهدف هو الأول. ويشرح ما هو كل نوع من الأفلام جيد فيه حقًا، وما هو ضعيف فيه حقًا، وكيف تعرف أي مشكلة لديك فعلًا قبل أن تكلّف أي إنتاج. ننتج الأفلام والفيديو في أنحاء السعودية انطلاقًا من مقرنا في الخبر، ونعمل مع عملاء في الرياض وجدة والدمام ومدن أخرى، فكل ما يلي مبني على كيفية وقوع هذه القرارات في مشاريع حقيقية لا على قائمة مخرجات.'

  const goalHeadingEn = 'Start with the job, not the format'
  const goalHeadingAr = 'ابدأ من الوظيفة لا من الصيغة'

  const goalEn =
    'The most useful question to ask a production company is not what formats you deliver. It is what you need the film to change. Every decision below follows from that answer. If you need people to understand what your company does and why it matters, the job is explanation, and the format that serves explanation is the one built around an interview and a walkthrough. If you need people to buy a specific product, the job is persuasion, and the format is short and repeatable. If you need to show a process that happens behind closed doors, the job is access, and the format is the one that gets a crew into the space where the process actually happens. If you need to keep people updated about what you did, the job is coverage, and the format is fast and edited the same day. If you need to train people who work for you, the job is instruction, and the format is short, repeatable and searchable. If you need to build a reputation over years rather than a quarter, the job is narrative, and the format is the longest and most patient one. These jobs sound similar and are not interchangeable. A film that explains is rarely a film that persuades, and a film that persuades is usually a bad training tool, because a persuasive film assumes the viewer is a potential customer while a training film assumes the viewer already works there. The mistake is rarely ignorance. It is that the request arrives as a format request — we need a corporate film, we need a commercial, we need content for Instagram — before anyone has stated the job. When you can state the job in a sentence, the format becomes obvious, and often the format you thought you needed turns out to be the wrong tool for the job you actually have.'
  const goalAr =
    'السؤال الأنفع أن تطرحه على شركة إنتاج ليس ما هي الصيغ التي تقدّمونها، بل ما الذي ينبغي أن يغيّره الفيلم. وكل قرار يعرض أدناه ينبع من هذه الإجابة. فإذا احتجت أن يفهم الناس ما تفعله شركتك ولماذا يهم، فالوظيفة هي التوضيح، والصيغة التي تخدم التوضيح هي التي تُبنى حول مقابلة وجولة في العمل. وإذا احتجت أن يشتري الناس منتجًا بعينه، فالوظيفة هي الإقناع، والصيغة قصيرة وقابلة للتكرار. وإذا احتجت أن تُظهر عملية تحدث خلف الأبواب المغلقة، فالوظيفة هي الوصول، والصيغة هي التي تُدخل طاقمًا إلى المكان حيث تحدث العملية فعلًا. وإذا احتجت أن تُطلع الناس على ما أنجزته، فالوظيفة هي التغطية، والصيغة سريعة وتُحرَّر في اليوم نفسه. وإذا احتجت أن تدرّب من يعملون لديك، فالوظيفة هي التعليم، والصيغة قصيرة وقابلة للتكرار وقابلة للبحث. وإذا احتجت أن تبني سمعة على سنوات لا على ربع سنة، فالوظيفة هي السرد، والصيغة هي أطولها وأصلبها صبرًا. هذه الوظائف تبدو متقاربة وليست كذلك. فالفيلم الذي يشرح نادرًا ما يكون فيلمًا يقنع، والفيلم الذي يقنع يكون أداة تدريب سيئة غالبًا، لأن الفيلم الإقناعي يفترض أن المشاهد عميل محتمل بينما فيلم التدريب يفترض أن المشاهد يعمل لدىك أصلًا. والخطأ ليس غالبًا الجهل، بل أن الطلب يصل صيغة قبل أن يُقال ما الوظيفة. فإذا استطعت أن تقول الوظيفة في جملة واحدة، تصبح الصيغة واضحة، وغالبًا ما تكون الصيغة التي ظننتَ أنك تحتاجها الأداة الخاطئة للوظيفة التي لديك فعلًا.'

  const mapHeadingEn = 'Which film fits which job'
  const mapHeadingAr = 'أي فيلم يناسب أي وظيفة'

  const mapEn = [
    {
      title: 'Corporate film — the job is explanation',
      body: 'A corporate film explains who you are and how you work, to an audience that mostly does not know you yet: clients evaluating a supplier, a partner assessing risk, a new hire learning what the company does. It is built around an interview and a walkthrough, and it usually needs real access to your operation rather than a controlled set. It is the wrong choice when you need a specific offer to convert in the moment, because a corporate film is made to be watched deliberately and shared once, not to be interrupted halfway through on a phone.',
    },
    {
      title: 'TV commercial — the job is persuasion',
      body: 'A commercial is built to move a viewer from a feeling to an action in a fixed span of time. That constraint is the whole craft: one message, one product, one feeling, and a structure that works whether the viewer watches to the end or scrolls past after three seconds. It needs a clear product and a single idea, which is why the strongest commercials come from businesses that already know what they sell. It is the wrong choice when you have a complicated service that cannot be reduced to one idea, or when the real goal is internal understanding rather than external demand.',
    },
    {
      title: 'Documentary — the job is access and trust',
      body: 'A documentary earns attention by letting a subject speak for itself, and it depends on permission, patience and a willingness to film things that were not planned. It works when there is a genuine story in the work itself — a craft, a process, a community, a way of doing things that competitors cannot copy — and it is the format that regularly holds a viewer longer than a scripted piece. It is the wrong choice for a company whose advantage is a price, a feature list, or a service it delivers the same way as everyone else.',
    },
    {
      title: 'Event coverage — the job is evidence',
      body: 'Coverage records what happened while it happened, which makes it the fastest and most complete format for stakeholders, press and social channels at the same time. Its strength is volume and immediacy: highlights, short vertical clips for social, a longer edit for people who want the shape of the day, and stills that can be used for months afterwards in sales and recruitment material. It is the wrong choice when the message has to be precise, because a day of real events cannot be edited into a single argument without losing what made it real.',
    },
    {
      title: 'Podcast production — the job is depth and frequency',
      body: 'A podcast is not a single film but a repeatable series, and it compounds: episodes accumulate, they are searchable, and they are consumed by people who actively chose to listen. It suits companies whose expertise is the product, whose customers ask long questions, or whose team has something worth saying at length. It is the wrong choice when the goal is immediate reach, because podcast audiences grow slowly and listen in a format that is not scrollable. What makes it work in Saudi Arabia is that the language choice matters: an Arabic podcast reaches a different audience than an English one, and most businesses need both before they need more episodes.',
    },
    {
      title: 'Training video — the job is instruction',
      body: 'A training video exists to change behaviour rather than to persuade anyone, and that changes every decision about it. It is written for someone who already works for you, it assumes a shared vocabulary, and it is structured so that a specific person can find the specific part they need and watch it again in under three minutes. It is the wrong choice when the goal is to attract new customers, because an audience outside the company has no reason to sit through it and no context to follow it.',
    },
  ]

  const mapAr = [
    {
      title: 'الفيلم المؤسسي — الوظيفة هي التوضيح',
      body: 'يشرح الفيلم المؤسسي من أنتم وكيف تعملون، لجمهور لا يعرفكم بعد: عميل يقيّم مورّدًا، أو شريك يقدر المخاطر، أو موظف جديد يتعلم ما تفعله الشركة. ويُبنى حول مقابلة وجولة في العمل، ويحتاج عادةً وصولًا حقيقيًا إلى عملياتكم لا إلى مشهد مسيطر عليه. وهو الخيار الخطأ حين تحتاجون عرضًا بعينه للتحويل في اللحظة، لأن الفيلم المؤسسي يُصنع ليُشاهد بتأنٍ مرة واحدة، لا ليُقاطَع في منتصفه على الهاتف.',
    },
    {
      title: 'الإعلان التلفزيوني — الوظيفة هي الإقناع',
      body: 'الإعلان التلفزيوني مبنيّ لينقل المشاهد من مشاعر إلى فعل في مدة محددة. وهذا القيد هو الحرفة كلها: رسالة واحدة، ومنتج واحد، وشعور واحد، وبنية تعمل سواء شاهد المشاهد النهاية أو مرّ بجانبه بعد ثلاث ثوانٍ. ويحتاج منتجًا واضحًا وفكرة واحدة، ولهذا تأتي أقوى الإعلانات من أعمال تعرف أصلًا ما تبيعه. وهو الخيار الخطأ حين تكون خدمتك معقدة ولا يمكن اختزالها في فكرة واحدة، أو حين يكون الهدف الحقيقي هو الفهم الداخلي لا الطلب الخارجي.',
    },
    {
      title: 'الفيلم الوثائقي — الوظيفة هي الوصول والثقة',
      body: 'يستمد الفيلم الوثائقي الانتباه حين يترك الموضوع يتحدث عن نفسه، ويعتمد على الإذن والصبر والاستعداد لتصوير ما لم يُخطَّط له. وينجح حين تكون هناك قصة حقيقية في العمل نفسه — حرفة، أو عملية، أو مجتمع، أو طريقة في العمل لا يستطيع المنافسون نسخها — وهو الصيغة التي تمسك المشاهد أطول من العمل المكتوب عادةً. وهو الخيار الخطأ لشركة ميزتها سعر أو قائمة مزايا أو خدمة تقدمها بالطريقة نفسها التي يقدمها الجميع غيرها.',
    },
    {
      title: 'تغطية الفعاليات — الوظيفة هي التوثيق',
      body: 'تسجّل التغطية ما حدث أثناء وقوعها، وهذا يجعلها أسرع صيغة وأكثرها اكتمالًا لتخدم أصحاب المصلحة والصحافة ومنصات التواصل في وقت واحد. وقوتها في الكمية والفورية: أبرز اللقطات، ومقاطع عمودية قصيرة للمنصات، وتحرير أطول لمن يريد شكل اليوم، وصور ثابتة تُستخدم لأشهر بعد ذلك في مادة المبيعات والتوظيف. وهي الخيار الخطأ حين يجب أن تكون الرسالة دقيقة، لأن يومًا من الأحداث الحقيقية لا يمكن تحريره إلى حجة واحدة دون أن يفقد ما جعله حقيقيًا.',
    },
    {
      title: 'إنتاج البودكاست — الوظيفة هي العمق والتكرار',
      body: 'البودكاست ليس فيلمًا واحدًا بل سلسلة قابلة للتكرار، وهو متراكم: الحلقات تتراكم، وقابلة للبحث، ويستهلكها من اختاروا الاستماع فعلًا. ويناسب الشركات التي تكون خبرتها هي المنتج، أو التي يسأل عملاؤها أسئلة طويلة، أو التي لدى فريق ما يقوله عن قرب. وهو الخيار الخطأ حين يكون الهدف وصولًا فوريًا، لأن جمهور البودكاست ينمو ببطء ويُستهلك بصيغة غير قابلة للتمرير. وما ينجحه في السعودية أن اختيار اللغة مهم: بودكاست عربي يصل إلى جمهور مختلف عن الإنجليزي، ومعظم الأعمال تحتاج الاثنين قبل أن تحتاج حلقات أكثر.',
    },
    {
      title: 'فيديو التدريب — الوظيفة هي التعليم',
      body: 'يُوجد فيديو التدريب ليغيّر السلوك لا ليقنع أحدًا، وهذا يغيّر كل قرار فيه. يُكتب لمن يعملون بالفعل لدى الشركة، ويفترض مفردات مشتركة، ويُبنى بحيث يستطيع شخص محدد أن يجد الجزء الذي يحتاجه ويعيد مشاهدته في أقل من ثلاث دقائق. وهو الخيار الخطأ حين يكون الهدف جذب عملاء جدد، فالجمهور خارج الشركة لا يجد سببًا لمتابعته ولا سياقًا يفهمه.',
    },
  ]

  const mistakeHeadingEn = 'The mistakes that cost the most'
  const mistakeHeadingAr = 'الأخطاء التي تكلّف أكثر'

  const mistakeEn = [
    {
      title: 'Commissioning the format before the job',
      body: 'Asking for a corporate film when the real need is a recruiting video, or asking for a commercial when the need is a product people cannot yet understand, guarantees that you will get a well-made film aimed at the wrong audience. The cost is not visible on the invoice. It appears later as a film nobody acts on.',
    },
    {
      title: 'Filming without a real subject',
      body: 'The most common failure in corporate and commercial work is a production that is beautifully made and about nothing, because nobody identified the specific thing that makes this business different: the process, the material, the person, the moment, or the result the company is actually proud of. Finding that subject is the hardest and most valuable part of pre-production, and it is a business conversation rather than a camera problem.',
    },
    {
      title: 'Writing for one language and translating the other',
      body: 'A film written in English and subtitled or dubbed into Arabic is a translation, and translations of scripts lose the rhythm that makes a film work. If your audience in Saudi Arabia is primarily Arabic-speaking, the script has to be written in Arabic first and then adapted for English, not the other way round. Both versions should be written, and both should be shot or recorded with the same care.',
    },
    {
      title: 'Shooting for the launch and forgetting the library',
      body: 'A single shoot can produce material for a year of use, but only if it is planned that way: clean space for vertical clips, room for close-ups without the speaker visibly swallowing, and subjects framed so they can be cut against each other later. If the shoot is planned only for the film being made that day, the rest of the material is unusable and the next campaign starts from zero.',
    },
    {
      title: 'Choosing the moment badly',
      body: 'A corporate film launched in a quiet month competes with nothing. A recruitment film published when a team is actually hiring reaches people who are reading. A documentary is often strongest when the company has something new to announce, and a commercial works best when there is a reason for people to be looking at your category. Timing is not a marketing afterthought, it is part of the brief.',
    },
  ]

  const mistakeAr = [
    {
      title: 'تكليف الصيغة قبل الوظيفة',
      body: 'أن تطلب فيلمًا مؤسسيًا والحاجة الحقيقية فيلم توظيف، أو أن تطلب إعلانًا تلفزيونيًا والحاجة منتج لا يفهمه الناس بعد، يضمن لك فيلمًا متقنًا موجّهًا إلى الجمهور الخطأ. وهذه الكلفة لا تظهر في الفاتورة، بل تظهر لاحقًا كفيلم لا يتخذ أحد على أساسه أي إجراء.',
    },
    {
      title: 'التصوير دون موضوع حقيقي',
      body: 'أشيع فشل في الأعمال المؤسسية والإعلانية إنتاج متقن لا شيء، لأن أحدًا لم يحدد الشيء المحدد الذي يجعل هذا العمل مختلفًا: العملية، أو المادة، أو الشخص، أو اللحظة، أو النتيجة التي تفخر بها الشركة فعلًا. وإيجاد ذلك الموضوع هو أصعب جزء وأكثره قيمة في مرحلة ما قبل الإنتاج، وهو حوار عمل لا مشكلة كاميرا.',
    },
    {
      title: 'الكتابة بلغة واحدة وترجمة الأخرى',
      body: 'الفيلم المكتوب بالإنجليزية والمعلَّم أو المدبلج بالعربية ترجمة، وترجمات السيناريو تفقد الإيقاع الذي يجعل الفيلم يعمل. فإذا كان جمهورك في السعودية عربيًا بالدرجة الأولى، فيجب كتابة السيناريو بالعربية أولًا ثم تكييفه للإنجليزية لا العكس. وكلتا النسختين ينبغي أن تُكتبا، وكلتاهما ينبغي أن تُصوَّرا أو تُسجَّلا بالعناية نفسها.',
    },
    {
      title: 'التصوير للإطلاق ونسيان المكتبة',
      body: 'يوم تصوير واحد يمكن أن ينتج مادة تكفي سنة استخدام، لكن ذلك لا يحدث إلا إن خطط له على هذا النحو: مساحة نظيفة لمقاطع عمودية، ومجال لالتقاط لقطات قريبة من دون أن يبتلع المتحدث الصوت، وموضوعات مؤطرة بحيث يمكن قصها مقابل بعضها لاحقًا. وإذا خطط التصوير لأجل الفيلم الجاري فقط، صارت بقية المادة غير قابلة للاستخدام، وتبدأ الحملة التالية من الصفر.',
    },
    {
      title: 'اختيار التوقيت بشكل سيئ',
      body: 'الفيلم المؤسسي الذي يُطلق في شهر خامل يواجه لا منافس. وفيلم التوظيف الذي يُنشر حين يكون هناك فريق يتوسع فعليًا يصل إلى من يقرأ عن الوظائف. والفيلم الوثائقي يكون أقوى غالبًا حين يكون لدى الشركة ما تعلنه جديدًا، والإعلان التلفزيوني يعمل أفضل حين يكون هناك سبب يجعل الناس ينظرون إلى فئتك. والتوقيت ليس تفصيلًا تسويقيًا يُؤجل، بل جزء من البريف.',
    },
  ]

  const prepHeadingEn = 'What to have ready before you call anyone'
  const prepHeadingAr = 'ما الذي ينبغي أن تجهزه قبل أن تتصل بأحد'

  const prepEn =
    'The companies that get the most out of a production company arrive with the same handful of things, and none of them is a budget. First, a sentence that states the job: what you want the film to change, and for whom. Second, the specific subject: the process, the person, the material or the result that is genuinely different about your business. Third, the audience in order of priority, because a film aimed at a client is not the same film aimed at a candidate, and a film aimed at the public is not the same film aimed at an investor. Fourth, the practical constraints: where the filming would happen, who can be interviewed, what cannot be disclosed, and which dates are actually fixed. Fifth, a decision about versions, because a script written for Arabic and a script written for English are two scripts, and a script written for a widescreen presentation is not the script you want on a phone. And sixth, a named person who can approve. A production that waits for three approvals before anything can move will take three times as long as one where a single decision-maker is available. None of this requires you to be a filmmaker. It requires you to have thought about the job rather than the format, which is the entire difference between a film that works and one that does not.'
  const prepAr =
    'الشركات التي تحصل على أقصى فائدة من شركة إنتاج تصل بالمجموعة نفسها من الأمور، وليست منها الميزانية. أولًا، جملة واحدة تصف الوظيفة: ما الذي تريد أن يغيّره الفيلم، ولمن. ثانيًا، الموضوع المحدد: العملية أو الشخص أو المادة أو النتيجة التي تختلف فعليًا في عملك. ثالثًا، الجمهور مرتبًا حسب الأولوية، لأن الفيلم الموجّه إلى عميل ليس هو الفيلم الموجّه إلى متقدم لوظيفة، والفيلم الموجّه إلى الجمهور ليس هو الفيلم الموجّه إلى مستثمر. رابعًا، القيود العملية: أين سيجري التصوير، ومن يمكن مقابلته، وما الذي لا يجوز إفشاؤه، وأي التواريخ ثابتة فعلًا. خامسًا، قرار النسخ، لأن السيناريو المكتوب بالعربية والسيناريو المكتوب بالإنجليزية سيناريوهان، والسيناريو المكتوب لعرض عريض ليس السيناريو الذي تريده على الهاتف. وسادسًا، شخص مسمى يستطيع الاعتماد. فالإنتاج الذي ينتظر ثلاثة اعتمادات قبل أن يتحرك أي شيء يستغرق ثلاثة أضعاف ما يستغرقه إنتاج يتوفر فيه صاحب قرار واحد. ولا يستلزم أي مما سبق أن تكون صانع أفلام. ويستلزم أن تكون قد فكّرت في الوظيفة لا في الصيغة، وهذا هو الفارق كله بين فيلم يعمل وآخر لا يعمل.'

  const faqData = [
    {
      qEn: 'How do I know which type of film I need?',
      aEn: 'Ask what the film has to change, not what it should look like. If people need to understand your work, you need explanation. If you need a specific offer to convert, you need persuasion. If you need people to see what happened, you need coverage. If you need colleagues to do something differently, you need instruction. The answer to the first question determines the format, and the format is the easy part.',
      qAr: 'كيف أعرف أي نوع من الأفلام أحتاج؟',
      aAr: 'اسأل ما الذي ينبغي أن يغيّره الفيلم، لا كيف ينبغي أن يبدو. فإذا كان الناس بحاجة إلى فهم عملك، فأنت تحتاج توضيحًا. وإذا كنت تحتاج عرضًا بعينه للتحويل، فأنت تحتاج إقناعًا. وإذا كنت تحتاج إلى أن يرى الناس ما حدث، فأنت تحتاج تغطية. وإذا كنت تحتاج إلى أن يفعل زملاؤك شيئًا بصورة مختلفة، فأنت تحتاج تعليمًا. والإجابة عن السؤال الأول تحدد الصيغة، والصيغة هي الجزء السهل.',
    },
    {
      qEn: 'Can one shoot cover several of these needs at once?',
      aEn: 'Often, yes, and it is usually the most efficient way to work, but only if the plan is set that way in advance. A single well-prepared shoot can supply a corporate film, a set of vertical clips for social, stills for sales material and a version for recruitment. What it cannot do is produce a genuinely different film for each purpose from the same footage without the risk looking like the same day, which is the fastest way to lose a viewer’s attention. Plan the cuts and the framing for each intended use before the crew arrives.',
      qAr: 'هل يمكن ليوم تصوير واحد أن يغطي عدة هذه الاحتياجات؟',
      aAr: 'كثيرًا نعم، وهو غالبًا أكثر الطرق كفاءة، لكن ذلك ممكن فقط إذا اتُّخذ التخطيط على هذا الأساس مسبقًا. فتصوير واحد مُعد جيدًا يمكن أن يزوّدك بفيلم مؤسسي، وبمجموعة مقاطع عمودية للمنصات، وبصور ثابتة لمادة المبيعات، وبنسخة للتوظيف. أما ما لا يستطيعه فهو أن ينتج فيلمًا مختلفًا حقًا لكل غرض من اللقطات نفسها دون أن يبدو كأنه اليوم نفسه، وهو أسرع طريق لفقدان انتباه المشاهد. خطط اللقطات والتأطير لكل استخدام مقصود قبل وصول الطاقم.',
    },
    {
      qEn: 'What is the difference between a corporate film and a documentary?',
      aEn: 'The purpose and the method differ. A corporate film is written to a structure and built to explain your business to an audience that needs to understand it, so the questions are prepared and the argument is deliberate. A documentary is built around access, so the questions emerge from what is happening and the film may not say exactly what you expected. Most businesses that want a documentary should be prepared for the outcome to be shaped by the subject rather than by the script.',
      qAr: 'ما الفرق بين الفيلم المؤسسي والفيلم الوثائقي؟',
      aAr: 'الهدف والطريقة يختلفان. الفيلم المؤسسي يُكتب وفق بنية ويُبنى لشرح عملك لجمهور يحتاج إلى فهمه، فتكون الأسئلة مُعدّة والحجة مقصودة. أما الفيلم الوثائقي فيُبنى حول الوصول، فتتبرز الأسئلة مما يجري فعلًا، وقد لا يقول الفيلم بالضبط ما توقعته. ومعظم الأعمال التي تريد فيلمًا وثائقيًا ينبغي أن تكون مستعدة لأن يصوغ الموضوع النتيجة لا السيناريو.',
    },
    {
      qEn: 'Should the script be written in Arabic or English first?',
      aEn: 'Write it in the language your primary audience speaks most comfortably, and write the other version separately rather than translating the first. Saudi audiences are used to good Arabic commercial writing, and a film that sounds translated carries that in the first line. If both audiences matter, budget for two scripts, not one script and one translation.',
      qAr: 'هل يُكتب السيناريو بالعربية أم بالإنجليزية أولًا؟',
      aAr: 'اكتبه باللغة التي يتحدث بها جمهورك الأساسي بيسر أكبر، واكتب النسخة الأخرى من جديد لا أن تترجم الأولى. فالجمهور السعودي معتاد على الكتابة الإعلانية العربية الجيدة، والفيلم الذي يبدو مترجمًا يحمل أثر ذلك في سطره الأول. وإذا كان جمهوراك مهمًا، فخصّص ميزانية لسيناريوهين لا لسيناريو واحد وترجمة له.',
    },
    {
      qEn: 'How far ahead should a production be planned?',
      aEn: 'Far enough ahead that the people who decide can decide quickly. Most delays in film production are not creative; they are waiting for approval, for a date to be confirmed, for an interviewee to become available, or for one version of a document to come back. Once those are scheduled, the shoot itself moves. Clients who arrive with the decision-maker available and the access confirmed tend to get their film on time.',
      qAr: 'كم من الوقت مسبقًا ينبغي التخطيط للإنتاج؟',
      aAr: 'وقت كافٍ لكي يستطيع صانعو القرار أن يقرروا بسرعة. فمعظم التأخيرات في إنتاج الأفلام ليست إبداعية، بل انتظارًا للاعتماد، أو لتأكيد تاريخ، أو لتوفر شخص للمقابلة، أو لوصول نسخة واحدة من مستند. وحين تُجدول هذه الأمور تحرّك التصوير نفسه. والعملاء الذين يصلون صاحب قرار متاحًا وتأكيد الوصول جاهزًا يحصلون على فيلمهم في موعده.',
    },
  ]

  const ctaHeading = isArabic ? 'لنبدأ مشروعك القادم.' : "Let's Plan Your Next Film."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'إنتاج الأفلام في السعودية' : 'film production in Saudi Arabia'
  const linkBrief = isArabic ? 'كيف تكتب بريف إنتاج فيلم' : 'how to brief a production company'
  const linkLocation = isArabic ? 'كيف تجهّز موقعك للتصوير' : 'prepare a film shoot location'
  const linkCorporate = isArabic ? 'إنتاج الأفلام المؤسسية' : 'corporate film production'
  const linkTv = isArabic ? 'إنتاج الإعلانات التلفزيونية' : 'TV commercial production'
  const linkDocumentary = isArabic ? 'إنتاج الأفلام الوثائقية' : 'documentary production'
  const linkPodcast = isArabic ? 'إنتاج البودكاست' : 'podcast production'
  const linkTraining = isArabic ? 'إنتاج فيديوهات التدريب' : 'training video production'
  const linkEvents = isArabic ? 'تغطية الفعاليات' : 'event coverage'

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
          {isArabic ? 'إنتاج الأفلام' : 'Film production'}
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

      {/* Start with the job */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? goalHeadingAr : goalHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? goalAr : goalEn}
        </p>
      </Section>

      {/* Which film fits which job */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? mapHeadingAr : mapHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? mapAr : mapEn).map((s, i) => (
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

      {/* The mistakes that cost the most */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '2.5rem', textAlign: 'center',
        }}>
          {isArabic ? mistakeHeadingAr : mistakeHeadingEn}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {(isArabic ? mistakeAr : mistakeEn).map((s, i) => (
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

      {/* What to have ready */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? prepHeadingAr : prepHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? prepAr : prepEn}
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
            href={`/${locale}/tv-commercial-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkTv}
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
            href={`/${locale}/services/event-coverage-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkEvents}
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
