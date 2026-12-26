export interface ProjectItem {
  id: string;
  index: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  year: string;
  descriptionAr: string;
  impactAr: string;
  metrics: { labelAr: string; value: string }[];
  stack: string[];
  images: string[];
  image?: string;
  accent: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExpertisePillar {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  capabilitiesAr: string[];
  accent: 'electric' | 'cyan' | 'purple';
  nodes: string[];
}

export interface ProcessStage {
  id: string;
  step: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  descriptionAr: string;
  deliverablesAr: string[];
  accent: string;
}

export const DEVELOPER_PROFILE = {
  brandAr: 'عكار',
  brandEn: 'AKAR',
  fullNameAr: 'عكار — AKAR',
  roleAr: 'مهندس برمجيات وأنظمة متكاملة',
  roleEn: 'FULL-STACK ARCHITECT & CREATIVE DEVELOPER',
  heroHeadlineAr: 'أَبْنِي عَوَالِمَ رَقْمِيَّة.',
  heroHeadlineEn: 'I BUILD DIGITAL WORLDS.',
  heroSubheadlineAr:
    'مطور أنظمة متكاملة أصمم وأهندس منصات ويب استثنائية، واجهات تفاعلية عالية الدقة، وبُنى تحتية سحابية فائقة الأداء.',
  heroSubheadlineEn: 'Full-Stack Developer crafting powerful digital experiences.',
  availabilityAr: 'متاح للمشاريع الاستثنائية والأنظمة المعقدة',
  locationAr: 'عن بُعد — العالم الرقمي',
  email: 'abdzx455@gmail.com',
  whatsappNumber: '+249125494347',
  whatsappDisplay: '+249125494347',
  githubUrl: 'https://github.com/AbdulramanOmar',
  linkedinUrl: 'https://www.linkedin.com/in/3kar-omer/',
};

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'restaurant-os',
    index: '01',
    titleAr: 'نظام إدارة المطاعم الذكي',
    titleEn: 'Restaurant Management System',
    categoryAr: 'منصة عمليات ونقاط بيع سحابية',
    categoryEn: 'FULL-STACK POS & KITCHEN OS',
    year: '2026',
    descriptionAr:
      'منظومة تشغيلية متكاملة لإدارة المطاعم وسلاسل الضيافة؛ تربط نقاط البيع المباشرة، شاشات المطبخ الفورية، خرائط الطاولات التفاعلية، وجرد المخزون الآلي عبر مزامنة لحظية دون تأخير.',
    impactAr: 'تقليص زمن معالجة الطلبات بنسبة 42% مع تشغيل متعدد الفروع في الزمن الحقيقي.',
    metrics: [
      { labelAr: 'زمن الاستجابة', value: '< 35ms' },
      { labelAr: 'تزامن الفروع', value: 'Real-Time' },
      { labelAr: 'استقرار التشغيل', value: '99.98%' },
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    images: ['/projects/لوحة تحكم المطاعم.jpeg','/projects/rst (1).png','/projects/rst (2).png','/projects/rst (3).png',],
    accent: '#2563FF',
    liveUrl: 'https://restaurant-os.akar.dev',
    repoUrl: 'https://github.com/AbdulramanOmar/Pos-restaurant',
  },
  {
    id: 'pharmacy-core',
    index: '02',
    titleAr: 'نظام إدارة الصيدليات المتكامل',
    titleEn: 'Pharmacy Management System',
    categoryAr: 'بنية تحتية طبية ومراقبة مخزون',
    categoryEn: 'CLINICAL INVENTORY & BILLING',
    year: '2025',
    descriptionAr:
      'نظام صيدلاني دقيق يجمع بين قراءة الباركود فائقة السرعة، تنبيهات الصلاحية الذكية، تتبع الدفعات الدوائية، ومحرك الفوترة المتوافق مع الأنظمة الضريبية والطبية.',
    impactAr: 'إدارة أكثر من 18,000 صنف دوائي بدقة تتبع كاملة وخفض الهدر المخزوني بنسبة 64%.',
    metrics: [
      { labelAr: 'الأصناف المدعومة', value: '18K+' },
      { labelAr: 'دقة التتبع', value: '100%' },
      { labelAr: 'سرعة البحث', value: '12ms' },
    ],
    stack: ['React', 'Redux', 'Express.js', 'PostgreSQL', 'Nginx', 'PM2'],
    images: ['/projects/لوحة تحكم صيدليات.jpeg','/projects/pah (1).png','/projects/pah (2).png','/projects/pah (3).png',],
    accent: '#00C8FF',
    liveUrl: 'https://pharmacy-core.akar.dev',
    repoUrl: 'https://github.com/AbdulramanOmar/Pos-pharmacy',
  },
  {
    id: 'spikefast-lms',
    index: '03',
    titleAr: 'منصة SpikeFast Academy التعليمية',
    titleEn: 'SpikeFast Academy LMS',
    categoryAr: 'منصة تعليم إلكتروني وبث تفاعلي',
    categoryEn: 'INTERACTIVE LEARNING PLATFORM',
    year: '2026',
    descriptionAr:
      'أكاديمية رقمية متكاملة لإدارة المسارات التعليمية، بث المحتوى المرئي المحمي، الاختبارات التفاعلية، التدرج المهاري للطلاب، ولوحات تحليل الأداء للمدربين.',
    impactAr: 'استيعاب آلاف المتعلمين المتزامنين مع بنية بث مرنة ومعمارية Micro-caching عالية الكفاءة.',
    metrics: [
      { labelAr: 'متعلمون متزامنون', value: '10K+' },
      { labelAr: 'حماية البث', value: 'HLS + Token' },
      { labelAr: 'أداء الواجهة', value: '99 Lighthouse' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'AWS'],
    images: ['/projects/spikefast (3).jpeg','/projects/spikefast (1).jpeg','/projects/spikefast (2).jpeg'],
    accent: '#8B5CF6',
    liveUrl: 'https://spikefast.ly',
    repoUrl: 'https://github.com/AbdulramanOmar/spikefast-lms',
  },
  {
    id: 'shyakatek',
    index: '04',
    titleAr: 'متجر شياكتك للأزياء — Shyakatek',
    titleEn: 'Shyakatek — E-Commerce & Admin OS',
    categoryAr: 'متجر أزياء إلكتروني ولوحة تحكم شاملة',
    categoryEn: 'FULL-STACK E-COMMERCE PLATFORM',
    year: '2026',
    descriptionAr:
      'منصة تجارة إلكترونية متكاملة للأزياء والملابس، تضم واجهة تسوق عربية سريعة بفلاتر متقدمة للمقاسات والألوان والأسعار، نظام تقييمات وآراء العملاء، حسابات شخصية لمتابعة الطلبات، ولوحة تحكم إدارية شاملة لإدارة المنتجات والمخزون والطلبات والمدفوعات.',
    impactAr: 'تجربة تسوق متجاوبة مع ربط لحظي بين واجهة المتجر ومركز إدارة الطلبات والمدفوعات (Stripe والدفع عند التوصيل).',
    metrics: [
      { labelAr: 'لوحة التحكم', value: 'Admin OS' },
      { labelAr: 'الدفع الإلكتروني', value: 'Stripe + COD' },
      { labelAr: 'التجربة', value: 'RTL متجاوب' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Stripe'],
    images: [
      '/projects/' + encodeURIComponent('شياكتك (3).jpeg'),
      '/projects/' + encodeURIComponent('شياكتك (1).jpeg'),
      '/projects/' + encodeURIComponent('شياكتك (4).jpeg'),
    ],
    accent: '#8B5CF6',
  },
  {
    id: 'premium-stays',
    index: '05',
    titleAr: 'بريميوم للشقق الفندقية — Premium Stays',
    titleEn: 'Premium Stays — Luxury Apartments Booking',
    categoryAr: 'منصة حجز وإدارة الشقق الفندقية الفاخرة',
    categoryEn: 'HOSPITALITY & BOOKING PLATFORM',
    year: '2026',
    descriptionAr:
      'منصة متكاملة لحجز وإدارة الشقق الفندقية والمجمعات السكنية الفاخرة حول العالم، تضم محرك بحث وتصفية ذكياً حسب الوجهة والتواريخ والميزانية، صفحات تفاصيل تفاعلية للوحدات والأسعار بالليلة، وبوابة لإدارة الحجوزات والإقامات في واجهة عربية سلسة.',
    impactAr:
      'تقديم تجربة حجز مباشر موثوقة عبر 5 شاشات رئيسية متكاملة تربط الضيوف بالوحدات والمجمعات الفندقية بسرعة ووضوح.',
    metrics: [
      { labelAr: 'الحجز والإقامة', value: 'حجز فوري' },
      { labelAr: 'الواجهات', value: '5 شاشات' },
      { labelAr: 'التجربة', value: 'RTL / عربي' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'REST API'],
    images: ['/projects/booking.jpeg'],
    accent: '#2563FF',
  },
  {
    id: 'cloud-nexus',
    index: '06',
    titleAr: 'منظومة تطبيقات الويب المؤسسية',
    titleEn: 'Full-Stack Web Applications',
    categoryAr: 'هندسة منصات سحابية وأنظمة API',
    categoryEn: 'ENTERPRISE FULL-STACK SUITE',
    year: '2025',
    descriptionAr:
      'سلسلة تطبيقات ويب متكاملة عالية الاعتمادية تجمع بين لوحات تحكم ثلاثية الأبعاد، بوابات دفع، بُنى REST API مؤمّنة، ونشر مؤتمت عبر حاويات Docker وNginx.',
    impactAr: 'بناء أنظمة إنتاجية قابلة للتوسع الأفقي تتحمل أحمال الذروة بسلاسة كاملة.',
    metrics: [
      { labelAr: 'نقاط النهاية', value: '120+ APIs' },
      { labelAr: 'معمارية النشر', value: 'CI/CD Docker' },
      { labelAr: 'الأمان', value: 'Zero-Trust' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Redis', 'Docker', 'Linux'],
    images: ['/projects/fullstack.jpg'],
    accent: '#2563FF',
    liveUrl: 'https://nexus.akar.dev',
    repoUrl: 'https://github.com/akar-dev/enterprise-suite',
  },
  {
    id: 'flipside',
    index: '07',
    titleAr: 'منصة FlipSide للصحة النفسية ',
    titleEn: 'FlipSide — Mental Wellness & Therapy',
    categoryAr: 'منصة صحية ثنائية اللغة ولوحة تحكم',
    categoryEn: 'WELLNESS PLATFORM & DASHBOARD',
    year: '2025',
    descriptionAr:
      'منصة متكاملة للصحة النفسية وبرامج التعافي والاستشارات المتخصصة (AR/EN)، تضم حجز الجلسات، السفر للتعافي في الطبيعة، ورش العمل، البودكاست، ولوحة تحكم إدارية متكاملة.',
    impactAr: 'تجربة هادئة وسلسة ثنائية اللغة تربط المختصين بالمستفيدين عبر نظام إدارة برامج متكامل.',
    metrics: [
      { labelAr: 'اللغات', value: 'AR / EN' },
      { labelAr: 'الأقسام العلاجية', value: '6+ مسارات' },
      { labelAr: 'الإدارة', value: 'لوحة تحكم' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST API'],
    images: ['/projects/flipside.png'],
    accent: '#00C8FF',
  },
  {
    id: 'lets-joy',
    index: '08',
    titleAr: 'منصة Let\'s Joy للفعاليات والبهجة',
    titleEn: "Let's Joy — Events & Custom Experiences",
    categoryAr: 'منصة فعاليات وطلبات مخصصة',
    categoryEn: 'EVENTS & COMMERCE EXPERIENCE',
    year: '2025',
    descriptionAr:
      'موقع تفاعلي لتنظيم الفعاليات والورش الإبداعية وطلبات الكيك والمناسبات الخاصة، مع خيارات طلب وتوصيل متعددة، اقتراح المبادرات المجتمعية، ومعرض تجارب نابض بالحياة.',
    impactAr: 'رفع تفاعل العملاء وتبسيط مسار حجز الفعاليات والطلبات المخصصة في واجهة عربية سلسة.',
    metrics: [
      { labelAr: 'قنوات الطلب', value: '4 مسارات' },
      { labelAr: 'التجربة', value: 'تفاعلية RTL' },
      { labelAr: 'الاستجابة', value: '99% Mobile' },
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js'],
    images: ["/projects/Let's-joy.png"],
    accent: '#8B5CF6',
  },
  {
    id: 'myschool',
    index: '09',
    titleAr: 'منصة مدرستي التعليمية',
    titleEn: 'MySchool — Interactive Learning Hub',
    categoryAr: 'منصة تعليم إلكتروني ودورات',
    categoryEn: 'E-LEARNING & COURSES PORTAL',
    year: '2025',
    descriptionAr:
      'منصة تعليمية عربية شاملة لربط المعلمين والطلاب وإدارة المسارات التدريبية والدورات التفاعلية، مع تصفية الكورسات، ملفات الخبراء، والأسئلة الشائعة بتصميم متجاوب بالكامل.',
    impactAr: 'تسهيل الوصول للمحتوى التعليمي وتنظيم الكورسات والدورات القصيرة في واجهة سريعة وموحّدة.',
    metrics: [
      { labelAr: 'تصفية الدورات', value: 'فورية' },
      { labelAr: 'التوافق', value: 'جميع الأجهزة' },
      { labelAr: 'التجربة', value: 'RTL Native' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'REST API'],
    images: ['/projects/myschool.png'],
    accent: '#8B5CF6',
  },
  {
    id: 'smart-options',
    index: '10',
    titleAr: 'الخيارات الذكية للمقاولات',
    titleEn: 'Smart Options Contracting',
    categoryAr: 'منصة شركات هندسية ومقاولات',
    categoryEn: 'ENGINEERING & CONTRACTING',
    year: '2025',
    descriptionAr:
      'بوابة رقمية ثنائية اللغة لشركة مقاولات وحلول هندسية متقدمة تشمل أعمال الـ MEP، الهياكل الحديدية، العزل والطلاء الصناعي، استعراض المشاريع المنفذة، والالتزام بمعايير الكود السعودي.',
    impactAr: 'تعزيز الحضور المؤسسي الاحترافي وتسهيل استقبال طلبات المشاريع الهندسية والمناقصات.',
    metrics: [
      { labelAr: 'الخدمات الهندسية', value: '9 قطاعات' },
      { labelAr: 'اللغات', value: 'AR / EN' },
      { labelAr: 'الاعتمادية', value: 'كود البناء' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Nginx'],
    images: ['/projects/smarts-options.png'],
    accent: '#00C8FF',
  },
  {
    id: 'citypac',
    index: '11',
    titleAr: 'مصنع مدينة التغليف — CityPac',
    titleEn: 'CityPac Packaging & Custom Store',
    categoryAr: 'متجر صناعي وتخصيص قوالب',
    categoryEn: 'INDUSTRIAL E-COMMERCE & BUILDER',
    year: '2025',
    descriptionAr:
      'منصة تجارة إلكترونية صناعية متخصصة في تصنيع وطباعة علب الكرتون والأكياس الورقية، تضم كتالوج منتجات بالأسعار والمقاسات والألوان مع أداة تخصيص القوالب وطلب التصاميم.',
    impactAr: 'أتمتة طلبات التغليف التجاري وتقديم تجربة تسوق وتخصيص فورية للمنتجات الورقية.',
    metrics: [
      { labelAr: 'الطلبات', value: 'متجر متكامل' },
      { labelAr: 'الميزة الأبرز', value: 'تخصيص قالب' },
      { labelAr: 'العملة', value: 'ر.س / فوري' },
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    images: ['/projects/' + encodeURIComponent('مصنع تغليف المدينه.png')],
    accent: '#2563FF',
  },
  {
    id: 'wathr-alamara',
    index: '12',
    titleAr: 'وثر العمارة للترميم والتنمية',
    titleEn: 'Wathr Al-Amara — Architectural Restoration',
    categoryAr: 'منصة مشاريع عمرانية وتنموية',
    categoryEn: 'URBAN RESTORATION & NON-PROFIT',
    year: '2025',
    descriptionAr:
      'منصة مؤسسية لعرض مشاريع التحول العمراني والترميم المستدام ومشاريع تبريد الممرات بالمشاعر المقدسة وترميم المساجد والبيوت التراثية، مع بوابة الشركاء والتواصل المباشر.',
    impactAr: 'توثيق رقمي احترافي للمبادرات الهندسية الكبرى وإبراز الأثر المجتمعي وشبكة الشركاء.',
    metrics: [
      { labelAr: 'المشاريع الميدانية', value: '12+ مشروع' },
      { labelAr: 'الشركاء', value: 'جهات وطنية' },
      { labelAr: 'التواصل', value: 'WhatsApp Live' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    images: ['/projects/' + encodeURIComponent('وثر-العمارة.png')],
    accent: '#00C8FF',
  },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'frontend',
    code: 'SYS // 01',
    titleAr: 'هندسة الواجهات الأمامية',
    titleEn: 'Frontend Engineering',
    summaryAr:
      'تصميم وبناء واجهات سينمائية سريعة الاستجابة باستخدام React وNext.js وTypeScript مع حركات WebGL وGSAP دقيقة دون التضحية بالأداء.',
    capabilitiesAr: ['معمارية مكونات معيارية', 'حركات 60fps وWebGL', 'تجربة مستخدم RTL مثالية'],
    accent: 'cyan',
    nodes: ['React 19', 'Next.js', 'TypeScript', 'Tailwind', 'WebGL'],
  },
  {
    id: 'backend',
    code: 'SYS // 02',
    titleAr: 'تطوير الأنظمة الخلفية',
    titleEn: 'Backend Development',
    summaryAr:
      'بناء محركات منطق أعمال صلبة وآمنة عبر Node.js وExpress مع إدارة الطوابير، الصلاحيات الدقيقة، ومعالجة البيانات عالية التزامن.',
    capabilitiesAr: ['أمان وJWT & RBAC', 'معالجة متزامنة سريعة', 'بنية Clean Architecture'],
    accent: 'electric',
    nodes: ['Node.js', 'Express.js', 'Workers', 'Auth', 'Queues'],
  },
  {
    id: 'database',
    code: 'SYS // 03',
    titleAr: 'هندسة قواعد البيانات',
    titleEn: 'Database Architecture',
    summaryAr:
      'تصميم مخططات بيانات علائقية وغير علائقية محسّنة للاستعلامات الثقيلة باستخدام PostgreSQL وMongoDB مع طبقات تخزين مؤقت في Redis.',
    capabilitiesAr: ['فهرسة متقدمة للاستعلامات', 'استراتيجيات Caching ذكية', 'نسخ احتياطي واسترداد'],
    accent: 'purple',
    nodes: ['PostgreSQL', 'MongoDB', 'Redis', 'Indexing', 'ACID'],
  },
  {
    id: 'api',
    code: 'SYS // 04',
    titleAr: 'تطوير واجهات البرمجة',
    titleEn: 'API Development',
    summaryAr:
      'تصميم REST APIs موثقة وقابلة للتوسع مع Rate Limiting، التحقق الصارم من المخططات، وتكاملات Webhooks وبوابات الدفع.',
    capabilitiesAr: ['عقود بيانات صارمة', 'توثيق OpenAPI كامل', 'حماية ضد الهجمات'],
    accent: 'cyan',
    nodes: ['REST API', 'WebSockets', 'Rate Limit', 'OpenAPI', 'Webhooks'],
  },
  {
    id: 'server',
    code: 'SYS // 05',
    titleAr: 'إدارة الخوادم والبنية التحتية',
    titleEn: 'Server Management',
    summaryAr:
      'تهيئة خوادم Linux الإنتاجية، ضبط Nginx كوكيل عكسي عالي الكفاءة، وإدارة العمليات المستمرة عبر PM2 ومراقبة الموارد.',
    capabilitiesAr: ['تحصين خوادم Linux', 'ضبط SSL/TLS وNginx', 'مراقبة الأداء والسجلات'],
    accent: 'electric',
    nodes: ['Linux', 'Nginx', 'PM2', 'SSL/TLS', 'Firewall'],
  },
  {
    id: 'devops',
    code: 'SYS // 06',
    titleAr: 'النشر والتشغيل السحابي',
    titleEn: 'Deployment & DevOps',
    summaryAr:
      'أتمتة خطوط البناء والنشر باستخدام Docker وGitHub Actions والخدمات السحابية AWS لضمان إطلاقات خالية من التوقف.',
    capabilitiesAr: ['حاويات Docker معزولة', 'نشر مستمر Zero-Downtime', 'بنية سحابية قابلة للتوسع'],
    accent: 'purple',
    nodes: ['Docker', 'AWS', 'Git', 'GitHub', 'CI/CD'],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'discover',
    step: '01',
    titleAr: 'الاستكشاف والتحليل',
    titleEn: 'DISCOVER',
    subtitleAr: 'تفكيك التعقيد ورسم الرؤية',
    descriptionAr:
      'نغوص في جوهر المشروع، نحلل احتياجات المستخدمين وتدفقات البيانات، ونحدد المعمارية المثلى قبل كتابة سطر كود واحد.',
    deliverablesAr: ['تحليل المتطلبات', 'تخطيط تدفق البيانات', 'اختيار المكدس التقني'],
    accent: '#00C8FF',
  },
  {
    id: 'design',
    step: '02',
    titleAr: 'التصميم والهيكلة',
    titleEn: 'DESIGN',
    subtitleAr: 'نحت التجربة البصرية والمعمارية',
    descriptionAr:
      'نصمم واجهات رقمية جريئة ومخططات قواعد بيانات دقيقة، مع موازنة مثالية بين الجمال السينمائي وسهولة الاستخدام.',
    deliverablesAr: ['النظام البصري والحركي', 'مخطط قاعدة البيانات', 'عقود الـ API'],
    accent: '#2563FF',
  },
  {
    id: 'develop',
    step: '03',
    titleAr: 'التطوير والهندسة',
    titleEn: 'DEVELOP',
    subtitleAr: 'كتابة كود نظيف عالي الأداء',
    descriptionAr:
      'نبني الواجهة والخلفية بتكامل كامل، مع اختبار كل مسار برمجي، تحسين سرعة الاستجابة، وضبط كل تفصيل تفاعلي.',
    deliverablesAr: ['تطوير Full-Stack متكامل', 'اختبارات الأداء والأمان', 'حركات وتفاعلات 60fps'],
    accent: '#8B5CF6',
  },
  {
    id: 'deploy',
    step: '04',
    titleAr: 'الإطلاق والتوسع',
    titleEn: 'DEPLOY',
    subtitleAr: 'تشغيل سحابي مستقر بلا توقف',
    descriptionAr:
      'نؤتمت الحاويات ونضبط الخوادم وشهادات الأمان والمراقبة اللحظية، ليصل منتجك إلى العالم بأعلى جاهزية واستقرار.',
    deliverablesAr: ['حاويات Docker & Nginx', 'مراقبة حية وتنبيهات', 'قابلية توسع مستمرة'],
    accent: '#00C8FF',
  },
];

export const ABOUT_STATS = [
  { value: '+40', labelAr: 'نظام ومنصة رقمية منجزة' },
  { value: '99.9%', labelAr: 'جاهزية واستقرار الأنظمة' },
  { value: 'Full', labelAr: 'تغطية شاملة من الواجهة للخادم' },
  { value: '60fps', labelAr: 'انسيابية حركية وتجربة سينمائية' },
];
