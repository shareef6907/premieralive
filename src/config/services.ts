import { MEDIA_BASE } from './media'

// ---------------------------------------------------------------------------
// Service definitions — one per SEO landing page
// slug, names, hero image, and all page copy
// ---------------------------------------------------------------------------

export type ServiceSlug =
  | 'commercial-film-production-saudi-arabia'
  | 'corporate-video-production-saudi-arabia'
  | 'professional-photography-saudi-arabia'
  | 'animation-cgi-studio-saudi-arabia'
  | 'documentary-production-saudi-arabia'
  | 'event-coverage-saudi-arabia'
  | 'multi-cam-live-streaming-saudi-arabia'
  | 'podcast-filming-saudi-arabia'
  | 'podcast-production-saudi-arabia'
  | 'business-website-development-saudi-arabia'
  | 'app-development-saudi-arabia'
  | 'landing-page-design-saudi-arabia'
  | 'booking-system-development-saudi-arabia'
  | 'business-platform-development-saudi-arabia'
  | 'client-portal-development-saudi-arabia'
  | 'ai-assistants-automation-saudi-arabia'
  | 'website-maintenance-saudi-arabia'

export interface ServicePage {
  slug: ServiceSlug
  shortName: string        // used for hero image filename: service-headers/<shortName>.jpg
  nameEn: string
  nameAr: string
  heroImage: string         // full URL
  valuePropEn: string
  valuePropAr: string
  metaDescriptionEn?: string  // overrides valuePropEn in <meta> only; page body uses valuePropEn
  metaDescriptionAr?: string  // overrides valuePropAr in <meta> only; page body uses valuePropAr
  whatWeDeliverEn: string[]
  whatWeDeliverAr: string[]
  howWeWorkEn: { step: string; desc: string }[]
  howWeWorkAr: { step: string; desc: string }[]
  whereWeWorkEn: string
  whereWeWorkAr: string
  faqEn: { q: string; a: string }[]
  faqAr: { q: string; a: string }[]
  ctaMessageEn: string
  ctaMessageAr: string
  relatedSlugs: ServiceSlug[]
  videoWebm?: string
  videoMp4?: string
  division: 'cinematic' | 'digital'
  // Optional industry / use-case section — rendered between What We Deliver and How We Work
  industriesHeadingEn?: string
  industriesHeadingAr?: string
  industriesEn?: { name: string; desc: string }[]
  industriesAr?: { name: string; desc: string }[]
  // Optional related landing-page links (paths under the locale root, without the locale prefix)
  // rendered as an internal-link grid so sub-pages and pillar pages link to each other
  relatedPagesHeadingEn?: string
  relatedPagesHeadingAr?: string
  relatedPagesEn?: { label: string; href: string; desc: string }[]
  relatedPagesAr?: { label: string; href: string; desc: string }[]
}

const SB = MEDIA_BASE + '/service-headers/'

