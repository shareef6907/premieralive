import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactActions from '@/components/ContactActions'
import Section from '@/components/Section'

const DOMAIN = 'https://www.premieralive.com'
const PATH = 'how-to-write-a-video-script'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const canonical = `${DOMAIN}/${locale}/${PATH}`

  const title = isArabic
    ? 'كيف تكتب سيناريو فيديو يجذب المشاهد'
    : 'How to Write a Video Script That Lands'
  const description = isArabic
    ? 'دليل عملي لكتابة سيناريو فيديو يحقق هدفه: من الجمهور والرسالة، إلى طول الجملة، ومكان كل لقطة، وطريقة التعامل مع العربية والإنجليزية.'
    : 'A practical guide to writing a video script that works: audience, message, sentence length, where each shot goes, and handling Arabic and English.'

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

export default async function WriteVideoScriptPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isArabic = locale === 'ar'

  const homeLabel = isArabic ? 'الرئيسية' : 'Home'
  const cornerLabel = isArabic ? 'كيف تكتب سيناريو فيديو' : 'How to write a video script'

  const h1En = 'How to Write a Video Script That Lands'
  const h1Ar = 'كيف تكتب سيناريو فيديو يحقق هدفه'

  const heroEn =
    'Most video scripts that fail do not fail because the idea was bad. They fail because the script was written for the company instead of for the viewer. It opens by naming the organisation, explains an internal process the audience has never heard of, and buries the one sentence that would have made someone watch to the end. By the time the useful part arrives, the viewer has already closed the tab. This guide is for the person who has to approve the words: a marketing lead, a communications manager, an operations director, a founder, or an owner. It explains how to write or edit a script that a Saudi audience will actually finish, in either language, for a corporate film, a commercial, or a training video. It covers the four things every script must answer before a single line is written, the difference between writing for the ear and writing for the eye, why Arabic and English scripts cannot simply be translated, how to hand a script to a production team so nothing is lost in the handover, and how to review a draft without turning the review into a rewrite. We write and shoot films, corporate videos, commercials, podcasts, and training content across Saudi Arabia from our base in Al Khobar, and we travel to shoot across the Kingdom, so this is drawn from the way scripts are actually built and delivered on our productions.'
  const heroAr =
    'معظم سيناريوهات الفيديو التي لا تنجح لا تفشل لضعف الفكرة، بل لأن كُتبت للشركة لا للجمهور. فهي تفتتح باسم الجهة، وتشرح إجراءً داخليًا لم يسمع به المشاهد من قبل، وتدفن الجملة الوحيدة التي كانت تجعل أحدهم يكمل إلى النهاية. فعند وصول الجزء النافع يكون المشاهد قد أغلق التبويب. كُتب هذا الدليل لمن يوافق على الكلمات: مسؤول تسويق أو مسؤول اتصالات أو مدير عمليات أو مؤسس أو صاحب عمل. يشرح كيف تكتب أو تعدّل سيناريو يسمّيه الجمهور السعودي فعلًا، بإحدى اللغتين، لفيلم مؤسسي أو إعلان تجاري أو فيديو تدريبي. ويشرح أربعة أمور يجيب عنها كل سيناريو قبل كتابة سطر واحد، والفرق بين الكتابة للأذن والكتابة للعين، ولماذا لا يمكن ترجمة السيناريو العربي إلى الإنجليزية أو العكس، وكيف تسلّم السيناريو إلى فريق الإنتاج دون أن تضيع أي فكرة، وكيف تراجع المسودة دون أن تتحول المراجعة إلى إعادة كتابة. ونكتب ونصوّر الأفلام وأفلام الشركات والإعلانات والبودكاست والمحتوى التدريبي في أنحاء السعودية انطلاقًا من مقرنا في الخبر، ونتنقل للتصوير في أنحاء المملكة، فكل ما يلي مبني على كيفية بناء السيناريوهات وتسليمها فعليًا في أعمالنا.'

  const fourHeadingEn = 'The four questions every script answers first'
  const fourHeadingAr = 'الأسئلة الأربعة التي يجيب عنها كل سيناريو أولًا'

  const fourEn =
    'A script is not a document. It is a set of decisions made in advance so that nobody has to make them on the day, in front of a camera, with a schedule running. Before any writing starts, four questions have to be answered in plain language, and the answers have to be agreed by the people who will approve the film rather than by the people who will write it. The first is who is watching. Not "the market" or "our customers" — a specific group with a specific level of knowledge about you. The second is what they should do after watching, which is usually much smaller than what companies hope for: understand something, believe something, request something, approve something, or train on something. The third is what they already believe, because the script has to move from where the viewer is rather than from where the organisation is. The fourth is what they should feel, since a video that is factually correct and emotionally flat is remembered as a document rather than a film. These four answers are short, and they are the reason a script can be written in one direction instead of five. If they are still vague when the first draft arrives, the draft will be vague, and a vague draft cannot be fixed by writing better sentences on top of it. Producers on our productions ask for these answers in the first conversation, in writing, because the cost of changing them after a script has been written and a crew has been scheduled is the most expensive change in the whole project.'
  const fourAr =
    'السيناريو ليس وثيقة، بل مجموعة قرارات تتخذ مسبقًا حتى لا يتخذها أحد يوم التصوير أمام الكاميرا ومع جدول يسير. وقبل بدء الكتابة، لا بد أن تجيب عن أربعة أسئلة بلغة واضحة، وأن يتفق على الإجابات من سيعتمد الفيلم لا من سيكتبه. الأول: من سيشاهد؟ ليس "السوق" ولا "عملاؤنا"، بل مجموعة محددة تختلف في مستوى معرفتها بشيء. الثاني: ماذا ينبغي أن يفعل بعد المشاهدة، وهو عادة أصغر بكثير مما تتمناه الشركات: أن يفهم شيئًا، أو يصدّق شيئًا، أو يطلب شيئًا، أو يعتمد شيئًا، أو يتدرب على شيء. الثالث: ما الذي يظنه المشاهد أصلًا، إذ ينبغي أن ينطلق السيناريو من موضع المشاهد لا من موضع الجهة. الرابع: ما ينبغي أن يشعر به، لأن الفيديو الصحيح واقعيًا لكنه بارد عاطفيًا يُذكر كوثيقة لا كفيلم. هذه الإجابات الأربع قصيرة، وهي سبب امتلاك السيناريو اتجاهًا واحدًا لا خمسة. فإن كانت لا تزال غامضة عند وصول المسودة الأولى، تكون المسودة غامضة، ولا يمكن إصلاح غموض المسودة بكتابة جمل أفضل فوقها. يسأل منتجونا عن هذه الإجابات في المحادثة الأولى كتابةً، لأن تغييرها بعد كتابة السيناريو وجدولة الطاقم هو أغلى تغيير في المشروع كله.'

  const earHeadingEn = 'Writing for the ear, not the eye'
  const earHeadingAr = 'الكتابة للأذن لا للعين'

  const earEn =
    'A script is read aloud, and that single fact changes most of the decisions a writer makes. Sentences that look correct on the page can be impossible to say, and they will be rewritten on the shoot day by someone who is not the writer. The working rule is simple: a line that takes longer than a comfortable breath to deliver is usually two lines. Long subordinate clauses, stacked qualifiers, and abstract nouns all cost a viewer who is listening rather than reading. Concrete verbs outperform elegant ones. "We implemented a new workflow across all departments" is a sentence written for a document; "we changed how claims get approved" is a sentence written for an ear, and it is the second one that a viewer can carry. The second rule concerns the opening. The first fifteen seconds decide whether the rest of the script is heard at all, so nothing that can be said later should be said first. That means no logo sting before the first line of substance, no company history, no mission statement in the opening moments. The third rule concerns what the viewer can hold. A script should be built so that at any point the viewer can answer one question: what is this about. If they cannot, the problem is structural, not a matter of editing a transition.'
  const earAr =
    'يُقرأ السيناريو بصوت مسموع، وهذه الحقيقة الواحدة تغيّر معظم القرارات التي يتخذها الكاتب. فالجمل التي تبدو صحيحة على الورق قد تكون مستحيلة النطق، وسيعيد طاقم التصوير كتابتها يوم التصوير بصوت ليس صوت الكاتب. والقاعدة العملية بسيطة: السطر الذي يستغرق من النطق أكثر من نفَس مريح هو سطران غالبًا. فالأبنية الطويلة المتداخلة، والمُعدِّدات المتراكمة، والأسماء المجردة تكلّف مشاهدًا يستمع لا يقرأ. والأفعال الملموسة تتفوق على الأفعال المجردة. فعبارة "نفّذنا منهجية عمل جديدة في جميع الأقسام" جملة كُتبت لوثيقة، أما "غيّرنا طريقة اعتماد المطالبات" جملة كُتبت لأذن، وهذه هي التي يحملها المشاهد. والقاعدة الثانية تتعلق بالافتتاحية. فالثانية الأولى والخمس عشرة تحدد ما إذا كان ما تبقّى سيُسمع أصلًا، فلا ينبغي أن يُقال في البداية ما يمكن قوله لاحقًا. أي لا صوت هوية قبل أول جملة ذات مضمون، ولا تاريخ للشركة، ولا بيان الرسالة في اللحظات الأولى. والقاعدة الثالثة تتعلق بما يستطيع المشاهد حمله. ينبغي أن يُبنى السيناريو بحيث يستطيع المشاهد في أي لحظة أن يجيب عن سؤال واحد: عمّ يتحدث هذا. فإن لم يستطع، فالمشكلة بنيوية لا مسألة تقطيع انتقال.'

  const langHeadingEn = 'Arabic and English are two scripts, not one script in two languages'
  const langHeadingAr = 'العربية والإنجليزية سيناريوان لا سيناريو واحد بلغتين'

  const langEn =
    'A Saudi organisation usually has two audiences at once, and they are not the same audience in a different language. The version spoken to an Arabic-speaking customer, a regulator, a local employee, or a family audience is not the Arabic translation of the version spoken to an international partner or an English-speaking investor. The pace is different. The level of formality is different. The things that are assumed knowledge and the things that need explaining are different. A direct statement that is confident and appropriate in English can sound abrupt in Arabic, and a softened Arabic formulation can read as vague in English. The practical way to handle this is to write both scripts from the same brief and the same message, at the same time, and to let each one be written in its own language rather than translated. If a scene has to be shot once and carried in both versions, it should be a scene that does not depend on word choice: a demonstration, a sequence of actions, a place, a result on screen. Everything that depends on words should be filmed twice where the schedule allows, because the alternative is one language carrying the other’s phrasing. This is the same reason we deliver corporate films and commercials with separate Arabic and English edits built from the same shoot and the same script meeting, rather than one edit with a translation card at the end.'
  const langAr =
    'للجهة السعودية عادة جمهوران في وقت واحد، وهما ليسا الجمهور نفسه بلغة أخرى. فالإصدار الموجّه إلى عميل عربي أو جهة رقابية أو موظف محلي أو أسرة ليس الترجمة العربية للإصدار الموجّه إلى شريك دولي أو مستثمر يتحدث الإنجليزية. والإيقاع مختلف، ومستوى الرسمية مختلف، والأشياء التي تُعدّ معرفة ضمنية مختلفة عمّا يحتاج إلى شرح. والعبارة المباشرة الواثقة المناسبة بالإنجليزية قد تبدو جافة بالعربية، والصيغة المخففة بالعربية قد تبدو غامضة بالإنجليزية. والطريقة العملية للتعامل مع هذا هي كتابة السيناريوهين من البريف والرسالة نفسيهما، وفي الوقت نفسه، والسماح لكل منهما أن يُكتب لغته لا أن يُترجم. وإذا كان مشهد لا بد من تصويره مرة واحدة وحمله في الإصدارين، فينبغي أن يكون مشهدًا لا يعتمد على اختيار الكلمات: توضيحي عملي، أو تسلسل أفعال، أو مكان، أو نتيجة على الشاشة. وكل ما يعتمد على الكلمات ينبغي تصويره مرتين متى سمح الجدول، لأن البديل هو لغة واحدة تحمل صياغة الأخرى. وهذا هو السبب نفسه الذي نسلّم به الأفلام المؤسسية والإعلانات التجارية بنسختين عربية وإنجليزية مبنيتين من التصوير نفسه ولقاء السيناريو نفسه، لا بنسخة واحدة وبطاقة ترجمة في النهاية.'

  const handoverHeadingEn = 'Handing the script over without losing it'
  const handoverHeadingAr = 'تسليم السيناريو دون أن تضيع'

  const handoverEn =
    'The script does not end when it is approved. Between approval and the shoot there is a handover, and most of the information loss in a production happens there. A script that has been approved as a PDF full of notes is a document that different people read differently: the producer reads it as a schedule, the director reads it as a shot list, and the person delivering the lines reads it as words to memorise. A script that is written for production has three columns that everybody can use — what is said, what is seen, and what changes between them — and it is written in the language of the speaker rather than the language of the department. Two practical rules help more than anything else. The first is to mark every line that must not be improvised, because an unscripted answer in a corporate film is where claims are made that nobody approved. The second is to write what the viewer is supposed to feel in the direction notes, not just in the intentions document that nobody from production ever reads. We deliver scripts to our clients in a form that a director, a camera operator, and a talent can all read in the same meeting, because a script that only one person understands is not a script, it is a private note. If the film is being made in two languages, the handover includes both scripts side by side so that no one has to reconstruct what the other version says.'
  const handoverAr =
    'لا ينتهي السيناريو عند اعتماده. فبين الاعتماد والتصوير يقع تسليم، ومعظم فقد المعلومات في الإنتاج يقع هناك. فالسيناريو المعتمد ملف PDF مليء بالملاحظات وثيقة يقرأها الناس المختلفون بطرق مختلفة: يقرأه المنتج كجدول، ويقرأه المخرج كقائمة لقطات، ويقرأه من يؤدّي السطور كلمات يحفظها. أما السيناريو المكتوب للإنتاج فله ثلاثة أعمدة يستفيد منها الجميع — ما يُقال، وما يُرى، وما الفرق بينهما — وهو مكتوب بلغة المتحدث لا بلغة القسم. وقاعدتان عمليتان أنفع من أي شيء آخر. الأولى هي تحديد كل سطر لا يجوز الارتجال فيه، لأن الجواب غير المكتوب في فيلم مؤسسي هو المكان الذي تُقدَّم فيه ادعاءات لم يوافق عليها أحد. والثانية هي كتابة ما ينبغي أن يشعر به المشاهد في ملاحظات المشهد لا في وثيقة النوايا التي لا يقرأها من الإنتاج أحد. ونسلّم سيناريوهات لعملائنا بصيغة يقرأها المخرج ومصور الكاميرا والموهوب في الاجتماع نفسه، لأن السيناريو الذي يفهمه شخص واحد ليس سيناريو بل ملاحظة خاصة. وإذا كان الفيلم يُنتج بلغتين، يشمل التسليم كلا السيناريوهين جنبًا إلى جنب كي لا يضطر أحد إلى إعادة بناء ما تقوله النسخة الأخرى.'

  const reviewHeadingEn = 'How to review a draft without rewriting it'
  const reviewHeadingAr = 'كيف تراجع المسودة دون أن تعيد كتابتها'

  const reviewEn =
    'The comment round is where most scripts are lost, and the reason is almost always the same: the reviewer treats the draft as a proposal to edit rather than a draft to approve. Every note that changes the meaning forces the production to change, and the cost of that grows quickly once a crew is booked and a location is confirmed. A better method is to separate three kinds of comment and to write them in three different places. Accuracy comments — is this true, is this claim approved, is this number correct — go to the writer, because only the client can answer them. Tone comments — too formal, too casual, too long, not enough energy — are a legitimate instruction, but they should be marked as a preference and not as an error, so the writer can apply the register across the whole script rather than patching one line and leaving the tone inconsistent elsewhere. Structure comments — this part is confusing, this order does not work, we are missing something — are the most valuable and the most disruptive, because they change what has to be filmed, and they need to be raised at the outline stage rather than at the script stage. A practical rule is to review the outline, approve the structure, and only then read the sentences. Most disagreements about wording would have been avoided by agreeing the structure first. And a final rule: if a note cannot be phrased as a specific instruction, it is a preference, and it belongs in a conversation rather than in a document.'
  const reviewAr =
    'جولة التعليقات هي التي تضيع فيها معظم السيناريوهات، والسبب في الغالب واحد: يتعامل المراجع مع المسودة كاقتراح للتحرير لا كمسودة للاعتماد. وكل ملاحظة تغيّر المعنى تفرض على الإنتاج تغييرًا، وكلفة ذلك تتزايد بسرعة بعد حجز الطاقم وتأكيد الموقع. والأسلوب الأفضل هو فصل ثلاثة أنواع من الملاحظات وكتابتها في ثلاثة أماكن مختلفة. ملاحظات الدقة — هل هذا صحيح، وهل هذه العبارة معتمدة، وهل هذا الرقم صحيح — تذهب إلى الكاتب، لأن العميل وحده يستطيع الإجابة عنها. وملاحظات النبرة — رسمية أكثر، أقل رسمية، أطول، طاقة أكثر — ليست خطأً، لكنها تفضيل، وينبغي تحديدها بوصفها تفضيلًا لا بوصفها خطأ، فيطبّق الكاتب هذا السجل على السيناريو كله بدل أن يرفعمقالة واحدة ويترك النبرة متفاوتة في غيرها. أما ملاحظات البنية — هذا الجزء غامض، وهذا الترتيب لا يعمل، ونحن نفتقد شيئًا — فهي الأكثر قيمة والأكثر اضطرابًا، لأنها تغيّر ما يجب تصويره، وتحتاج إلى طرحها في مرحلة المخطط لا في مرحلة السيناريو. والقاعدة العملية هي مراجعة المخطط، واعتماد البنية، ثم قراءة الجمل فقط. ومعظم الخلافات حول الصياغة كان يمكن تفاديها بالاتفاق على البنية أولًا. وقاعدة أخيرة: إذا تعذّر صياغة الملاحظة في صورة تعليمة محددة، فهي تفضيل، وتنعقد في محادثة لا في وثيقة.'

  const faqData = [
    {
      qEn: 'How long should a video script be?',
      aEn: 'It depends on what the video is for, and the honest answer is that most scripts are too long because the organisation wants to say everything rather than because the audience needs it. A good test is to write the script, then mark every sentence that does not move the viewer closer to the single action you want them to take, and cut those. For an interview-led film, the useful length is set by the answers your subject gives, not by a word count. For a scripted commercial, the constraint is the runtime of the slot and the attention of a viewer who is not looking for the film.',
      qAr: 'كم ينبغي أن يكون طول سيناريو الفيديو؟',
      aAr: 'يعتمد على الغرض من الفيديو، والجواب الصادق أن معظم السيناريوهات طويلة لأن الجهة تريد أن تقول كل شيء لا لأن الجمهور يحتاجه. والاختبار العملي أن تكتب السيناريو ثم تحدد كل جملة لا تقرب المشاهد من الفعل الواحد الذي تريده منه، وتحذفها. أما الفيلم المعتمد على المقابلات فيحدده طول إجابات الموضوع لا عدد الكلمات. والإعلان التجاري المكتوب تحدده مدة الفاصل الزمني وانتباه مشاهد لا يبحث عن الفيلم.',
    },
    {
      qEn: 'Should we write the script in Arabic, English, or both?',
      aEn: 'If the film serves two audiences, both scripts should exist before the shoot, written from the same brief and message, each in its own language rather than translated from the other. That way the wording is natural in each version and the crew knows in advance which scenes can be filmed once and carried in both cuts, and which need filming twice. Deciding this after the shoot is the point where a bilingual film quietly becomes a single-language film with subtitles.',
      qAr: 'هل نكتب السيناريو بالعربية أم الإنجليزية أم باللغتين؟',
      aAr: 'إذا كان الفيلم يخدم جمهورين، فينبغي أن يوجد السيناريوان قبل التصوير، مكتوبان من البريف والرسالة نفسيهما، كل واحد بلغته لا مترجمًا عن الآخر. هكذا تكون الصياغة طبيعية في كل نسخة، ويعرف الطاقم مسبقًا أي المشاهد يمكن تصويرها مرة واحدة وحملها في النسختين، وأيها يحتاج تصويرًا مرتين. وتقرير هذا القرار بعد التصوير هو اللحظة التي يتحول فيها الفيلم ثنائي اللغة بهدوء إلى فيلم بلغة واحدة مع ترجمة.',
    },
    {
      qEn: 'Do we need to approve every line of the script?',
      aEn: 'You need to approve the facts, the claims, and the messages that carry risk, and you should see the full script once before the shoot. You do not need to write it or to approve each sentence. A practical division is that the writer or producer drafts, you correct anything that is not accurate and mark anything that must not be changed, and the production team handles everything else. The failure we see most often is a client sending a paragraph of feedback on one line while a different sentence carries an unapproved claim nobody noticed.',
      qAr: 'هل نحتاج إلى اعتماد كل سطر في السيناريو؟',
      aAr: 'تحتاج إلى اعتماد الحقائق والادعاءات والرسائل التي تحمل مخاطرة،—you need إلى رؤية السيناريو كاملًا مرة واحدة قبل التصوير. ولا تحتاج إلى كتابته ولا إلى اعتماد كل جملة. والتقسيم العملي أن يكتب الكاتب أو المنتج المسودة، وأنت تصحح ما ليس دقيقًا وتحدد ما لا يجوز تغييره، ويتولى فريق الإنتاج ما عدا ذلك. والخطأ الأكثر شيوعًا الذي نراه أن يرسل العميل فقرة ملاحظات على سطر واحد، بينما تحمل جملة أخرى ادعاءً غير معتمد لم ينتبه إليه أحد.',
    },
    {
      qEn: 'What if we do not know what to write?',
      aEn: 'That is a normal position and it is the one where a production team earns its place. Give the producer your audience, your goal, and any material you already have — existing films, a website page, a presentation, a recorded meeting, an internal document. Most of what a script needs is already written somewhere inside the organisation. The producer’s job is to find it, decide what matters, and write it in a form that can be filmed. The worst outcome is not an empty brief; it is a detailed brief that is actually a list of things the company wants to say.',
      qAr: 'ماذا نفعل إن لم نعرف ماذا نكتب؟',
      aAr: 'هذا موقف طبيعي، وهو辞退 المكان الذي يستحق فيه فريق الإنتاج مكانه. أعطِ المنتج جمهورك وهدفك وأي مادة لديك بالفعل — أفلام حالية، أو صفحة في الموقع، أو عرض تقديمي، أو اجتماع مسجل، أو مستند داخلي. فمعظم ما يحتاجه السيناريو مكتوب بالفعل في مكان ما داخل الجهة. ومهمة المنتج أن يجده ويقرر ما المهم فيه ويكتبه بصيغة قابلة للتصوير. وأسوأ نتيجة ليست بريفًا فارغًا، بل بريفًا تفصيليًا هو في الحقيقة قائمة بما تريد الجهة قوله.',
    },
    {
      qEn: 'How do we know if the script is good before we film it?',
      aEn: 'Read it aloud. If a line cannot be said in one comfortable breath, split it. If the first fifteen seconds contain company history or a mission statement, cut them and start with the part that matters to the viewer. If you cannot summarise the script in one sentence after reading it, the message is not clear enough and the structure is the problem, not the wording. Those four checks catch most of what goes wrong, and they cost nothing more than reading the draft out loud in a room with two or three colleagues.',
      qAr: 'كيف نعرف أن السيناريو جيد قبل أن نصوّره؟',
      aAr: 'اقرأه بصوت مسموع. فإن تعذّر قول سطر في نفَس مريح واحد، فقسّمه. وإن كانت الثانية الأولى والخمس عشرة تحوي تاريخ الشركة أو بيان رسالتها، فاحذفهما وابدأ بالجزء الذي يهم المشاهد. وإن لم تستطع تلخيص السيناريو في جملة واحدة بعد قراءته، فالرسالة غير واضحة بما يكفي، والمشكلة في البنية لا في الصياغة. وهذه الفحوص الأربعة تكشف معظم ما يذهب خطأ، وكلفتها لا شيء سوى قراءة المسودة بصوت مسموع في غرفة مع زميلين أو ثلاثة.',
    },
  ]

  const ctaHeading = isArabic ? 'نبني معًا شيئًا يستحق التذكر.' : "Let's Build Something Remarkable."
  const relatedLabel = isArabic ? 'ذات صلة:' : 'related:'
  const linkPillar = isArabic ? 'شركة إنتاج أفلام في السعودية' : 'film production company in Saudi Arabia'
  const linkCorporate = isArabic ? 'إنتاج الأفلام المؤسسية' : 'corporate film production'
  const linkCommercial = isArabic ? 'إنتاج الإعلانات التلفزيونية' : 'TV commercial production'
  const linkTraining = isArabic ? 'إنتاج فيديوهات التدريب' : 'training video production'
  const linkBrief = isArabic ? 'كيف تكتب بريف إنتاج فيلم' : 'how to brief a production company'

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

      {/* The four questions */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? fourHeadingAr : fourHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? fourAr : fourEn}
        </p>
      </Section>

      {/* Writing for the ear */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? earHeadingAr : earHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? earAr : earEn}
        </p>
      </Section>

      {/* Arabic and English */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? langHeadingAr : langHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? langAr : langEn}
        </p>
      </Section>

      {/* Handing over */}
      <Section>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? handoverHeadingAr : handoverHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? handoverAr : handoverEn}
        </p>
      </Section>

      {/* Reviewing */}
      <Section elevated>
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500,
          fontSize: 'var(--eyebrow)', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}>
          {isArabic ? reviewHeadingAr : reviewHeadingEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--body)',
          color: 'var(--color-text-dim)', lineHeight: 1.8,
          maxWidth: '68ch',
        }}>
          {isArabic ? reviewAr : reviewEn}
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
            href={`/${locale}/tv-commercial-production-saudi-arabia`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkCommercial}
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
            href={`/${locale}/how-to-brief-a-film-production-company`}
            style={{ color: 'var(--color-gold)', textDecoration: 'none' }}
          >
            {linkBrief}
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