export const SERVICES: ServicePage[] = [
  // ── CINEMATIC PRODUCTION ─────────────────────────────────────────────────
  {
    division: 'cinematic',
    slug: 'commercial-film-production-saudi-arabia',
    shortName: 'commercial-films',
    nameEn: 'Commercial Film Production in Saudi Arabia',
    nameAr: 'إنتاج الأفلام الإعلانية في السعودية',
    heroImage: SB + 'commercial-films.jpg',
    valuePropEn: 'Cinema-grade commercials for brands that need to be remembered — concept to final cut, delivered by the team behind campaigns for global names.',
    valuePropAr: 'ننتج أفلاماً إعلانية بمستوى سينمائي للعلامات التي تحتاج أن تُذكر — من الفكرة إلى المونتاج النهائي، بفريق يملك خبرة حملات للعلامات العالمية.',
    whatWeDeliverEn: [
      'Scripting and creative development',
      'Cinema-camera production',
      'Professional sound design and colour grade',
      'Versions cut for TV, YouTube, and social platforms',
      'Arabic and English deliverables',
    ],
    whatWeDeliverAr: [
      'كتابة السيناريو والتطوير الإبداعي',
      'التصوير بكاميرات سينمائية',
      'تصميم صوت احترافي وتلوين',
      'نسخ مخصصة للتلفزيون ويوتيوب والمنصات الاجتماعية',
      'مخرجات بالعربية والإنجليزية',
    ],
    howWeWorkEn: [
      { step: 'Discover', desc: 'We learn the product, the audience, and what the campaign needs to achieve.' },
      { step: 'Concept', desc: 'Script, storyboards, and a visual look that fits the brand.' },
      { step: 'Production', desc: 'Shoot with cinema equipment, professional crew, and proper planning.' },
      { step: 'Delivery', desc: 'Grade, sound, and every format your campaign needs across all platforms.' },
    ],
    howWeWorkAr: [
      { step: 'الاكتشاف', desc: 'نفهم المنتج والجمهور وما تحتاجه الحملة لتحقيقه.' },
      { step: 'التصوّر', desc: 'السيناريو والStoryboards والمظهر البصري الذي يناسب العلامة.' },
      { step: 'الإنتاج', desc: 'التصوير بمعدات سينمائية وطاقم محترف وتخطيط دقيق.' },
      { step: 'التسليم', desc: 'التلوين والصوت وكل تنسيقات الحملة التي تحتاجها عبر المنصات.' },
    ],
    whereWeWorkEn: 'We produce commercials across Saudi Arabia — for brands in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and across the Gulf from our base in the region.',
    whereWeWorkAr: 'ننتج الأفلام الإعلانية في أرجاء السعودية — لعلامات في الرياض وجدة والخبر والدمام والجبيل — وعبر الخليج من قاعدتنا في المنطقة.',
    faqEn: [
      { q: 'How long does a commercial take to produce?', a: 'Most commercials are typically delivered within a week of the shoot; complex multi-version campaigns can take longer.' },
      { q: 'Can you produce Arabic and English versions?', a: 'Yes — we deliver in both languages as standard, with professional Arabic voiceover and translation built into our process.' },
      { q: 'Do you work with existing brand guidelines?', a: 'We either follow your existing guidelines or develop the visual style in coordination with your team before production begins.' },
    ],
    faqAr: [
      { q: 'كم يستغرق إنتاج فيلم إعلاني؟', a: 'يُسلَّم معظم الأفلام الإعلانية خلال أسبوع من التصوير عادةً؛ قد تستغرق الحملات المعقدة متعددة النسخ وقتاً أطول.' },
      { q: 'هل تنتجون نسخاً عربية وإنجليزية؟', a: 'نعم — نسلّم باللغتين بشكل أساسي، مع تعليق صوتي عربي احترافي وترجمة ضمن مراحل العمل.' },
      { q: 'هل تعملون وفق دليل الهوية الموجود لدينا؟', a: 'نلتزم بدليل هويتك القائم، أو نطوّر الأسلوب البصري بالتنسيق مع فريقك قبل بدء التصوير.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a commercial film production.',
    ctaMessageAr: 'أرغب في مناقشة إنتاج فيلم إعلاني.',
    relatedSlugs: ['corporate-video-production-saudi-arabia', 'professional-photography-saudi-arabia', 'animation-cgi-studio-saudi-arabia'],
  },
  {
    division: 'cinematic',
    slug: 'corporate-video-production-saudi-arabia',
    shortName: 'corporate-films',
    nameEn: 'Corporate Video Production in Saudi Arabia',
    nameAr: 'إنتاج الأفلام المؤسسية في السعودية',
    heroImage: SB + 'corporate-films.jpg',
    valuePropEn: 'Professional corporate video production in Saudi Arabia — Premiera Live produces brand films, training content, and event recaps for organisations across the Gulf.',
    valuePropAr: 'إنتاج احترافي للأفلام المؤسسية في السعودية — تنتج بريمييرا لايف أفلام العلامة ومحتوى التدريب وتلخيصات الفعاليات للمنظمات في أنحاء الخليج.',
    metaDescriptionEn: 'Corporate video production in Saudi Arabia. We produce brand films, training videos, event recaps, and executive profiles — in Arabic and English.',
    metaDescriptionAr: 'إنتاج الأفلام المؤسسية في السعودية. تنتج بريمييرا لايف أفلام العلامة التجارية ومقاطع التدريب وتلخيصات الفعاليات — بالعربية والإنجليزية.',
    whatWeDeliverEn: [
      'Brand and message development',
      'Filming with cinema and broadcast-quality cameras',
      'Professional presenter and interview segments',
      'Motion graphics and post-production',
      'Internal communications and training content',
    ],
    whatWeDeliverAr: [
      'تطوير العلامة والرسالة',
      'التصوير بكاميرات سينمائية وبثية احترافية',
      'مقدم برامج ولقاءات مقابلة احترافية',
      'الرسوم المتحركة وما بعد الإنتاج',
      'محتوى الاتصالات الداخلية والتدريب',
    ],
    howWeWorkEn: [
      { step: 'Brief', desc: 'We identify the audience, the key message, and what outcome the film needs to drive.' },
      { step: 'Script', desc: 'Structured narrative, interview questions, and shot list built around your talking points.' },
      { step: 'Production', desc: 'Filming with proper lighting and sound — on location, in studio, or both.' },
      { step: 'Post', desc: 'Edit, grade, motion graphics, and sound design — final delivery in the formats you need.' },
    ],
    howWeWorkAr: [
      { step: 'الاستبيان', desc: 'نحدد الجمهور والرسالة الأساسية والنتيجة التي يجب أن يحققها الفيلم.' },
      { step: 'السيناريو', desc: 'سردية منظمة وأسئلة المقابلة وقائمة اللقطات مبنية حول نقاطك.' },
      { step: 'الإنتاج', desc: 'التصوير بإضاءة وصوت مناسبين — في الموقع أو الاستوديو أو كليهما.' },
      { step: 'ما بعد الإنتاج', desc: 'المونتاج والتلوين والرسوم المتحركة والتصميم الصوتي — تسليم نهائي بالتنسيقات المطلوبة.' },
    ],
    whereWeWorkEn: 'We produce corporate films for organisations across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and serve clients throughout the Gulf region.',
    whereWeWorkAr: 'ننتج الأفلام المؤسسية للمنظمات في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونخدم عملاءنا في مختلف دول الخليج.',
    faqEn: [
      { q: 'What types of corporate films do you produce?', a: 'Brand films, internal communications, training and onboarding videos, event recaps, executive profiles, and investor content — any format that serves a business objective.' },
      { q: 'Can you film on-site at our offices?', a: 'Yes. We bring full production equipment and crew to your location, or we film in our studio — whichever suits the project better.' },
      { q: 'How do you handle Arabic and English?', a: 'We script, film, and deliver bilingual content as standard, including subtitling, voiceover, or full localised versions.' },
    ],
    faqAr: [
      { q: 'ما أنواع الأفلام المؤسسية التي تنتجونها؟', a: 'أفلام العلامة، والاتصالات الداخلية، ومقاطع التدريب والاستقبال، وتلخيصات الفعاليات، وبروفايلات التنفيذيين، ومحتوى المستثمرين — أي تنسيق يخدم هدفاً تجارياً.' },
      { q: 'هل يمكنكم التصوير في مكاتنا؟', a: 'نعم. نحضر معدات الإنتاج الكاملة والطاقم إلى موقعكم، أو نصوّر في استوديوينا — حسب ما يناسب المشروع.' },
      { q: 'كيف تتعاملون مع العربية والإنجليزية؟', a: 'نكتب ونسجّل ونسلّم محتوى ثنائي اللغة بشكل أساسي، بما في ذلك الترجمات النصية أو التعليق الصوتي أو النسخ المحلية الكاملة.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a corporate video production.',
    ctaMessageAr: 'أرغب في مناقشة إنتاج فيلم مؤسسي.',
    relatedSlugs: ['commercial-film-production-saudi-arabia', 'event-coverage-saudi-arabia', 'professional-photography-saudi-arabia'],
  },
  {
    division: 'cinematic',
    slug: 'professional-photography-saudi-arabia',
    shortName: 'professional-photography',
    nameEn: 'Professional Photography in Saudi Arabia',
    nameAr: 'التصوير الاحترافي في السعودية',
    heroImage: SB + 'professional-photography.jpg',
    valuePropEn: 'Professional image-making for brands that understand the difference a great photograph makes — from product and campaign shoots to corporate portraiture.',
    valuePropAr: 'إنتاج صور احترافية للعلامات التي تدرك أثر الصورة الممتازة — من تصوير المنتجات والحملات إلى البورتريه المؤسسي.',
    whatWeDeliverEn: [
      'Product and catalogue photography',
      'Campaign and editorial shoots',
      'Corporate and executive portraiture',
      'Architecture and interior photography',
      'Brand and lifestyle content',
    ],
    whatWeDeliverAr: [
      'تصوير المنتجات والكتالوجات',
      'جلسات الحملات والتحرير',
      'البورتريه المؤسسي والتنفيذي',
      'تصوير العمارة والداخليات',
      'محتوى العلامة ونمط الحياة',
    ],
    howWeWorkEn: [
      { step: 'Concept', desc: 'We define the visual direction that serves your brand and your audience.' },
      { step: 'Production', desc: 'Professional lighting, camera, and direction on location or in studio.' },
      { step: 'Post', desc: 'Retouching, colour grading, and delivery in web, print, and social formats.' },
    ],
    howWeWorkAr: [
      { step: 'التصوّر', desc: 'نحدد الاتجاه البصري الذي يخدم علامتك وجمهورك.' },
      { step: 'الإنتاج', desc: 'إضاءة احترافية وكاميرا وتوجيه في الموقع أو الاستوديو.' },
      { step: 'ما بعد الإنتاج', desc: 'المعالجة اللونية وتعديل الألوان والتسليم بصيغ الويب والطباعة والاجتماع.' },
    ],
    whereWeWorkEn: 'We work with brands and agencies across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and deliver to clients throughout the Gulf.',
    whereWeWorkAr: 'نعمل مع العلامات والوكالات في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونسلّم لعملاءنا في مختلف دول الخليج.',
    faqEn: [
      { q: 'Do you offer same-day delivery for photography?', a: 'Standard turnaround is three to five business days for edited selects, with express options available depending on project size.' },
      { q: 'Can you shoot on-location?', a: 'Yes — we bring full studio-quality lighting and equipment to your chosen location anywhere in Saudi Arabia and the Gulf.' },
      { q: 'What file formats do you deliver?', a: 'We deliver high-resolution JPEG and RAW files, optimised web versions, and format-specific exports for print or digital use.' },
    ],
    faqAr: [
      { q: 'هل تقدّمون تسليم الصور في نفس اليوم؟', a: 'المدة المعتادة للتسليم هي ثلاثة إلى خمسة أيام عمل للصور المعدلة، مع خيارات سريعة حسب حجم المشروع.' },
      { q: 'هل يمكنكم التصوير في الموقع؟', a: 'نعم — نحضر معدات الاستوديو والإضاءة الكاملة إلى موقعكم المختار في أي مكان في السعودية والخليج.' },
      { q: 'ما صيغ التسليم؟', a: 'نسلّم ملفات JPEG وRAW عالية الدقة، ونسخ محسّنة للويب، وصيغ مصدّرة مخصصة للطباعة أو الاستخدام الرقمي.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a professional photography project.',
    ctaMessageAr: 'أرغب في مناقشة مشروع تصوير احترافي.',
    relatedSlugs: ['commercial-film-production-saudi-arabia', 'corporate-video-production-saudi-arabia', 'event-coverage-saudi-arabia'],
  },
  {
    division: 'cinematic',
    slug: 'animation-cgi-studio-saudi-arabia',
    shortName: 'animation-cgi',
    nameEn: 'Animation and CGI Studio in Saudi Arabia',
    nameAr: 'استوديو الرسوم المتحركة والمؤثرات في السعودية',
    heroImage: SB + 'animation-cgi.jpg',
    valuePropEn: 'Animation and CGI work that makes the unshootable look real — for product visualisation, explainers, idents, and commercial content that needs to stand out.',
    metaDescriptionEn: 'Animation and CGI studio in Saudi Arabia. We create product visualisation, explainers, idents, and commercial animation that has to stand out.',
    valuePropAr: 'أعمال الرسوم المتحركة والمؤثرات التي تجعل ما لا يُصوَّر حقيقياً — للتصوّر المنتجي والشروحات وهويات الشركات ومحتوى الإعلان الذي يحتاج للتميّز.',
    whatWeDeliverEn: [
      '3D product visualisation and rendering',
      'Motion graphics and brand animation',
      'Explainer and educational animation',
      'Commercial CGI and VFX',
      'Animated social content',
    ],
    whatWeDeliverAr: [
      'تصوّر المنتجات ثلاثي الأبعاد وعرضها',
      'الرسوم المتحركة وهويات العلامات',
      'رسوم الشروحات والتعليم',
      'المؤثرات والإعلانات ثلاثية الأبعاد',
      'محتوى رسوم متحركة للمنصات الاجتماعية',
    ],
    howWeWorkEn: [
      { step: 'Brief', desc: 'We clarify the objective, audience, and the role animation plays in the overall campaign.' },
      { step: 'Design', desc: 'Storyboarding and style frames — we agree the look before animation begins.' },
      { step: 'Production', desc: '3D modelling, animation, rendering, and compositing at the resolution and quality your project demands.' },
      { step: 'Delivery', desc: 'Final renders in every format and resolution your platforms need.' },
    ],
    howWeWorkAr: [
      { step: 'الاستبيان', desc: 'نوضّح الهدف والجمهور والدور الذي تؤديه الرسوم المتحركة في الحملة.' },
      { step: 'التصميم', desc: 'الـ Storyboards والإطارات الأسلوبية — نتفق على المظهر قبل بدء الرسوم المتحركة.' },
      { step: 'الإنتاج', desc: 'نمذجة ثلاثية الأبعاد والحركة والرendering والتركيب بالدقة والجودة التي يحتاجها مشروعك.' },
      { step: 'التسليم', desc: 'مونتاج نهائي بكل تنسيق ودقة يحتاجها مشروعك.' },
    ],
    whereWeWorkEn: 'We deliver animation and CGI work to clients across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and across the Gulf region.',
    whereWeWorkAr: 'نقدّم أعمال الرسوم المتحركة والمؤثرات للعملاء في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — وعبر دول الخليج.',
    faqEn: [
      { q: 'What software do you use for CGI and animation?', a: 'We work with professional 3D, CGI, and compositing pipelines — including AI-assisted production that lets us deliver in days what traditionally takes weeks.' },
      { q: 'Can animation explain complex products?', a: 'Yes — product visualisation and explainer animation are two of our most requested services. We translate complex concepts into clear, watchable content.' },
      { q: 'What turnaround times apply?', a: 'Animation projects are typically delivered within 2–3 days; extensive CGI sequences can take longer.' },
    ],
    faqAr: [
      { q: 'ما البرمجيات التي تستخدمونها للرسوم المتحركة والمؤثرات؟', a: 'نعمل بخطوط إنتاج احترافية للأبعاد الثلاثية والمؤثرات والتركيب — ومنها إنتاج معزز بالذكاء الاصطناعي يتيح لنا التسليم في أيام بدل أسابيع.' },
      { q: 'هل يمكن للرسوم المتحركة شرح المنتجات المعقدة؟', a: 'نعم — تصوّر المنتجات ورسوم الشروحات هما من أكثر خدماتنا طلباً. نترجم المفاهيم المعقدة إلى محتوى واضح وقابل للمشاهدة.' },
      { q: 'ما مدة التسليم للمشاريع المتحركة؟', a: 'نسلّم مشاريع الرسوم المتحركة خلال يومين إلى ثلاثة أيام عادةً، وقد تستغرق المشاهد المعقدة وقتاً أطول.' },
    ],
    ctaMessageEn: 'I\'d like to discuss an animation or CGI project.',
    ctaMessageAr: 'أرغب في مناقشة مشروع رسوم متحركة أو مؤثرات.',
    relatedSlugs: ['commercial-film-production-saudi-arabia', 'multi-cam-live-streaming-saudi-arabia', 'documentary-production-saudi-arabia'],
  },
  {
    division: 'cinematic',
    slug: 'documentary-production-saudi-arabia',
    shortName: 'documentary',
    nameEn: 'Documentary Production in Saudi Arabia',
    nameAr: 'إنتاج الأفلام الوثائقية في السعودية',
    heroImage: SB + 'documentary.jpg',
    valuePropEn: 'Documentary filmmaking that earns attention — real stories, real people, structured and shot to hold an audience and communicate something that matters.',
    valuePropAr: 'صناعة الأفلام الوثائقية التي تستحق الانتباه — قصص حقيقية وأشخاص حقيقيون، تُبنى وتُصوَّر لامتصاص الجمهور والتواصل حول شيء يهم.',
    metaDescriptionEn: 'Documentary production in Saudi Arabia. We produce real-story documentaries for clients and organisations across the Kingdom.',
    metaDescriptionAr: 'إنتاج الأفلام الوثائقية في السعودية. تنتج بريمييرا لايف أفلاماً وثائقية بقصص حقيقية لعملائها ومنظماتهم في المملكة — من الرياض وجدة إلى الخبر والدمام.',
    whatWeDeliverEn: [
      'Research and narrative development',
      'On-location filming with broadcast-quality cameras',
      'Interview and observational cinematography',
      'Archival footage and graphics integration',
      'Full post-production including edit, grade, and sound',
    ],
    whatWeDeliverAr: [
      'البحث وتطوير السردية',
      'التصوير في الموقع بكاميرات البث',
      'الكاميرا بالمقابلة والملاحظة',
      'دمج المواد الأرشيفية والرسوم',
      'ما بعد الإنتاج الكامل من مونتاج وتلوين وصوت',
    ],
    howWeWorkEn: [
      { step: 'Research', desc: 'We develop the story structure, identify key contributors, and plan the shoot around access and narrative requirements.' },
      { step: 'Production', desc: 'Filming with the right kit for every environment — controlled studio or real-world locations.' },
      { step: 'Post', desc: 'Structured edit, colour grade, sound design, and any graphics or archival integration required.' },
    ],
    howWeWorkAr: [
      { step: 'البحث', desc: 'نطوّر بنية القصة ونحدد المساهمين الرئيسيين ونخطط التصوير حول متطلبات الوصول والسردية.' },
      { step: 'الإنتاج', desc: 'التصوير بالمعدات المناسبة لكل بيئة — استوديو محكوم أو مواقع واقعية.' },
      { step: 'ما بعد الإنتاج', desc: 'مونتاج منظم وتلوين وتصميم صوتي وأي رسوم أو مواد أرشيفية مطلوبة.' },
    ],
    whereWeWorkEn: 'We produce documentary content for clients and organisations across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and work throughout the Gulf.',
    whereWeWorkAr: 'ننتج محتوى وثائقياً للعملاء والمنظمات في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونعمل عبر دول الخليج.',
    faqEn: [
      { q: 'What topics do you documentary?', a: 'We work across corporate, cultural, social, and brand documentary — any subject that has a real story worth telling in this form.' },
      { q: 'How long are your documentaries?', a: 'Format is driven by purpose. We produce short-form documentaries (five to fifteen minutes) through to long-form hour-plus pieces, depending on the story and where it will be seen.' },
      { q: 'Can you work with non-professional contributors?', a: 'Yes — one of our core skills is directing real people on camera in a way that feels natural and communicates authentically.' },
    ],
    faqAr: [
      { q: 'ما المواضيع التي تصوّرونها وثائقياً؟', a: 'نعمل في الوثائقي المؤسسي والثقافي والاجتماعي وهويات العلامات — أي موضوع يملك قصة حقيقية تستحق أن تُروى بهذا الشكل.' },
      { q: 'ما مدة الأفلام الوثائقية التي تنتجونها؟', a: 'التنسيق مدفوع بالغرض. ننتج وثائقيات قصيرة (من خمس إلى خمس عشرة دقيقة) وصولاً إلى الأعمال الطويلة التي تزيد عن ساعة، حسب القصة وأين ستُعرض.' },
      { q: 'هل يمكنكم العمل مع مشاركين غير محترفين؟', a: 'نعم — من مهاراتنا الأساسية إخراج الأشخاص الحقيقيين أمام الكاميرا بطريقة تبدو طبيعية وتتواصل بصدق.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a documentary project.',
    ctaMessageAr: 'أرغب في مناقشة مشروع فيلم وثائقي.',
    relatedSlugs: ['commercial-film-production-saudi-arabia', 'corporate-video-production-saudi-arabia', 'event-coverage-saudi-arabia'],
  },
  {
    division: 'cinematic',
    slug: 'event-coverage-saudi-arabia',
    shortName: 'event-coverage',
    nameEn: 'Event Coverage Services in Saudi Arabia',
    nameAr: 'خدمات تغطية الفعاليات في السعودية',
    heroImage: SB + 'event-coverage.jpg',
    metaDescriptionEn: 'Event coverage services in Saudi Arabia — conferences, exhibitions, brand activations. Multi-camera filming, highlight edits, and post-event content.',
    metaDescriptionAr: 'نقدّم خدمات تغطية الفعاليات في السعودية — مؤتمرات ومعارض وتفعيلات العلامات والافتتاحات. تصوير متعدد الكاميرات وأبرز اللقطات ومحتوى لما بعد الحدث.',
    valuePropEn: 'Professional event coverage that captures what actually happened — not just a record, but a document of the experience your audience cares about.',
    valuePropAr: 'تغطية احترافية للفعاليات توثّق ما حدث فعلاً — ليست مجرد سجل، بل توثيق للتجربة التي يهتم بها جمهورك.',
    whatWeDeliverEn: [
      'Multi-camera event filming',
      'Highlight reels and same-day edits',
      'Speaker and keynote capture',
      'Attendee and atmosphere footage',
      'Social cuts for post-event marketing',
    ],
    whatWeDeliverAr: [
      'تصوير فعاليات بعدة كاميرات',
      'مونتاج أبرز اللقطات وتحريرات يوم التسليم',
      'التقاط الكلمات والجلسات الرئيسية',
      'مقاطع الحضور والأجواء',
      'قصاصات اجتماعية للتسويق بعد الحدث',
    ],
    howWeWorkEn: [
      { step: 'Scout', desc: 'We review the venue, schedule, and key moments so we can plan camera positions and coverage before the event.' },
      { step: 'Production', desc: 'Professional multi-camera setup, run-and-gun crew, and a director managing live coverage.' },
      { step: 'Post', desc: 'Edited highlight reel, full-length recordings of sessions, and social-formatted cuts ready for your channels.' },
    ],
    howWeWorkAr: [
      { step: 'الاستكشاف', desc: 'نراجع المكان والجدول واللحظات الرئيسية حتى نتمكن منخطيط مواضع الكاميرات والتغطية قبل الحدث.' },
      { step: 'الإنتاج', desc: 'إعداد احترافي بعدة كاميرات وطاقم تصوير مرن ومخرج يدير التغطية مباشرة.' },
      { step: 'ما بعد الإنتاج', desc: 'مونتاج أبرز اللقطات وتسجيلات الجلسات كاملةً وقصاصات اجتماعية جاهزة لقنواتك.' },
    ],
    whereWeWorkEn: 'We cover events throughout Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and provide on-location crews across the Gulf.',
    whereWeWorkAr: 'نغطي الفعاليات في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونوفّر طواقم تصوير في الموقع عبر دول الخليج.',
    faqEn: [
      { q: 'What types of events do you cover?', a: 'Conferences, exhibitions, product launches, brand activations, opening ceremonies, gala dinners, sporting events, and corporate anniversaries. We scale the crew to the event size and the content you need after.' },
      { q: 'Can you deliver highlight content the same day?', a: 'Yes — for events where same-day social content is part of the brief, we cut highlights during the event and deliver them within hours of wrap. Standard edited deliverables are typically delivered within 1–2 days.' },
      { q: 'How many cameras do you bring?', a: 'Standard coverage is two to four cameras depending on event size. We assess the schedule, venue, and key moments during planning to determine the right setup for your event.' },
      { q: 'Do you handle live streaming as well?', a: 'Yes — we offer multi-cam live streaming as a separate service, or fully integrated with on-site event coverage when you need both an in-person audience and an online broadcast.' },
      { q: 'Do you travel to events outside the main cities?', a: 'Yes. Our base is in Al Khobar and we cover events across the Kingdom — from Riyadh, Jeddah, Dammam, and Jubail to smaller cities where the brief takes us.' },
    ],
    faqAr: [
      { q: 'ما أنواع الفعاليات التي تغطونها؟', a: 'نغطي المؤتمرات والمعارض وإطلاقات المنتجات وتفعيلات العلامات وحفلات الافتتاح والإفطارات الرسمية والفعاليات الرياضية والذكرى السنوية للشركات. نعدّل حجم الطاقم حسب حجم الحدث والمحتوى الذي تحتاجه بعده.' },
      { q: 'هل يمكنكم تسليم أبرز اللقطات في نفس اليوم؟', a: 'نعم — في الفعاليات التي يكون فيها محتوى اجتماعي في نفس اليوم جزءاً من المطلوب، نُحرّر أبرز اللقطات أثناء الحدث ونسلمها خلال ساعات من انتهائه. أما التسليمات التحريرية المعيارية فتأتي عادة خلال يوم إلى يومين.' },
      { q: 'كم كاميرا تحضرون؟', a: 'نوفّر تغطية معيارية باثنتين إلى أربع كاميرات حسب حجم الحدث. نقيّم الجدول والمكان واللحظات الرئيسية خلال التخطيط لتحديد الإعداد المناسب لحدثك.' },
      { q: 'هل تتولون البث المباشر أيضاً؟', a: 'نعم — نقدّم البث المباشر متعدد الكاميرات كخدمة منفصلة، أو مدمجة بالكامل مع تغطية الحدث في الموقع عندما تحتاج إلى جمهور حاضر وبث مباشر في الوقت ذاته.' },
      { q: 'هل تسافرون إلى فعاليات خارج المدن الرئيسية؟', a: 'نعم. قاعدتنا في الخبر ونغطي الفعاليات في أرجاء المملكة — من الرياض وجدة والدمام والجبيل إلى المدن الأصغر حين يأخذنا المطلوب إليها.' },
    ],
    ctaMessageEn: 'I\'d like to discuss event coverage for an upcoming event.',
    ctaMessageAr: 'أرغب في مناقشة تغطية فعالية قادمة.',
    relatedSlugs: ['multi-cam-live-streaming-saudi-arabia', 'corporate-video-production-saudi-arabia', 'commercial-film-production-saudi-arabia'],
    relatedPagesHeadingEn: 'Related pages',
    relatedPagesHeadingAr: 'صفحات ذات صلة',
    relatedPagesEn: [
      { label: 'Event coverage filming in Saudi Arabia', href: '/event-coverage-film-production-saudi-arabia', desc: 'The filming side of event coverage — planned camera positions, session records, and same-day highlight cuts.' },
      { label: 'AI websites for hotels and hospitality', href: '/ai-websites-for-hotels-hospitality-saudi-arabia', desc: 'Bilingual hospitality sites with an assistant that answers booking questions and routes enquiries to the team.' },
      { label: 'Film production company in Saudi Arabia', href: '/film-production-company-saudi-arabia', desc: 'The full production pillar — corporate films, commercials, and the cities our crews travel to across the Kingdom.' },
    ],
    relatedPagesAr: [
      { label: 'تصوير تغطية الفعاليات في السعودية', href: '/event-coverage-film-production-saudi-arabia', desc: 'جانب التصوير في تغطية الفعاليات — مواضع كاميرات مخطط لها، وتوثيق الجلسات، ومقتطفات لأبرز اللقطات في اليوم نفسه.' },
      { label: 'مواقع الذكاء الاصطناعي للفنادق والضيافة', href: '/ai-websites-for-hotels-hospitality-saudi-arabia', desc: 'مواقع ضيافة ثنائية اللغة يجيب فيها المساعد عن أسئلة الحجز ويوجه الاستفسارات إلى الفريق.' },
      { label: 'شركة إنتاج أفلام في السعودية', href: '/film-production-company-saudi-arabia', desc: 'عمود الإنتاج الكامل — الأفلام المؤسسية والإعلانية والمدن التي يسافر إليها طاقمنا في أرجاء المملكة.' },
    ],
  },
  {
    division: 'cinematic',
    slug: 'multi-cam-live-streaming-saudi-arabia',
    shortName: 'live-streaming',
    nameEn: 'Multi-Cam Live Streaming in Saudi Arabia',
    nameAr: 'البث المباشر متعدد الكاميرات في السعودية',
    heroImage: SB + 'live-streaming.jpg',
    valuePropEn: 'Professional live streaming with multiple cameras and crew — for events, launches, conferences, and broadcasts that need to represent your brand correctly.',
    valuePropAr: 'بث مباشر احترافي بعدة كاميرات وطاقم — للفعاليات وإطلاقات المنتجات والمؤتمرات والبثّات التي تحتاج لتمثيل علامتك بشكل صحيح.',
    whatWeDeliverEn: [
      'Multi-camera live switching',
      'Professional encoding and streaming setup',
      'Custom branded overlays and lower thirds',
      'Speaker and panel capture',
      ' simulive and on-demand replay options',
    ],
    whatWeDeliverAr: [
      'تحويل مباشر بعدة كاميرات',
      'إعداد ترميز وبث احترافي',
      'تراكبات وـ Lower thirds مخصصة بالعلامة',
      'التقاط الكلمات والجلسات',
      'خيارات البث المؤجل وإعادة المشاهدة',
    ],
    howWeWorkEn: [
      { step: 'Platform', desc: 'We recommend and configure the right streaming platform for your audience — YouTube, Vimeo, or a custom embed.' },
      { step: 'Production', desc: 'Multi-camera setup, vision mixing, graphics, and a dedicated streaming operator managing the broadcast.' },
      { step: 'Delivery', desc: 'Live broadcast managed end-to-end, with recorded archive and edited replay if requested.' },
    ],
    howWeWorkAr: [
      { step: 'المنصة', desc: 'نوصي ونُعدّ المنصة المناسبة لبثكم — يوتيوب أو Vimeo أو تضمين مخصص.' },
      { step: 'الإنتاج', desc: 'إعداد عدة كاميرات وخلط الصور والرسوم ومُشغّل بث مخصص يدير الإرسال.' },
      { step: 'التسليم', desc: 'بث مباشر مُدار من البداية إلى النهاية، مع أرشيف مسجل وإعادة مونتاج إذا طُلب.' },
    ],
    whereWeWorkEn: 'We stream live events across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and manage broadcasts for clients throughout the Gulf.',
    whereWeWorkAr: 'نبثّ الفعاليات مباشرةً في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — وندير البثّات للعملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'What platform do you stream to?', a: 'We support YouTube, Vimeo, and custom RTMP embeds — we configure the platform that reaches your audience best.' },
      { q: 'Can you handle large audience streams?', a: 'Yes — we use professional encoding and CDN distribution to handle concurrent audiences of thousands without degradation.' },
      { q: 'Do you offer hybrid in-person and streaming events?', a: 'Yes — we regularly produce events that have an in-person audience and a simultaneous live stream, with separate crew and production for each.' },
    ],
    faqAr: [
      { q: 'إلى أي منصة تبثّون؟', a: 'ندعم يوتيوب وVimeo وRTMP مخصص — نُعدّ المنصة التي تصل بجمهورك بأفضل شكل.' },
      { q: 'هل تتعاملون مع جماهير كبيرة؟', a: 'نعم — نستخدم ترميزاً احترافياً وتوزيع CDN للتعامل مع آلاف المشاهدين المتزامنين دون تدهور.' },
      { q: 'هل تقدّمون فعاليات هجينة حضورية وبثاً مباشراً؟', a: 'نعم — ننتج بانتظام فعاليات لها جمهور حاضر وبث مباشر متزامن، مع طاقم وإنتاج منفصل لكل منهما.' },
    ],
    ctaMessageEn: 'I\'d like to discuss live streaming for an upcoming event.',
    ctaMessageAr: 'أرغب في مناقشة بث مباشر لفعالية قادمة.',
    relatedSlugs: ['event-coverage-saudi-arabia', 'corporate-video-production-saudi-arabia', 'commercial-film-production-saudi-arabia'],
  },

  // ── DIGITAL EXPERIENCES ───────────────────────────────────────────────────
  {
    slug: 'podcast-filming-saudi-arabia',
    shortName: 'podcast',
    division: 'cinematic',
    nameEn: 'Podcast Filming in Saudi Arabia',
    nameAr: 'تصوير البودكاست في السعودية',
    heroImage: SB + 'podcast.jpg',
    videoWebm: `${MEDIA_BASE}/work/SandwichCase-header.webm`,
    videoMp4: `${MEDIA_BASE}/work/SandwichCase-header.mp4`,
    valuePropEn: 'Podcast filming in Saudi Arabia — we film at your location with up to 4 full-frame 4K cinema cameras, studio audio, lighting, and live switching. Same-day session handover, edited episode in 2–3 days.',
    metaDescriptionEn: 'Podcast filming in Saudi Arabia. We bring a mobile studio to your location — cameras, audio, lighting — and deliver the edited episode in 2–3 days.',
    valuePropAr: 'نصوّر البودكاست في موقعك — حتى 4 كاميرات سينمائية كاملة الإطار بدقة 4K، وصوت استوديو، وإضاءة، وتبديل مباشر. نسلّم الجلسة على قرص صلب في اليوم نفسه، والحلقة المونتجة خلال 2 إلى 3 أيام.',
    metaDescriptionAr: 'تصوير البودكاست في السعودية. نحضر استوديوًا متنقلًا إلى موقعك بكاميرات وصوت وإضاءة، ونسلّم الحلقة المونتجة خلال 2 إلى 3 أيام.',
    whatWeDeliverEn: [
      'Up to 4 full-frame 4K cinema cameras, matched and graded together.',
      '4 podcast microphones — one per speaker, recorded on separate channels.',
      'Studio lighting and backlights — your space lit properly, not by the ceiling.',
      'Video mixer, monitor, and camera switcher — cuts made live as you record.',
      'Live recording — the session is switched and captured as it happens.',
      'Same-day handover — the complete session on a hard drive before we pack up.',
      'Edited episode in 2–3 days — cut, graded, and sound-mixed.',
    ],
    whatWeDeliverAr: [
      'نصوّر بما يصل إلى 4 كاميرات سينمائية كاملة الإطار بدقة 4K، متطابقة ومصححة الألوان معًا.',
      'نسجّل بأربعة ميكروفونات بودكاست — ميكروفون لكل متحدث، على قنوات منفصلة.',
      'نضيء المكان بإضاءة استوديو وإضاءة خلفية — لا بإضاءة السقف.',
      'نشغّل وحدة مزج ومونيتور ومبدّل كاميرات — ننفّذ القطع مباشرة أثناء التسجيل.',
      'نسجّل مباشرة — تُبدّل الجلسة وتُلتقط لحظة حدوثها.',
      'نسلّم في اليوم نفسه — الجلسة كاملة على قرص صلب قبل أن نحزم المعدات.',
      'نسلّم الحلقة المونتجة خلال 2 إلى 3 أيام — مونتاج وتصحيح ألوان ومزج صوت.',
    ],
    howWeWorkEn: [
      { step: 'Plan the session', desc: 'Episode format, number of speakers, and how you want it to look.' },
      { step: 'Set up', desc: 'The crew arrives early and turns your space into a studio.' },
      { step: 'Record', desc: 'Cameras switched live, audio captured on separate channels.' },
      { step: 'Same-day handover', desc: 'You get the complete session on a hard drive before we leave.' },
      { step: 'Edit and deliver', desc: 'The finished episode lands within 2–3 days.' },
    ],
    howWeWorkAr: [
      { step: 'نخطط الجلسة', desc: 'نحدد صيغة الحلقة وعدد المتحدثين والشكل الذي تريده.' },
      { step: 'نجهّز المكان', desc: 'يصل الفريق مبكرًا ويحوّل مساحتك إلى استوديو.' },
      { step: 'نسجّل', desc: 'نبدّل الكاميرات مباشرة ونلتقط الصوت على قنوات منفصلة.' },
      { step: 'نسلّم في اليوم نفسه', desc: 'تستلم الجلسة كاملة على قرص صلب قبل أن نغادر.' },
      { step: 'نمنتج ونسلّم', desc: 'تصلك الحلقة النهائية خلال 2 إلى 3 أيام.' },
    ],
    whereWeWorkEn: 'We film podcasts across Saudi Arabia — for hosts and brands in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and serve clients throughout the Gulf.',
    whereWeWorkAr: 'نصوّر البودكاست في أرجاء السعودية — للمضيفين والعلامات في الرياض وجدة والخبر والدمام والجبيل — ونخدم العملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'Where do you film?', a: 'At your location, always. We bring every piece of equipment and set your space up as a studio for the day.' },
      { q: 'How many people can you record?', a: 'Up to 4 speakers with our standard setup — 4 cameras, 4 microphones.' },
      { q: 'What camera setup do you bring?', a: 'Up to 4 full-frame 4K cinema cameras, matched and graded as one package so the cut looks like it came from a single rig.' },
      { q: 'Do we get the raw files?', a: 'Yes. The complete session goes onto a hard drive before we pack up.' },
      { q: 'How long does the edit take?', a: '2–3 days from the shoot.' },
      { q: 'Do we need our own studio?', a: 'No. That is the point — we bring the lighting, the backdrop lighting, and the audio, and we build the studio in your space.' },
      { q: 'Is the audio recorded separately?', a: 'Yes. Each speaker gets their own microphone on its own channel.' },
    ],
    faqAr: [
      { q: 'أين تصوّرون؟', a: 'في موقعك دائمًا. نحضر كل المعدات ونجهّز مكانك كاستوديو ليوم كامل.' },
      { q: 'كم شخصًا تستطيعون تسجيله؟', a: 'حتى 4 متحدثين بتجهيزنا القياسي — 4 كاميرات و4 ميكروفونات.' },
      { q: 'ما إعداد الكاميرات الذي تحضرونه؟', a: 'حتى 4 كاميرات سينمائية كاملة الإطار بدقة 4K، متطابقة ومعالجة لونها كحزمة واحدة فيبدو المونتاج كأنه صُوّر من كاميرا واحدة.' },
      { q: 'هل نستلم الملفات الخام؟', a: 'نعم. تنتقل الجلسة كاملة إلى قرص صلب قبل أن نحزم المعدات.' },
      { q: 'كم يستغرق المونتاج؟', a: 'من 2 إلى 3 أيام بعد التصوير.' },
      { q: 'هل نحتاج إلى استوديو خاص بنا؟', a: 'لا. وهذا جوهر الفكرة — نحضر الإضاءة والإضاءة الخلفية والصوت، ونبني الاستوديو في مكانك.' },
      { q: 'هل يُسجَّل الصوت منفصلًا؟', a: 'نعم. يحصل كل متحدث على ميكروفون خاص على قناة مستقلة.' },
    ],
    ctaMessageEn: 'I\'d like to discuss podcast filming for our show.',
    ctaMessageAr: 'أرغب في مناقشة تصوير البودكاست لبرنامجنا.',
    relatedSlugs: ['multi-cam-live-streaming-saudi-arabia', 'event-coverage-saudi-arabia', 'corporate-video-production-saudi-arabia', 'commercial-film-production-saudi-arabia'],
  },

  // ── DIGITAL EXPERIENCES ───────────────────────────────────────────────────
  {
    slug: 'business-website-development-saudi-arabia',
    division: 'digital',
    shortName: 'business-websites',
    nameEn: 'Business Website Development in Saudi Arabia',
    nameAr: 'بناء مواقع الأعمال في السعودية',
    heroImage: SB + 'business-websites.jpg',
    valuePropEn: 'Business websites engineered to perform — fast, bilingual, and connected to the systems that run your operations. Built by a team that understands both design and development.',
    metaDescriptionEn: 'Business website development in Saudi Arabia. We build fast, bilingual, custom-coded business sites connected to the systems that run your business.',
    valuePropAr: 'مواقع أعمال مصمّمة للأداء — سريعة وثنائية اللغة ومتصلة بالأنظمة التي تشغّل عملك. يبنيها فريق يفهم التصميم والتطوير معاً.',
    whatWeDeliverEn: [
      'Custom design and front-end development',
      'Bilingual Arabic and English builds',
      'CMS integration for in-house teams',
      'SEO foundations built into the structure',
      'Ongoing maintenance and support',
    ],
    whatWeDeliverAr: [
      'تصميم مخصص وتطوير الواجهة الأمامية',
      'بناء ثنائي اللغة العربية والإنجليزية',
      'تكامل نظام إدارة المحتوى للفرق الداخلية',
      'أساسيات تحسين محركات البحث مبنية في الهيكل',
      'صيانة ودعم مستمر',
    ],
    howWeWorkEn: [
      { step: 'Discovery', desc: 'We map your audience, define site structure, and plan the journey from discovery to conversion.' },
      { step: 'Design', desc: 'Responsive, on-brand design developed with conversion in mind from the first wireframe.' },
      { step: 'Build', desc: 'Clean, maintainable code. Fast loading, accessible, and ready for your team to manage after launch.' },
      { step: 'Launch', desc: 'QA, performance testing, and deployment — with training for your content team if needed.' },
    ],
    howWeWorkAr: [
      { step: 'الاكتشاف', desc: 'نرسم خريطة جمهورك ونحدد بنية الموقع ونخطط رحلة الزائر من الاكتشاف إلى التحويل.' },
      { step: 'التصميم', desc: 'تصميم متجاوب ومطابق للعلامة ومصمم بتحويل الزوار في الاعتبار من أول Wireframe.' },
      { step: 'البناء', desc: 'كود نظيف وقابل للصيانة. سريع التحميل ومتاح وجاهز لفريقك للإدارة بعد الإطلاق.' },
      { step: 'الإطلاق', desc: 'اختبار الجودة والأداء والنشر — مع تدريب فريق المحتوى إذا لزم.' },
    ],
    whereWeWorkEn: 'We build business websites for clients across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and serve organisations throughout the Gulf.',
    whereWeWorkAr: 'نبني مواقع أعمال للعملاء في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونخدم المنظمات في مختلف دول الخليج.',
    faqEn: [
      { q: 'How long does a business website take to build?', a: 'Most business websites are typically delivered within 1–2 weeks from brief to launch.' },
      { q: 'Do you build bilingual Arabic and English websites?', a: 'Yes — bilingual builds are standard for us. We handle RTL, Arabic typography, and proper language versioning as part of every project.' },
      { q: 'Can you migrate our existing website?', a: 'Yes — we manage the full migration process including DNS, content transfer, and redirect mapping to preserve existing search visibility.' },
      { q: 'Can the site be updated by our own team after launch?', a: 'Yes — we set up a content management system your team can use directly, and we run a short training session at handover so updates are quick and safe.' },
      { q: 'Will the site work well on mobile and on slow networks?', a: 'We build mobile-first and test across devices and connection speeds. Performance budgets are set during design and verified before launch.' },
    ],
    faqAr: [
      { q: 'كم يستغرق بناء موقع عمل؟', a: 'نسلّم معظم مواقع الأعمال خلال أسبوع إلى أسبوعين من الملخص إلى الإطلاق عادةً.' },
      { q: 'هل تبون مواقع ثنائية اللغة عربية وإنجليزية؟', a: 'نعم — البناء الثنائي اللغة معيار أساسي لدينا. نتعامل مع RTL والخط العربي وإصدار اللغة كجزء من كل مشروع.' },
      { q: 'هل يمكنكم نقل موقعنا القائم؟', a: 'نعم — ندير عملية النقل الكاملة بما في ذلك DNS ونقل المحتوى وتخطيط الـ Redirect للحفاظ على ظهور البحث.' },
      { q: 'هل يستطيع فريقنا تحديث الموقع بعد الإطلاق؟', a: 'نعم — نعدّ نظام إدارة محتوى يمكن لفريقك استخدامه مباشرة، ونُجري جلسة تدريب قصيرة عند التسليم لتكون التحديثات سريعة وآمنة.' },
      { q: 'هل يعمل الموقع جيدًا على الجوال وعلى الشبكات البطيئة؟', a: 'نبني Mobile-First ونختبر عبر الأجهزة وسرعات الاتصال. تُحدَّد ميزانيات الأداء خلال التصميم وتُتحقَّق قبل الإطلاق.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a business website project.',
    ctaMessageAr: 'أرغب في مناقشة مشروع موقع عمل.',
    relatedSlugs: ['landing-page-design-saudi-arabia', 'app-development-saudi-arabia', 'website-maintenance-saudi-arabia', 'ai-assistants-automation-saudi-arabia'],
    industriesHeadingEn: 'Industries we build websites for',
    industriesHeadingAr: 'القطاعات التي نبني لها مواقع',
    industriesEn: [
      {
        name: 'Real estate and property developers',
        desc: 'Project showcase sites with bilingual listings, floor plan galleries, lead capture for off-plan sales, and integrations with the CRM your sales team already uses. Built to support campaigns during project launches in Riyadh, Jeddah, and the Eastern Province.',
      },
      {
        name: 'Clinics, hospitals, and healthcare groups',
        desc: 'Doctor profile pages, service catalogues, online appointment requests, and patient resource sections. Structured so patients can find the right speciality in both Arabic and English without a phone call.',
      },
      {
        name: 'Restaurants, cafés, and hospitality venues',
        desc: 'Menu-driven sites with location pages, reservation flows, and galleries updated from the same dashboard your team uses for daily operations. Designed to perform on mobile where most diners browse.',
      },
      {
        name: 'Professional services and consultancies',
        desc: 'Firm websites that explain what the practice does, who it does it for, and how to engage — including gated insights, team profiles, and direct enquiry routing to the right partner.',
      },
      {
        name: 'Government suppliers and contractors',
        desc: 'Bilingual corporate sites for companies bidding on public sector work — capability statements, project archives, certifications, and tender enquiry handling aligned to the way Saudi buyers evaluate vendors.',
      },
      {
        name: 'E-commerce and direct-to-consumer brands',
        desc: 'Product catalogues, secure checkout, and inventory flows built on the same custom-code stack we use for our own platforms — no template bloat, no plugin patching, and full ownership of the data.',
      },
    ],
    industriesAr: [
      {
        name: 'العقارات والمطوّرون العقاريون',
        desc: 'مواقع عرض المشاريع مع قوائم ثنائية اللغة ومعارض المخططات وجمع العملاء المحتملين للمبيعات على الخارطة، وربط مع نظام الـ CRM الذي يستخدمه فريق المبيعات. مصمّمة لدعم الحملات خلال إطلاق المشاريع في الرياض وجدة والمنطقة الشرقية.',
      },
      {
        name: 'العيادات والمستشفيات ومجموعات الرعاية الصحية',
        desc: 'صفحات تعريفية بالأطباء وكتالوجات الخدمات ونماذج طلب موعد وأقسام موارد للمرضى. مهيكلة ليتمكن المرضى من إيجاد التخصص المناسب بالعربية والإنجليزية دون اتصال هاتفي.',
      },
      {
        name: 'المطاعم والمقاهي وأماكن الضيافة',
        desc: 'مواقع قائمة على المينيو مع صفحات مواقع وتدفقات حجز ومعارض تُحدَّث من لوحة التحكم نفسها التي يستخدمها فريقك للعمليات اليومية. مصمّمة للأداء على الجوال حيث يتصفح معظم الزبائن.',
      },
      {
        name: 'الخدمات المهنية والاستشارات',
        desc: 'مواقع شركات تشرح ما تفعله ومن تخدمه وكيف تبدأ التعامل — بما في ذلك رؤى مقيّدة وصفحات فريق وتوجيه استفسارات مباشرة إلى الشريك المناسب.',
      },
      {
        name: 'موردو الجهات الحكومية والمقاولون',
        desc: 'مواقع مؤسسية ثنائية اللغة للشركات المتقدمة للمناقصات الحكومية — بيانات القدرات وأرشيف المشاريع والشهادات ومعالجة استفسارات المناقصات بما يتوافق مع طريقة تقييم الموردين في السعودية.',
      },
      {
        name: 'التجارة الإلكترونية والعلامات المباشرة للمستهلك',
        desc: 'كتالوجات منتجات ودفع آمن وتدفقات مخزون مبنية على حزمة الشيفرة المخصصة نفسها التي نستخدمها لمنصاتنا — دون تضخم القوالب ودون رقع الإضافات، مع ملكية كاملة للبيانات.',
      },
    ],
  },
  {
    slug: 'app-development-saudi-arabia',
    division: 'digital',
    shortName: 'app-development',
    nameEn: 'App Development in Saudi Arabia',
    nameAr: 'تطوير التطبيقات في السعودية',
    heroImage: SB + 'business-software.jpg',
    valuePropEn: 'Custom mobile and web apps for Saudi businesses — built from scratch on clean code, connected to the systems you already run, and handed over with full ownership of the code, the data, and the roadmap.',
    valuePropAr: 'تطبيقات جوال وويب مخصصة لأعمال سعودية — نبنيها من الصفر بشيفرة نظيفة، ونربطها بالأنظمة التي تستخدمها بالفعل، ونسلّمك ملكية كاملة للشيفرة والبيانات وخارطة الطريق.',
    metaDescriptionEn: 'Custom app development in Saudi Arabia — iOS, Android and web apps built from scratch. Clean code, system integrations, and full code ownership.',
    metaDescriptionAr: 'تطوير تطبيقات مخصصة في السعودية — تطبيقات iOS وAndroid وويب تُبنى من الصفر. شيفرة نظيفة وتكامل مع أنظمتك وملكية كاملة للشيفرة.',
    whatWeDeliverEn: [
      'iOS & Android apps',
      'Web applications',
      'Internal business tools',
      'Customer-facing platforms',
      'APIs & backend systems',
    ],
    whatWeDeliverAr: [
      'تطبيقات iOS وAndroid',
      'تطبيقات ويب',
      'أنظمة داخلية للأعمال',
      'منصات لعملائك',
      'واجهات برمجية وأنظمة خلفية',
    ],
    howWeWorkEn: [
      { step: 'Discovery', desc: 'We map your operations, users, and goals — and define exactly what the app needs to do.' },
      { step: 'Architecture', desc: 'We design the data model, API structure, and user flows before we write a line of code.' },
      { step: 'Build', desc: 'Iterative development with regular demos — you see progress and direct the build throughout.' },
      { step: 'Launch & Support', desc: 'Testing, deployment, documentation, and ongoing support — we stay involved after go-live.' },
    ],
    howWeWorkAr: [
      { step: 'الاكتشاف', desc: 'نرسم خريطة عملياتك ومستخدميك وأهدافك — ونحدد بالضبط ما يجب أن يفعله التطبيق.' },
      { step: 'التصميم', desc: 'نبني نموذج البيانات وهيكل API وسير المستخدمين قبل كتابة أي سطر كود.' },
      { step: 'البناء', desc: 'تطوير تكراري مع عروض توضيحية منتظمة — ترى التقدم وتوجّه البناء طوال الوقت.' },
      { step: 'الإطلاق والدعم', desc: 'الاختبار والنشر والتوثيق والدعم المستمر — نبقى مشاركين بعد الإطلاق.' },
    ],
    whereWeWorkEn: 'We develop custom applications for organisations across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and deliver to clients throughout the Gulf.',
    whereWeWorkAr: 'نبني تطبيقات مخصصة للمنظمات في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونسلّم للعملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'Native or cross-platform?', a: 'We recommend the right approach for your case — native iOS/Android when performance is critical, cross-platform (React Native / Flutter) when speed to market matters more.' },
      { q: 'Can you integrate with our existing systems?', a: 'Yes — API integration is part of most projects. We map your existing tools and build the connections before we write any new code.' },
      { q: 'How do you handle data security?', a: 'Security is built into our architecture from the start — including role-based access, encrypted storage, and compliance with Saudi data protection standards.' },
      { q: 'Who owns the app when the project is finished?', a: 'You do. The source code, the data model, and the accounts behind the services are yours from the start — we build on your infrastructure, not ours, so nothing is held hostage if we part ways.' },
      { q: 'How long does a custom app take to build?', a: 'It depends on scope. A focused internal tool or a single-user-facing app ships in weeks; a multi-role platform with integrations, roles, and reporting takes longer. We agree the scope and the phases before starting so you can see what lands at each stage.' },
      { q: 'Will the app work in Arabic and in both directions?', a: 'Yes — bilingual builds are standard for us. We handle right-to-left layout, Arabic typography, Arabic numerals and dates, and proper language versioning across iOS, Android, and the web.' },
    ],
    faqAr: [
      { q: 'هل تطبيقات أصلية أم متعددة المنصات؟', a: 'نرشّح النهج المناسب لكل حالة — التطبيقات الأصلية لـiOS/Android حين يكون الأداء أولوية، والتطبيقات المتعددة المنصات حين تكون سرعة الوصول إلى السوق أهم.' },
      { q: 'هل يمكنكم التكامل مع أنظمتنا القائمة؟', a: 'نعم — التكامل عبر API جزء من معظم المشاريع. نرسم خريطة أدواتك القائمة ونبني الاتصالات قبل كتابة أي كود جديد.' },
      { q: 'كيف تتعاملون مع أمان البيانات؟', a: 'الأمان يُبنى في هندستنا من البداية — بما في ذلك الوصول المستند إلى الأدوار والتشفير والامتثال لمعايير حماية البيانات في المملكة.' },
      { q: 'من يملك التطبيق بعد انتهاء المشروع؟', a: 'أنت. الشيفرة المصدرية ونموذج البيانات والحسابات الخاصة بالخدمات ملكية لك من البداية — نبني على بنيتك التحتية لا بنتنا، فلا يُحتجز شيء إذا انتهت علاقتنا.' },
      { q: 'كم يستغرق بناء تطبيق مخصص؟', a: 'يعتمد على النطاق. الأداة الداخلية المركّزة أو التطبيق الذي يستخدمه مستخدم واحد يُسلَّم خلال أسابيع، أما المنصة متعددة الأدوار مع التكاملات والصلاحيات والتقارير فتستغرق وقتاً أطول. نتفق على النطاق والمراحل قبل البدء لتعرف ما يصل في كل مرحلة.' },
      { q: 'هل يعمل التطبيق بالعربية وبالاتجاهين؟', a: 'نعم — البناء ثنائي اللغة هو معيار لدينا. نتعامل مع تخطيط من اليمين إلى اليسار والخط العربي والأرقام والتواريخ العربية، والإصدار الصحيح للغتين عبر iOS وAndroid والويب.' },
    ],
    ctaMessageEn: 'I\'d like to discuss an app development project.',
    ctaMessageAr: 'أرغب في مناقشة مشروع تطوير تطبيق.',
    relatedSlugs: ['business-website-development-saudi-arabia', 'business-platform-development-saudi-arabia', 'ai-assistants-automation-saudi-arabia'],
    industriesHeadingEn: 'What we build apps for',
    industriesHeadingAr: 'ما نبني التطبيقات له',
    industriesEn: [
      {
        name: 'Field operations and service companies',
        desc: 'Apps that follow technicians and engineers through the day — job assignments, checklists, photo capture, and digital sign-off at the site. Built for teams that already work across Riyadh, the Eastern Province, and remote sites, where the office has no visibility of what happens on the ground.',
      },
      {
        name: 'Logistics, fleet, and delivery networks',
        desc: 'Live job assignment, route visibility, and proof-of-delivery capture. Designed for the gaps that spreadsheets create — reassignment when a job runs late, status the customer can actually see, and a dispatch record that survives long after the van has left.',
      },
      {
        name: 'Clinics and healthcare operations',
        desc: 'Patient intake, appointment handling, and internal admin tools that work in Arabic and English side by side. Structured so a front desk can complete a full workflow without asking the patient to switch language mid-conversation.',
      },
      {
        name: 'Retail chains and multi-branch networks',
        desc: 'One app that behaves correctly across every branch — shared catalogues, branch-specific stock, and reporting that rolls up without each location maintaining its own spreadsheet. Useful for multi-branch businesses in Al Khobar, Dammam, and Abha.',
      },
      {
        name: 'Professional services and consultancies',
        desc: 'Client-facing portals for engagement status, deliverables, and approvals, connected to the internal tools your delivery team already uses. Clients see progress without staff spending their time chasing updates by hand.',
      },
      {
        name: 'Industrial and safety operations',
        desc: 'Inspection, permit, and compliance workflows that keep records for inspection — who did what, when, and where, with evidence attached. Built to work on site with intermittent connectivity, in teams that move between project locations.',
      },
    ],
    industriesAr: [
      {
        name: 'العمليات الميدانية وشركات الخدمات',
        desc: 'تطبيقات تتبع الفنيين والمهندسين طوال يوم العمل — المهام وقوائم التحقق والتقاط الصور والاعتماد الرقمي في الموقع. مبنية لفرق تعمل في الرياض والمنطقة الشرقية والمواقع النائية، حيث لا تملك المكشف رؤية لما يجري على الأرض.',
      },
      {
        name: 'الخدمات اللوجستية والأساطيل وشبكات التوصيل',
        desc: 'إسناد المهام مباشرة ورؤية المسارات وتوثيق التسليم. مصممة لسد الفجوات التي تخلقها جداول البيانات — إعادة الإسناد عند تأخر مهمة، وحالة يستطيع العميل رؤيتها فعلاً، وسجل إسناد يصمد بعد مغادرة المركبة بوقت طويل.',
      },
      {
        name: 'العيادات والعمليات الصحية',
        desc: 'استقبال المرضى وإدارة المواعيد وأدوات إدارية داخلية تعمل بالعربية والإنجليزية جنباً إلى جنب. مهيكلة ليتمكن موظف الاستقبال من إتمام سير العمل كاملاً دون أن يطلب من المريض تبديل اللغة في منتصف الحوار.',
      },
      {
        name: 'السلاسل التجارية وشبكات الفروع',
        desc: 'تطبيق واحد يعمل بشكل صحيح في كل فرع — كتالوجات مشتركة ومخزون خاص بكل فرع وتقارير تتجمّع دون أن يحتفظ كل موقع بجدول بيانات خاص به. مفيد للسلاسل المتعددة الفروع في الخبر والدمام وأبها.',
      },
      {
        name: 'الخدمات المهنية والاستشارات',
        desc: 'بوابات للعملاء تعرض حالة التعاقد والمخرجات والاعتمادات، متصلة بالأدوات الداخلية التي يستخدمها فريق التسليم بالفعل. يرى العملاء التقدم دون أن يضيق وقت الموظفين بمتابعة التحديثات يدوياً.',
      },
      {
        name: 'العمليات الصناعية والسلامة',
        desc: 'تدفقات التفتيش والتصاريح والامتثال التي تحفظ سجلات جاهزة للرقابة — من نفّذ ماذا ومتى وأين، مع إرفاق الأدلة. مصممة للعمل في الموقع مع ضعف الاتصال، في الفرق التي تنتقل بين مواقع المشاريع.',
      },
    ],
  },
  {
    slug: 'landing-page-design-saudi-arabia',
    division: 'digital',
    shortName: 'landing-pages',
    nameEn: 'Landing Page Design in Saudi Arabia',
    nameAr: 'تصميم صفحات الهبوط في السعودية',
    heroImage: SB + 'landing-pages.jpg',
    valuePropEn: 'Landing pages designed to do one thing — convert the visitors you drive to them into leads or customers. Built fast, tested, and optimised around your campaign goals.',
    metaDescriptionEn: 'Landing page design in Saudi Arabia. We build fast, tested landing pages built around one goal — turning campaign traffic into leads and customers.',
    valuePropAr: 'صفحات هبوط مصممة لهدف واحد — تحويل الزوار الذين يصلون إليها إلى عملاء محتملين أو عملاء. تُبنى بسرعة وتُختبر وتُحسَّن حول أهداف حملتك.',
    whatWeDeliverEn: [
      'Conversion-focused page design',
      'A/B variant development',
      'Form and CRM integration',
      'Performance monitoring setup',
      'Copywriting and creative direction',
    ],
    whatWeDeliverAr: [
      'تصميم صفحة مركز على التحويل',
      'تطوير نسخ A/B',
      'تكامل النماذج وCRM',
      'إعداد مراقبة الأداء',
      'كتابة النصوص والتوجيه الإبداعي',
    ],
    howWeWorkEn: [
      { step: 'Goal', desc: 'We define the conversion action — what a successful page visit looks like for your campaign.' },
      { step: 'Build', desc: 'Fast to load, clear hierarchy, compelling copy — designed to guide the visitor toward that action.' },
      { step: 'Test', desc: 'We set up A/B testing where relevant and configure conversion tracking so you can see what is working.' },
    ],
    howWeWorkAr: [
      { step: 'الهدف', desc: 'نحدد إجراء التحويل — ماذا تعني زيارة الصفحة الناجحة لحملتك.' },
      { step: 'البناء', desc: 'سريعة التحميل، تسلسل واضح، نصوص مقنعة — مصممة لتوجيه الزائر نحو ذلك الإجراء.' },
      { step: 'الاختبار', desc: 'نُعدّ اختبارات A/B عند الملاءمة ونُعدّ تتبع التحويل حتى ترى ما يعمل.' },
    ],
    whereWeWorkEn: 'We design and build landing pages for campaigns serving audiences across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and for clients throughout the Gulf.',
    whereWeWorkAr: 'نصمّم ونبني صفحات هبوط للحملات التي تخدم جماهير في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ولعملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'How long does a landing page take to build?', a: 'Landing pages are typically delivered within 1–3 business days.' },
      { q: 'Do you handle the copy as well as the design?', a: 'Yes — we write and design landing pages as a complete deliverable. Copy is developed around your campaign brief and tested for clarity.' },
      { q: 'Can you integrate with our CRM or marketing tools?', a: 'Yes — standard integrations include HubSpot, Salesforce, Mailchimp, and custom webhook connections to your existing tools.' },
    ],
    faqAr: [
      { q: 'كم يستغرق بناء صفحة هبوط؟', a: 'نسلّم صفحات الهبوط خلال يوم إلى ثلاثة أيام عمل عادةً.' },
      { q: 'هل تتولون النصوص بالإضافة إلى التصميم؟', a: 'نعم — نكتب ونصمّم صفحات الهبوط كحزمة تسليم كاملة. تُطوّر النصوص حول ملخص حملتك وتُختبر من حيث الوضوح.' },
      { q: 'هل يمكنكم التكامل مع CRM أو أدوات التسويق لدينا؟', a: 'نعم — التكاملات المعيارية تشمل HubSpot وSalesforce وMailchimp وروابط Webhook مخصصة لأدواتك القائمة.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a landing page for an upcoming campaign.',
    ctaMessageAr: 'أرغب في مناقشة صفحة هبوط لحملة قادمة.',
    relatedSlugs: ['business-website-development-saudi-arabia', 'app-development-saudi-arabia', 'ai-assistants-automation-saudi-arabia'],
  },
  {
    slug: 'booking-system-development-saudi-arabia',
    division: 'digital',
    shortName: 'booking-systems',
    nameEn: 'Booking System Development in Saudi Arabia',
    nameAr: 'بناء أنظمة الحجز في السعودية',
    heroImage: SB + 'booking-systems.jpg',
    valuePropEn: 'Booking and reservation systems that your customers actually use — designed around your operation, integrated with your calendar, and built to reduce no-shows and administrative overhead.',
    metaDescriptionEn: 'Booking system development in Saudi Arabia. We build reservation systems with calendar integration, automated reminders, deposits, and an admin dashboard.',
    valuePropAr: 'أنظمة حجز ومواعيد يستخدمها عملاؤك فعلاً — مصممة حول عملياتك ومتصلّة ببياناتك ومبنية لتقليل عدم الحضور والضغط الإداري.',
    whatWeDeliverEn: [
      'Custom booking flow design and development',
      'Calendar and resource management integration',
      'Automated confirmations and reminders',
      'Payment and deposit processing',
      'Admin dashboard and reporting',
    ],
    whatWeDeliverAr: [
      'تصميم وتطوير تدفق حجز مخصص',
      'تكامل إدارة التقويم والموارد',
      'تأكيدات وتذكيرات آلية',
      'معالجة الدفعات وشارات الحجز',
      'لوحة تحكم إدارية وتقارير',
    ],
    howWeWorkEn: [
      { step: 'Map', desc: 'We understand your booking process — the resources, staff, and steps involved — before we design a single screen.' },
      { step: 'Design', desc: 'A booking experience built for your customers — simple, clear, and available on mobile as standard.' },
      { step: 'Build', desc: 'Custom development with your existing tools integrated — calendar, payment, SMS, and CRM connections.' },
      { step: 'Launch', desc: 'Testing with real bookings before go-live, and training for your team.' },
    ],
    howWeWorkAr: [
      { step: 'رسم العملية', desc: 'نفهم عملية الحجز لديك — الموارد والموظفين والخطوات المتضمنة — قبل تصميم أي شاشة.' },
      { step: 'التصميم', desc: 'تجربة حجز مبنية لعملائك — بسيطة وواضحة ومتاحة على الهاتف كأساس.' },
      { step: 'البناء', desc: 'تطوير مخصص مع تكامل أدواتك القائمة — التقويم والدفع والرسائل وCRM.' },
      { step: 'الإطلاق', desc: 'اختبار بحجوزات حقيقية قبل التشغيل، وتدريب لفريقك.' },
    ],
    whereWeWorkEn: 'We build booking systems for businesses in Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and serve clients throughout the Gulf.',
    whereWeWorkAr: 'نبني أنظمة حجز للأعمال في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونخدم العملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'Can your booking system handle multiple locations?', a: 'Yes — multi-location support is standard. We configure resources, staff, and availability per location based on your operational setup.' },
      { q: 'Does it support Arabic and English?', a: 'Yes — bilingual interfaces are built in as standard, with RTL support and Arabic character handling throughout.' },
      { q: 'Can it handle deposits and payments?', a: 'Yes — we integrate with payment providers that operate in Saudi Arabia and the Gulf, including support for SADAD and card processing.' },
    ],
    faqAr: [
      { q: 'هل يمكن لنظام الحجز التعامل مع مواقع متعددة؟', a: 'نعم — دعم المواقع المتعددة أساسي. نُعدّ الموارد والموظفين والتوفر لكل موقع بناءً على إعداد عملياتك.' },
      { q: 'هل يدعم العربية والإنجليزية؟', a: 'نعم — واجهات ثنائية اللغة مبنية كأساس، مع دعم RTL ومعالجة الأحرف العربية طوال الوقت.' },
      { q: 'هل يتعامل مع الدفعات وشارات الحجز؟', a: 'نعم — نتكامل مع مزودي الدفع الذين يعملون في السعودية والخليج، بما في ذلك دعم SADAD ومعالجة البطاقات.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a booking system for our business.',
    ctaMessageAr: 'أرغب في مناقشة نظام حجز لعمالنا.',
    relatedSlugs: ['app-development-saudi-arabia', 'business-platform-development-saudi-arabia', 'client-portal-development-saudi-arabia'],
  },
  {
    slug: 'business-platform-development-saudi-arabia',
    division: 'digital',
    shortName: 'business-platforms',
    nameEn: 'Business Platforms in Saudi Arabia',
    nameAr: 'بناء منصات الأعمال في السعودية',
    heroImage: SB + 'business-platforms.jpg',
    valuePropEn: 'Full-scale business platforms — the kind that run operations, serve customers, or create new revenue channels. Built with the architecture that scales with your ambitions.',
    metaDescriptionEn: 'Business platform development in Saudi Arabia. We build web platforms that run operations, serve customers, and open new revenue channels.',
    valuePropAr: 'منصات أعمال كاملة النطاق — النوع الذي يشغّل العمليات ويخدم العملاء أو يخلق قنوات إيرادات جديدة. تُبنى بالهندسة التي تنمو مع طموحاتك.',
    whatWeDeliverEn: [
      'Platform architecture and technical specification',
      'Full-stack web application development',
      'User authentication and role-based access',
      'Third-party API integrations',
      'Scalable cloud deployment',
    ],
    whatWeDeliverAr: [
      'هندسة المنصة والمواصفات التقنية',
      'تطوير تطبيقات الويب full-stack',
      'مصادقة المستخدمين والوصول المستند إلى الأدوار',
      'تكاملات واجهات برمجة الطرف الثالث',
      'نشر سحابي قابل للتوسع',
    ],
    howWeWorkEn: [
      { step: 'Scope', desc: 'We define what the platform needs to do, who uses it, and how it connects to your existing business systems.' },
      { step: 'Architecture', desc: 'Technical design covering database, API, security model, and infrastructure — built for scale from day one.' },
      { step: 'Build', desc: 'Iterative development with milestone deliveries, so you see progress and can validate direction throughout.' },
      { step: 'Scale', desc: 'Deployment to cloud infrastructure with monitoring, and a handover process that leaves your team confident.' },
    ],
    howWeWorkAr: [
      { step: 'النطاق', desc: 'نحدد ما يجب أن تفعله المنصة ومن يستخدمها وكيف تتصل بأنظمة عملك القائمة.' },
      { step: 'الهندسة', desc: 'تصميم تقني يشمل قاعدة البيانات وAPI ونموذج الأمان والبنية التحتية — مبني للتوسع من اليوم الأول.' },
      { step: 'البناء', desc: 'تطوير تكراري مع تسليمات بارزة، حتى ترى التقدم وتتحقق من الاتجاه طوال الوقت.' },
      { step: 'التوسع', desc: 'النشر على البنية التحتية السحابية مع المراقبة، وعملية تسليم تترك فريقك واثقاً.' },
    ],
    whereWeWorkEn: 'We build business platforms for organisations across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and serve clients throughout the Gulf.',
    whereWeWorkAr: 'نبني منصات أعمال للمنظمات في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونخدم العملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'What kind of platforms do you build?', a: 'We build any kind of web-based platform — from e-commerce and marketplace models to operational tools, SaaS products, and customer-facing portals.' },
      { q: 'Can you work with our existing design team?', a: 'Yes — we frequently collaborate with in-house or agency design teams, handling the engineering while you control the creative direction.' },
      { q: 'How do you handle security on a business platform?', a: 'Security architecture is designed upfront — covering authentication, data protection, access controls, and compliance requirements relevant to Saudi and Gulf markets.' },
    ],
    faqAr: [
      { q: 'ما نوع المنصات التي تبونها؟', a: 'نبني أي نوع من منصات الويب — من نماذج التجارة الإلكترونية والسوق إلى أدوات التشغيل ومنتجات SaaS وبوابات العملاء.' },
      { q: 'هل يمكنكم العمل مع فريق التصميم لدينا؟', a: 'نعم — نتعاون غالباً مع فرق التصميم الداخلية أو وكالات خارجية، نتولى الهندسة بينما تتحكم في الاتجاه الإبداعي.' },
      { q: 'كيف تتعاملون مع أمان منصة الأعمال؟', a: 'هندسة الأمان تُصمّم مسبقاً — تشمل المصادقة وحماية البيانات وضوابط الوصول ومتطلبات الامتثال ذات الصلة بأسواق السعودية والخليج.' },
    ],
    ctaMessageEn: 'I\'d like to discuss building a business platform.',
    ctaMessageAr: 'أرغب في مناقشة بناء منصة أعمال.',
    relatedSlugs: ['app-development-saudi-arabia', 'business-website-development-saudi-arabia', 'booking-system-development-saudi-arabia'],
  },
  {
    slug: 'client-portal-development-saudi-arabia',
    division: 'digital',
    shortName: 'client-portals',
    nameEn: 'Client Portal Development in Saudi Arabia',
    nameAr: 'بناء بوابات العملاء في السعودية',
    heroImage: SB + 'client-portals.jpg',
    valuePropEn: 'Client portals that replace the WhatsApp chains and email threads — a single place for your clients to access their projects, documents, and communications with your team.',
    valuePropAr: 'بوابات عملاء تحل محل سلاسل واتساب ومواضيع البريد — مكان واحد لعملائك للوصول إلى مشاريعهم ومستنداتهم والتواصل مع فريقك.',
    metaDescriptionEn: 'Client portal development in Saudi Arabia. We build secure client portals, project management platforms, and document-sharing systems for the Gulf.',
    metaDescriptionAr: 'بناء بوابات العملاء في السعودية. نبني بوابات عملاء آمنة ومنصات إدارة مشاريع وأنظمة مشاركة مستندات — بدل فوضى واتساب.',
    whatWeDeliverEn: [
      'Secure client-facing portal design and development',
      'Project and document sharing',
      'Invoicing and payment tracking',
      'Real-time messaging or ticketing',
      'White-label options for agency use',
    ],
    whatWeDeliverAr: [
      'تصميم وتطوير بوابة عملاء آمنة',
      'مشاركة المشاريع والمستندات',
      'الفوترة وتتبع الدفع',
      'الرسائل الفورية أو نظام التذاكر',
      'خيارات العلامة البيضاء للاستخدام من الوكالات',
    ],
    howWeWorkEn: [
      { step: 'Define', desc: 'We identify what your clients need to access, what they need to do in the portal, and what communication flows need to be digitised.' },
      { step: 'Design', desc: 'Clean, professional portal design that reflects your brand and is easy for non-technical clients to navigate.' },
      { step: 'Build', desc: 'Secure development with role-based access — your clients see only what they should see.' },
      { step: 'Launch', desc: 'Staged rollout with your team, then onboarding support for your first clients.' },
    ],
    howWeWorkAr: [
      { step: 'التحديد', desc: 'نحدد ما يحتاج عملاؤك للوصول إليه وما يحتاجون لفعله في البوابة وما تدفقات الاتصال التي تحتاج إلى رقمنة.' },
      { step: 'التصميم', desc: 'تصميم بوابة نظيف واحترافي يعكس علامتك وسهل لعملاء غير تقنيين.' },
      { step: 'البناء', desc: 'تطوير آمن مع وصول مستند إلى الأدوار — عملاؤك يرون فقط ما يجب أن يروه.' },
      { step: 'الإطلاق', desc: 'إطلاق مرحلي مع فريقك، ثم دعم استيعاب أول عملاء.' },
    ],
    whereWeWorkEn: 'We build client portals for businesses and agencies across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and serve clients throughout the Gulf.',
    whereWeWorkAr: 'نبني بوابات عملاء للمؤسسات والوكالات في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونخدم العملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'Can the portal handle multiple client accounts?', a: 'Yes — multi-client architecture is standard. Each client sees their own data, projects, and communications with no cross-access.' },
      { q: 'Is the portal available in Arabic?', a: 'Yes — bilingual Arabic and English interfaces are standard, with full RTL support and Arabic character handling.' },
      { q: 'How secure is the client portal?', a: 'Security is a core part of every portal we build — including encrypted data transmission, secure authentication, and role-based access controls configured per client.' },
    ],
    faqAr: [
      { q: 'هل يمكن للبوابة التعامل مع حسابات عملاء متعددة؟', a: 'نعم — هندسة العملاء المتعددين أساسية. كل عميل يرى بياناته ومشاريعه واتصالاته فقط.' },
      { q: 'هل البوابة متاحة بالعربية؟', a: 'نعم — واجهات ثنائية اللغة العربية والإنجليزية أساسية، مع دعم كامل للـ RTL ومعالجة الأحرف العربية.' },
      { q: 'ما مستوى أمان بوابة العملاء؟', a: 'الأمان جزء أساسي من كل بوابة نبنيها — يشمل نقل البيانات المشفر والمصادقة الآمنة وضوابط الوصول المستندة إلى الأدوار والمعدّة لكل عميل.' },
    ],
    ctaMessageEn: 'I\'d like to discuss a client portal for our business.',
    ctaMessageAr: 'أرغب في مناقشة بوابة عملاء لعمالنا.',
    relatedSlugs: ['app-development-saudi-arabia', 'business-platform-development-saudi-arabia', 'booking-system-development-saudi-arabia'],
  },
  {
    slug: 'ai-assistants-automation-saudi-arabia',
    division: 'digital',
    shortName: 'ai-assistants',
    nameEn: 'AI Assistants and Automation in Saudi Arabia',
    nameAr: 'المساعدون الأذكياء والأتمتة في السعودية',
    heroImage: SB + 'ai-assistants.jpg',
    valuePropEn: 'AI assistants and automation that take the repeat work off your team — answering questions, qualifying leads, and handling follow-up in Arabic and English — so the people you employ spend their day on the work that actually needs them.',
    metaDescriptionEn: 'AI assistants and automation in Saudi Arabia. Bilingual assistants that answer questions, qualify leads, and handle follow-up for your business.',
    valuePropAr: 'مساعدون ذكيون وأتمتة ينقلان عن فريقك العمل المتكرر — الإجابة عن الأسئلة، وتصنيف العملاء المحتملين، ومتابعة الطلبات بالعربية والإنجليزية — فيتفرغ من يعمل معك لما يحتاج إنسانًا فعلاً.',
    metaDescriptionAr: 'مساعدون ذكيون وأتمتة في السعودية. مساعدون ثنائي اللغة يجيبون عن الأسئلة ويصنّفون العملاء المحتملين ويتابعون الطلبات نيابة عن عملك.',
    whatWeDeliverEn: [
      'Custom-trained AI assistants for your business',
      'WhatsApp and web chat integration',
      'Lead qualification and CRM automation',
      'Internal knowledge base and support chatbots',
      'Workflow automation for repetitive tasks',
    ],
    whatWeDeliverAr: [
      'مساعدون ذكيون مُدرَّبون مخصصاً على عملك',
      'تكامل واتساب ودردشة الويب',
      'تصنيف العملاء المحتملين وأتمتة CRM',
      'قاعدة معرفية داخلية وروبوتات دعم',
      'أتمتة سير العمل للمهام المتكررة',
    ],
    howWeWorkEn: [
      { step: 'Audit', desc: 'We identify where automation saves time — the repeat tasks, the common questions, and the follow-up sequences that currently consume your team\'s day.' },
      { step: 'Build', desc: 'AI trained on your business, configured to handle the identified use cases, and integrated with your existing tools.' },
      { step: 'Test', desc: 'We test extensively before launch, and monitor early conversations to correct and improve the assistant\'s responses.' },
      { step: 'Improve', desc: 'Ongoing review and refinement — AI assistants improve over time as they handle more conversations.' },
    ],
    howWeWorkAr: [
      { step: 'المراجعة', desc: 'نحدد أين توفر الأتمتة الوقت — المهام المتكررة والأسئلة الشائعة وتسلسلات المتابعة التي تستهلك يوم فريقك حالياً.' },
      { step: 'البناء', desc: 'ذكاء اصطناعي مُدرَّب على عملك ومُعدّ للتعامل مع حالات الاستخدام المحددة ومتكامل مع أدواتك القائمة.' },
      { step: 'الاختبار', desc: 'نختبر على نطاق واسع قبل الإطلاق، ونراقب المحادثات المبكرة لتصحيح وتحسين ردود المساعد.' },
      { step: 'التحسين', desc: 'مراجعة وتحسين مستمر — مساعدو الذكاء الاصطناعي يتحسنون مع الوقت مع معالجة المزيد من المحادثات.' },
    ],
    whereWeWorkEn: 'We build and deploy AI assistants and automation for businesses across Saudi Arabia — in Riyadh, Jeddah, Al Khobar, Dammam, and Jubail — with the team travelling to you wherever the project is based, and we serve clients throughout the Gulf.',
    whereWeWorkAr: 'نبني المساعدين الأذكياء ونشر أنظمة الأتمتة للأعمال في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ويصل الفريق إلى موقع المشروع أينما كان، ونخدم العملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'What does the assistant actually take over?', a: 'The repeat work: answering the questions that arrive every day in the same form, qualifying enquiries before they reach a person, chasing the follow-ups that get forgotten, and routing each request to the right part of the team. Anything that needs judgement, a commercial decision, or a personal relationship stays with your people.' },
      { q: 'How does it handle Arabic and English in the same conversation?', a: 'Arabic and English handling is standard rather than an add-on. We configure the assistant to answer in the language the customer wrote in, switch mid-conversation when the customer switches, and keep the internal records it creates in the language your team actually works in.' },
      { q: 'What happens when the assistant does not know the answer?', a: 'It says so and hands the conversation over. Every assistant is given a written boundary of what it may answer and what must reach a person, and the handoff carries the customer\'s message and the context gathered so far so the customer does not repeat themselves.' },
      { q: 'Will it work with the systems we already run?', a: 'Yes. We connect the assistant to the tools you already use — a CRM for lead records, a calendar for bookings, a ticketing system for support, or the messaging channels your customers already message on. The point is to remove the re-typing between systems, not to add another one.' },
      { q: 'How do you keep it from making things up?', a: 'The assistant answers from your own material — your services, your policies, your written answers and your documents. We test it against the questions your team actually receives, including the awkward ones, and we review early conversations before it goes further out on its own.' },
      { q: 'How long does it take to deploy?', a: 'It depends on how much of your business the assistant needs to know and how many systems it connects to. We scope that first, agree what it will and will not cover, and release the parts that can start doing work while the rest is still being prepared.' },
    ],
    faqAr: [
      { q: 'ما الذي يتولاه المساعد فعليًا؟', a: 'العمل المتكرر: الإجابة عن الأسئلة التي تصلك كل يوم بالصيغة نفسها، وتصنيف الاستفسارات قبل أن تصل إلى إنسان، ومتابعة الطلبات التي تُنسى، وتوجيه كل طلب إلى الجهة المناسبة داخل الفريق. وأي ما يحتاج تقديرًا أو قرارًا تجاريًا أو علاقة شخصية يبقى مع من يعمل في مؤسستك.' },
      { q: 'كيف يتعامل مع العربية والإنجليزية في المحادثة نفسها؟', a: 'التعامل بالعربية والإنجليزية معيار أساسي لدينا لا إضافة اختيارية. نعدّ المساعد ليجيب باللغة التي كتب بها العميل، وأن يتحول في منتصف المحادثة حين يتحول العميل، وأن يحفظ السجلات التي ينشئها باللغة التي يعمل بها فريقك فعليًا.' },
      { q: 'ماذا يحدث إذا لم يعرف المساعد الإجابة؟', a: 'يقول ذلك ويحوّل المحادثة. لكل مساعد حدّ مكتوب لما يجوز له الإجابة عنه وما يجب أن يصل إلى إنسان، ويصير التحويل مع رسالة العميل والسياق الذي جُمِع حتى لا يضطر العميل إلى إعادة شرح وضعه.' },
      { q: 'هل يعمل مع الأنظمة التي نستخدمها بالفعل؟', a: 'نعم. نربط المساعد بالأدوات التي تستخدمها اليوم — نظام CRM لتسجيل العملاء، وتقويمًا للحجوزات، ونظام تذاكر للدعم، أو قنوات المراسلة التي يتواصل بها عملاؤك بالفعل. والهدف هو إزالة إعادة الكتابة بين الأنظمة، لا إضافة نظام جديد.' },
      { q: 'كيف تمنع المساعد من اختلاق إجابات؟', a: 'يجيب المساعد من مادتك أنت — خدماتك وسياساتك وإجاباتك المكتوبة ومستنداتك. ونختبره على الأسئلة التي يصل فريقك فعلًا، بما فيها الأسئلة الصعبة، ونراجع المحادثات المبكرة قبل أن يتوسع في العمل منفردًا.' },
      { q: 'كم يستغرق النشر؟', a: 'يعتمد على مقدار ما يحتاج المساعد أن يعرفه عن عملك وعلى عدد الأنظمة التي سيتصل بها. نحدد ذلك النطاق أولًا، ونتفق على ما يشمله وما لا يشمله، ونطلق الأجزاء التي تستطيع العمل بينما يكتمل الباقي.' },
    ],
    ctaMessageEn: 'I\'d like to discuss AI assistants and automation for our business.',
    ctaMessageAr: 'أرغب في مناقشة مساعدين أذكياء وأتمتة لعمالنا.',
    relatedSlugs: ['app-development-saudi-arabia', 'business-website-development-saudi-arabia', 'landing-page-design-saudi-arabia'],
    industriesHeadingEn: 'Where an AI assistant earns its keep',
    industriesHeadingAr: 'أين يستحق المساعد الذكي مكانه',
    industriesEn: [
      {
        name: 'Clinics, hospitals, and healthcare groups',
        desc: 'An assistant that answers the questions patients ask before they book — opening hours, which speciality handles a symptom, what to bring, what an appointment involves — in Arabic and English, and passes anything clinical to the people who are qualified to answer it. It is the difference between a call queue that grows and a front desk that stays calm.',
      },
      {
        name: 'Real estate and property developers',
        desc: 'Site visitors arrive at different moments in the buying cycle, and each one asks a different question: which unit types exist, what the payment schedule looks like, whether an off-plan unit is still available, when the handover date is. An assistant grounded in your current listings and approved answers handles those questions at midnight and passes the qualified buyer to your sales team with the context attached.',
      },
      {
        name: 'Restaurants, cafés, and hospitality venues',
        desc: 'The questions that arrive most often are the easiest ones to answer well — opening hours, the menu, whether a table can be booked, where to find you. Handling them automatically frees the floor staff to do the part of the job that actually needs a person, and the assistant can hand over a reservation request with the party size and the date already attached.',
      },
      {
        name: 'E-commerce and direct-to-consumer brands',
        desc: 'Where the buying questions arrive before the buying — sizing, delivery to a particular city, whether an item is in stock, how a return works. An assistant that knows your catalogue and your policies answers those while your team handles the orders, and it routes anything that looks like a problem to a person rather than improvising a solution.',
      },
      {
        name: 'Industrial suppliers and contractors',
        desc: 'Specification enquiries, lead times, order status, and technical documentation requests arrive in predictable patterns and are answered from material you already publish. The assistant handles those, and connects the enquiry to the right person when the request becomes a quote or a technical question rather than an informational one.',
      },
      {
        name: 'Professional services and consultancies',
        desc: 'The first contact a firm receives is often a question about scope rather than a request for work. An assistant that explains what the practice does, who it serves, and how an engagement begins lets the firm qualify an enquiry properly, while the partners spend their time on the conversations that need their judgement.',
      },
    ],
    industriesAr: [
      {
        name: 'العيادات والمستشفيات ومجموعات الرعاية الصحية',
        desc: 'مساعد يجيب عن الأسئلة التي يطرحها المرضى قبل حجز موعدهم — مواعيد العمل، والتخصص الذي يتعامل مع العرض، وماذا يحضرون، وما الذي يتضمّنه الموعد — بالعربية والإنجليزية، ويحوّل كل ما له صلة بالجانب الطبي إلى من يملك تأهيله. هذا هو الفرق بين طابور اتصال يكبر وردهة استقبال هادئة.',
      },
      {
        name: 'العقارات والمطوّرون العقاريون',
        desc: 'يصل زوار الموقع في مراحل مختلفة من دورة الشراء، ولكل منهم سؤال مختلف: ما أنواع الوحدات المتاحة، وكيف يبدو جدول الدفع، وهل ما زالت وحدة على الخارطة متاحة، ومتى موعد التسليم. مساعد يستند إلى قوائمك الحالية وإجاباتك المعتمدة يجيب عن هذه الأسئلة في أي ساعة، ويحوّل المشتري المؤهل إلى فريق المبيعات ومعه السياق.',
      },
      {
        name: 'المطاعم والمقاهي وأماكن الضيافة',
        desc: 'الأسئلة التي تصلك أكثر هي الأسئلة الأسهل إجابةً — مواعيد العمل، والمنيو، وهل يمكن حجز طاولة، وأين تجدنا. معالجة تلك آليًا تحرر طاقم الصالة لأداء الجزء من العمل الذي يحتاج إنسانًا فعلاً، ويمكن للمساعد أن يسلّم طلب الحجز ومعه عدد الأشخاص والتاريخ.',
      },
      {
        name: 'التجارة الإلكترونية والعلامات المباشرة للمستهلك',
        desc: 'أسئلة الشراء تصل قبل الشراء — المقاسات، والتوصيل إلى مدينة معينة، وهل الصنف متوفر، وكيف يعمل الإرجاع. مساعد يعرف الكتالوج وسياساتك يجيب عن ذلك بينما يتولى فريقك الطلبات، ويحوّل ما يشبه مشكلة إلى إنسان بدل أن يخترع حلًا من عنده.',
      },
      {
        name: 'موردو الصناعة والمقاولون',
        desc: 'استفسارات المواصفات، ومدة التوريد، وحالة الطلب، وطلبات الوثائق الفنية، تصل بأنماط متوقعة وتُجاب من مواد تنشرها بالفعل. يتولى المساعد ذلك، ويربط الاستفسار بالشخص المناسب عندما يتحول الطلب من سؤال معلوماتي إلى عرض سعر أو سؤال فني.',
      },
      {
        name: 'الخدمات المهنية والاستشارات',
        desc: 'أكثر ما يصل إلى المكتب أول مرة سؤال عن نطاق العمل لا طلب لمشروع. مساعد يشرح ما تفعله الممارسة ولمن تخدم وكيف تبدأ العلاقة، يتيح للمكتب تأهيل الاستفسار تأهيلًا صحيحًا، بينما يتفرغ الشركاء للمحادثات التي تحتاج حكمهم.',
      },
    ],
    relatedPagesHeadingEn: 'AI websites we build for Saudi sectors',
    relatedPagesHeadingAr: 'مواقع الذكاء الاصطناعي التي نبنيها للقطاعات السعودية',
    relatedPagesEn: [
      { label: 'AI websites for clinics', href: '/ai-websites-for-clinics-saudi-arabia', desc: 'Patient-facing sites that answer the questions people ask before they book an appointment, in Arabic and English.' },
      { label: 'AI websites for real estate', href: '/ai-websites-for-real-estate-saudi-arabia', desc: 'Project sites that qualify buyers, explain availability, and hand qualified enquiries to your sales team.' },
      { label: 'AI websites for restaurants', href: '/ai-websites-for-restaurants-saudi-arabia', desc: 'Menu-led sites that handle opening hours, reservations, and the practical questions diners arrive with.' },
      { label: 'AI websites for e-commerce', href: '/ai-websites-for-ecommerce-saudi-arabia', desc: 'Storefronts with an assistant that knows the catalogue, the delivery rules, and the returns policy.' },
      { label: 'AI websites for industrial suppliers', href: '/ai-websites-for-industrial-suppliers-saudi-arabia', desc: 'Bilingual supplier sites built around specifications, lead times, and technical documentation requests.' },
      { label: 'AI websites for hotels and hospitality', href: '/ai-websites-for-hotels-hospitality-saudi-arabia', desc: 'Hospitality sites that answer booking questions and handle the enquiries that arrive after midnight.' },
      { label: 'AI websites for government suppliers', href: '/ai-websites-for-government-suppliers-saudi-arabia', desc: 'Capability sites for Saudi contractors and suppliers bidding on public sector work, with structured qualification data and tender enquiry handling.' },
      { label: 'How AI changes website projects', href: '/how-ai-changes-website-projects', desc: 'A practical guide for Saudi businesses on what changes in a website project when an AI assistant is added.' },
    ],
    relatedPagesAr: [
      { label: 'مواقع الذكاء الاصطناعي للعيادات', href: '/ai-websites-for-clinics-saudi-arabia', desc: 'مواقع موجهة للمرضى تجيب عن الأسئلة التي يطرحونها قبل حجز موعدهم، بالعربية والإنجليزية.' },
      { label: 'مواقع الذكاء الاصطناعي للعقار', href: '/ai-websites-for-real-estate-saudi-arabia', desc: 'مواقع مشاريع تؤهّل المشترين، وتشرح التوافر، وتسلم الاستفسارات المؤهلة لفريق المبيعات.' },
      { label: 'مواقع الذكاء الاصطناعي للمطاعم', href: '/ai-websites-for-restaurants-saudi-arabia', desc: 'مواقع قائمة على المينيو تتعامل مع مواعيد العمل والحجوزات والأسئلة العملية التي يصل بها الزبائن.' },
      { label: 'مواقع الذكاء الاصطناعي للمتاجر الإلكترونية', href: '/ai-websites-for-ecommerce-saudi-arabia', desc: 'متاجر إلكترونية يساعد فيها مساعد يعرف الكتالوج وقواعد التوصيل وسياسة الإرجاع.' },
      { label: 'مواقع الذكاء الاصطناعي لموردي الصناعة', href: '/ai-websites-for-industrial-suppliers-saudi-arabia', desc: 'مواقع موردين ثنائية اللغة مبنية حول المواصفات ومدة التوريد وطلبات الوثائق الفنية.' },
      { label: 'مواقع الذكاء الاصطناعي للفنادق والضيافة', href: '/ai-websites-for-hotels-hospitality-saudi-arabia', desc: 'مواقع ضيافة تجيب عن أسئلة الحجز وتتعامل مع الاستفسارات التي تصل بعد منتصف الليل.' },
      { label: 'مواقع الذكاء الاصطناعي لموردي الجهات الحكومية', href: '/ai-websites-for-government-suppliers-saudi-arabia', desc: 'مواقع قدرات للمقاولين والموردين السعوديين المتقدمين بأعمال القطاع العام، ببيانات تأهيل مهيكلة ومعالجة استفسارات المناقصات.' },
      { label: 'كيف يغيّر الذكاء الاصطناعي مشاريع المواقع', href: '/how-ai-changes-website-projects', desc: 'دليل عملي للشركات السعودية حول ما الذي يتغير في مشروع الموقع حين يُضاف مساعد ذكي.' },
    ],
  },
  {
    slug: 'website-maintenance-saudi-arabia',
    division: 'digital',
    shortName: 'website-maintenance',
    nameEn: 'Website Maintenance in Saudi Arabia',
    nameAr: 'صيانة المواقع في السعودية',
    heroImage: SB + 'website-maintenance.jpg',
    valuePropEn: 'We maintain the websites we build — ongoing updates, security, and improvements for platforms developed by our team. If we built it, we know it.',
    valuePropAr: 'نصون المواقع التي نبنيها — تحديثات مستمرة وأمان وتحسينات للمنصات التي طوّرها فريقنا. إذا بناه فريقنا، نعرفه.',
    whatWeDeliverEn: [
      'Core platform and plugin updates',
      'Security monitoring and incident response',
      'Performance optimisation',
      'Content updates for your team',
      'Hosting management and uptime monitoring',
    ],
    whatWeDeliverAr: [
      'تحديثات المنصة الأساسية والإضافات',
      'مراقبة الأمان والاستجابة للحوادث',
      'تحسين الأداء',
      'تحديثات المحتوى لفريقك',
      'إدارة الاستضافة ومراقبة وقت التشغيل',
    ],
    howWeWorkEn: [
      { step: 'Audit', desc: 'We review your current website — its stack, its security posture, and its performance — before setting up ongoing maintenance.' },
      { step: 'Setup', desc: 'We configure monitoring, set update schedules, and establish the process for content updates your team needs to request.' },
      { step: 'Ongoing', desc: 'Regular updates, security checks, and performance reviews — on a schedule that keeps your site current and secure.' },
    ],
    howWeWorkAr: [
      { step: 'المراجعة', desc: 'نراجع موقعك الحالي — مكدسه وحالته الأمنية وأدائه — قبل إعداد الصيانة المستمرة.' },
      { step: 'الإعداد', desc: 'نُعدّ المراقبة ونضع جداول التحديث ونؤسس عملية طلب تحديثات المحتوى التي يحتاجها فريقك.' },
      { step: 'المستمر', desc: 'تحديثات منتظمة وفحوصات أمان ومراجعات أداء — على جدول يبقي موقعك محدّثاً وآمناً.' },
    ],
    whereWeWorkEn: 'We maintain websites for businesses across Saudi Arabia — in Riyadh, Jeddah, Khobar, Dammam, and Jubail — and serve clients throughout the Gulf.',
    whereWeWorkAr: 'نصون المواقع للأعمال في أرجاء السعودية — في الرياض وجدة والخبر والدمام والجبيل — ونخدم العملاء في مختلف دول الخليج.',
    faqEn: [
      { q: 'Do you only maintain websites you built?', a: 'We primarily maintain platforms we have built — this allows us to work efficiently and know the codebase. For sites built elsewhere, we assess on a case-by-case basis.' },
      { q: 'What happens if there is a security incident?', a: 'We respond to security incidents as part of the maintenance contract — identifying and closing the vulnerability, restoring any affected data, and implementing preventive measures.' },
      { q: 'Can we request content updates as part of the contract?', a: 'Yes — maintenance contracts include a defined number of content update hours per month, with additional hours available as needed.' },
    ],
    faqAr: [
      { q: 'هل تصونّون فقط المواقع التي بنيتموها؟', a: 'نصونّ أساساً المنصات التي بنيناها — مما يتيح لنا العمل بكفاءة ومعرفة قاعدة الكود. للمواقع المبنية في مكان آخر، نقيّم كل حالة على حدة.' },
      { q: 'ماذا يحدث في حال حدوث حادث أمني؟', a: 'نستجيب لحوادث الأمان كجزء من عقد الصيانة — تحديد الثغرة وإغلاقها واستعادة أي بيانات متأثرة وتنفيذ إجراءات وقائية.' },
      { q: 'هل يمكننا طلب تحديثات محتوى كجزء من العقد؟', a: 'نعم — عقود الصيانة تشمل عدداً محدداً من ساعات تحديث المحتوى شهرياً، مع ساعات إضافية حسب الحاجة.' },
    ],
    ctaMessageEn: 'I\'d like to discuss website maintenance for our platform.',
    ctaMessageAr: 'أرغب في مناقشة صيانة الموقع ل منصتنا.',
    relatedSlugs: ['business-website-development-saudi-arabia', 'app-development-saudi-arabia', 'landing-page-design-saudi-arabia'],
  },
]

export const SERVICES_BY_SLUG = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
) as Record<ServiceSlug, ServicePage>

export const ALL_SLUGS = SERVICES.map((s) => s.slug)
