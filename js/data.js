// ========= MOCK DATA =========

const USERS = [
  { id: 1, name: "محمد الأحمدي", username: "m_ahmadi", type: "student", avatar: "https://randomuser.me/api/portraits/men/1.jpg", level: "طالب متميز ⭐", rating: 4.9, reviews: 87, bio: "طالب هندسة برمجيات في السنة الرابعة. متخصص في تطوير تطبيقات الويب وتصميم واجهات المستخدم. أعمل على مشاريع حقيقية منذ سنتين.", skills: ["تطوير الويب", "React", "UI/UX", "JavaScript"], orders: 124, university: "جامعة الملك عبدالله", major: "هندسة برمجيات", country: "السعودية", joined: "يناير 2023" },
  { id: 2, name: "سارة العمري", username: "sara_omari", type: "student", avatar: "https://randomuser.me/api/portraits/women/2.jpg", level: "بائع جديد", rating: 4.7, reviews: 34, bio: "طالبة تصميم جرافيك في السنة الثالثة. أحب إبداع هويات بصرية مميزة للمشاريع الناشئة.", skills: ["تصميم جرافيك", "Illustrator", "Photoshop", "Branding"], orders: 47, university: "جامعة الأميرة نورة", major: "تصميم جرافيك", country: "السعودية", joined: "مارس 2023" },
  { id: 3, name: "يوسف العلي", username: "yousuf_ali", type: "student", avatar: "https://randomuser.me/api/portraits/men/3.jpg", level: "بائع محترف 🏆", rating: 5.0, reviews: 213, bio: "طالب حاسب آلي متخصص في الذكاء الاصطناعي والتعلم الآلي. ساعدت أكثر من 100 طالب في مشاريع Python.", skills: ["Python", "AI/ML", "تحليل البيانات", "TensorFlow"], orders: 298, university: "جامعة الملك سعود", major: "علم الحاسب", country: "السعودية", joined: "سبتمبر 2022" },
  { id: 4, name: "ريم الزهراني", username: "reem_z", type: "student", avatar: "https://randomuser.me/api/portraits/women/4.jpg", level: "طالب متميز ⭐", rating: 4.8, reviews: 62, bio: "طالبة إدارة أعمال، متخصصة في التسويق الرقمي وإدارة وسائل التواصل الاجتماعي.", skills: ["تسويق رقمي", "إدارة السوشيال ميديا", "محتوى", "SEO"], orders: 89, university: "جامعة طيبة", major: "إدارة أعمال", country: "المدينة المنورة", joined: "أكتوبر 2023" },
  { id: 5, name: "عمر الشمري", username: "omar_sh", type: "client", avatar: "https://randomuser.me/api/portraits/men/5.jpg", type: "client" },
];

const GIGS = [
  {
    id: 1, sellerId: 1,
    title: "تطوير موقع ويب احترافي باستخدام React وTailwind",
    description: "سأقوم بتصميم وتطوير موقع ويب احترافي ومتجاوب مع جميع الأجهزة. الموقع سيكون سريع وجميل ويعكس هوية مشروعك.",
    fullDescription: "أقدم لك خدمة تطوير مواقع ويب متكاملة باستخدام أحدث التقنيات مثل React وTailwind CSS وNode.js. سيكون موقعك:\n✅ سريع الأداء ومُحسَّن لمحركات البحث\n✅ متجاوب مع جميع الشاشات\n✅ بتصميم عصري وجذاب\n✅ مع لوحة إدارة بسيطة",
    price: 250, deliveryDays: 7, category: "تطوير الويب", tags: ["React", "Tailwind", "مواقع ويب"],
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80", "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"],
    rating: 4.9, reviews: 87, orders: 124, seller: USERS[0], featured: true,
    packages: [
      { name: "أساسي", price: 150, days: 5, features: ["موقع بسيط 3 صفحات", "تصميم متجاوب", "كود نظيف"] },
      { name: "متقدم", price: 250, days: 7, features: ["موقع 7 صفحات", "تصميم متجاوب", "لوحة إدارة بسيطة", "دعم أسبوعين"] },
      { name: "احترافي", price: 450, days: 14, features: ["موقع كامل بلا حدود", "تصميم مخصص", "لوحة إدارة متقدمة", "دعم شهر كامل", "SEO"] },
    ]
  },
  {
    id: 2, sellerId: 2,
    title: "تصميم هوية بصرية متكاملة للمشروع أو الشركة",
    description: "أصمم لك شعار احترافي وهوية بصرية كاملة تعكس روح مشروعك وتميزه عن المنافسين.",
    fullDescription: "الهوية البصرية هي الوجه الأول لمشروعك. سأقدم لك تصميماً إبداعياً يشمل:\n🎨 شعار بصيغ متعددة (PNG, SVG, PDF)\n🎨 دليل الألوان والخطوط\n🎨 تطبيقات الهوية (بطاقة عمل، ورق رسمي)\n🎨 ملفات قابلة للتعديل",
    price: 180, deliveryDays: 5, category: "تصميم جرافيك", tags: ["شعار", "هوية بصرية", "Branding"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80", "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80"],
    rating: 4.7, reviews: 34, orders: 47, seller: USERS[1], featured: false,
    packages: [
      { name: "أساسي", price: 80, days: 3, features: ["شعار واحد", "3 تعديلات", "صيغة PNG"] },
      { name: "متقدم", price: 180, days: 5, features: ["شعار + دليل الألوان", "7 تعديلات", "جميع الصيغ"] },
      { name: "احترافي", price: 350, days: 10, features: ["هوية بصرية كاملة", "تعديلات غير محدودة", "بطاقة عمل", "ملفات مصدرية"] },
    ]
  },
  {
    id: 3, sellerId: 3,
    title: "تحليل بيانات Python + إنشاء لوحات معلومات تفاعلية",
    description: "خبير في تحليل البيانات وإنشاء تقارير ولوحات معلومات تفاعلية باستخدام Python وPowerBI.",
    fullDescription: "أساعدك في تحليل بياناتك وتحويلها إلى قرارات ذكية:\n📊 تنظيف وتحضير البيانات\n📊 تحليل إحصائي متقدم\n📊 لوحات معلومات تفاعلية\n📊 تقارير PDF احترافية\n📊 نماذج توقع بالذكاء الاصطناعي",
    price: 300, deliveryDays: 3, category: "بيانات وذكاء اصطناعي", tags: ["Python", "Data Analysis", "AI"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"],
    rating: 5.0, reviews: 213, orders: 298, seller: USERS[2], featured: true,
    packages: [
      { name: "أساسي", price: 100, days: 2, features: ["تحليل بيانات بسيط", "تقرير PDF"] },
      { name: "متقدم", price: 300, days: 3, features: ["تحليل شامل", "لوحة تفاعلية", "تقرير مفصل"] },
      { name: "احترافي", price: 600, days: 7, features: ["تحليل كامل + AI", "لوحة متعددة", "نموذج توقع", "دعم 3 أشهر"] },
    ]
  },
  {
    id: 4, sellerId: 4,
    title: "إدارة حسابات التواصل الاجتماعي وإنشاء محتوى جذاب",
    description: "أدير حساباتك على انستجرام وتويتر وتيك توك بشكل احترافي مع إنشاء محتوى مبدع ومتناسق.",
    fullDescription: "أقدم خدمة إدارة سوشيال ميديا متكاملة:\n📱 إنشاء 30 منشور شهرياً\n📱 تصميم البوستات والريلز\n📱 جدولة المحتوى\n📱 إدارة التعليقات والرسائل\n📱 تقرير شهري للأداء",
    price: 400, deliveryDays: 30, category: "تسويق رقمي", tags: ["سوشيال ميديا", "محتوى", "تسويق"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80"],
    rating: 4.8, reviews: 62, orders: 89, seller: USERS[3], featured: false,
    packages: [
      { name: "أساسي", price: 150, days: 30, features: ["15 منشور", "انستجرام فقط"] },
      { name: "متقدم", price: 400, days: 30, features: ["30 منشور", "منصتين", "تقرير شهري"] },
      { name: "احترافي", price: 700, days: 30, features: ["60 منشور", "3 منصات", "إعلانات مدفوعة", "تقرير أسبوعي"] },
    ]
  },
  {
    id: 5, sellerId: 1,
    title: "تطبيق موبايل Flutter لنظامي iOS وAndroid",
    description: "أطور لك تطبيق موبايل متقن باستخدام Flutter بكود واحد يعمل على آبل وأندرويد.",
    fullDescription: "أصمم وأطور تطبيق موبايل احترافي:\n📱 كوسد Flutter نظيف وقابل للتوسع\n📱 تصميم UI/UX عصري\n📱 ربط مع Firebase أو API\n📱 نشر على متجر التطبيقات",
    price: 500, deliveryDays: 14, category: "تطوير التطبيقات", tags: ["Flutter", "iOS", "Android"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"],
    rating: 4.9, reviews: 45, orders: 67, seller: USERS[0], featured: true,
    packages: [
      { name: "أساسي", price: 250, days: 10, features: ["تطبيق بسيط 5 شاشات"] },
      { name: "متقدم", price: 500, days: 14, features: ["تطبيق متكامل", "Firebase", "لوحة تحكم"] },
      { name: "احترافي", price: 900, days: 21, features: ["تطبيق كامل", "API مخصص", "نشر المتجر", "دعم 3 أشهر"] },
    ]
  },
  {
    id: 6, sellerId: 2,
    title: "تصميم واجهة مستخدم UI/UX باستخدام Figma",
    description: "أصمم واجهات جميلة وسهلة الاستخدام لتطبيقك أو موقعك باستخدام Figma بأعلى المعايير.",
    fullDescription: "تصميم UI/UX احترافي يشمل:\n🎨 بحث UX ورحلة المستخدم\n🎨 Wireframes بالتفصيل\n🎨 Prototypes تفاعلية\n🎨 Design System متكامل\n🎨 Handoff للمطورين",
    price: 200, deliveryDays: 6, category: "تصميم UI/UX", tags: ["Figma", "UI", "UX", "تصميم"],
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80"],
    rating: 4.7, reviews: 28, orders: 39, seller: USERS[1], featured: false,
    packages: [
      { name: "أساسي", price: 80, days: 3, features: ["Wireframes فقط", "5 شاشات"] },
      { name: "متقدم", price: 200, days: 6, features: ["Wireframes + UI", "10 شاشات", "Prototype"] },
      { name: "احترافي", price: 400, days: 10, features: ["Design System كامل", "30 شاشة", "Handoff"] },
    ]
  },
  {
    id: 7, sellerId: 3,
    title: "بناء نموذج ذكاء اصطناعي للتصنيف والتنبؤ",
    description: "أبني نماذج تعلم آلي وذكاء اصطناعي مخصصة لمشكلتك مع شرح كامل للكود.",
    fullDescription: "أقدم خدمة تطوير نماذج AI:\n🤖 تحليل المشكلة واختيار النموذج\n🤖 تحضير وتنظيف البيانات\n🤖 تدريب وتقييم النموذج\n🤖 نشر API أو ملف Python\n🤖 شرح مفصل وتوثيق",
    price: 350, deliveryDays: 5, category: "بيانات وذكاء اصطناعي", tags: ["AI", "Machine Learning", "Python"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80"],
    rating: 5.0, reviews: 156, orders: 201, seller: USERS[2], featured: true,
    packages: [
      { name: "أساسي", price: 150, days: 3, features: ["نموذج بسيط", "كود موثق"] },
      { name: "متقدم", price: 350, days: 5, features: ["نموذج دقيق", "مقارنة خوارزميات", "API"] },
      { name: "احترافي", price: 700, days: 10, features: ["نموذج متقدم", "واجهة تفاعلية", "نشر على السحابة"] },
    ]
  },
  {
    id: 8, sellerId: 4,
    title: "كتابة محتوى سيو (SEO) لموقعك وتحسين ترتيبك",
    description: "أكتب محتوى احترافي محسن لمحركات البحث يضاعف زيارات موقعك ويحسن ترتيبه على Google.",
    fullDescription: "خدمة كتابة محتوى SEO تشمل:\n✍️ بحث الكلمات المفتاحية\n✍️ مقالات محسنة 100% لـ SEO\n✍️ عناوين جذابة\n✍️ صياغة احترافية بالعربية\n✍️ تقرير Yoast أخضر",
    price: 120, deliveryDays: 2, category: "تسويق رقمي", tags: ["SEO", "محتوى", "كتابة"],
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80"],
    rating: 4.8, reviews: 41, orders: 58, seller: USERS[3], featured: false,
    packages: [
      { name: "أساسي", price: 50, days: 2, features: ["مقال واحد 500 كلمة"] },
      { name: "متقدم", price: 120, days: 2, features: ["مقال 1000 كلمة", "بحث كلمات", "صور"] },
      { name: "احترافي", price: 300, days: 5, features: ["5 مقالات", "خطة محتوى", "تقرير SEO"] },
    ]
  },
];

const ORDERS = [
  { id: "ORD-001", gigId: 1, gig: GIGS[0], clientId: 5, client: USERS[4], sellerId: 1, seller: USERS[0], status: "in_progress", price: 250, package: "متقدم", startDate: "2026-04-28", deliveryDate: "2026-05-05", notes: "أريد ألوان فيروزية وتصميم حديث جداً" },
  { id: "ORD-002", gigId: 2, gig: GIGS[1], clientId: 5, client: USERS[4], sellerId: 2, seller: USERS[1], status: "completed", price: 180, package: "متقدم", startDate: "2026-04-15", deliveryDate: "2026-04-20", notes: "شعار لشركة تقنية ناشئة" },
  { id: "ORD-003", gigId: 3, gig: GIGS[2], clientId: 5, client: USERS[4], sellerId: 3, seller: USERS[2], status: "pending", price: 300, package: "متقدم", startDate: "2026-05-09", deliveryDate: "2026-05-12", notes: "تحليل بيانات مبيعات لآخر 6 أشهر" },
  { id: "ORD-004", gigId: 6, gig: GIGS[5], clientId: 5, client: USERS[4], sellerId: 2, seller: USERS[1], status: "completed", price: 200, package: "متقدم", startDate: "2026-03-10", deliveryDate: "2026-03-16", notes: "تطبيق توصيل طلبات" },
  { id: "ORD-005", gigId: 5, gig: GIGS[4], clientId: 5, client: USERS[4], sellerId: 1, seller: USERS[0], status: "pending", price: 500, package: "متقدم", startDate: "2026-05-08", deliveryDate: "2026-05-22", notes: "تطبيق تتبع اللياقة البدنية" },
];

const REVIEWS = [
  { id: 1, gigId: 1, clientName: "فهد الجاسم", clientAvatar: "https://randomuser.me/api/portraits/men/10.jpg", rating: 5, comment: "عمل رائع جداً! محمد متعاون ومحترف، سلّم في الوقت المحدد وأكثر مما طلبت. موصى به بشدة.", date: "2026-04-30" },
  { id: 2, gigId: 1, clientName: "نوف القحطاني", clientAvatar: "https://randomuser.me/api/portraits/women/11.jpg", rating: 5, comment: "من أفضل المطورين على المنصة. الكود نظيف والتصميم جميل. تجربة رائعة سأعمل معه مرة ثانية بالتأكيد.", date: "2026-04-22" },
  { id: 3, gigId: 1, clientName: "تركي العتيبي", clientAvatar: "https://randomuser.me/api/portraits/men/12.jpg", rating: 4, comment: "عمل ممتاز وجودة عالية. تأخر قليلاً لكن النتيجة رائعة. شكراً محمد.", date: "2026-04-10" },
  { id: 4, gigId: 2, clientName: "لمى السلمي", clientAvatar: "https://randomuser.me/api/portraits/women/13.jpg", rating: 5, comment: "تصميم إبداعي ومميز جداً! سارة فهمت ما أريد بالضبط وقدمت أكثر من توقعاتي. شكراً جزيلاً.", date: "2026-04-18" },
  { id: 5, gigId: 3, clientName: "خالد الدوسري", clientAvatar: "https://randomuser.me/api/portraits/men/14.jpg", rating: 5, comment: "يوسف خبير فعلي في البيانات. شرح لي كل شيء وساعدني في اتخاذ قرارات مهمة بناءً على التحليل.", date: "2026-05-01" },
];

const MESSAGES = [
  {
    chatId: 1, participants: [USERS[0], USERS[4]],
    messages: [
      { id: 1, senderId: 5, text: "مرحبا محمد، شفت شغلك ومعجب جداً. هل يمكنك تطوير موقع للمطعم؟", time: "10:30", date: "اليوم" },
      { id: 2, senderId: 1, text: "أهلاً وسهلاً! بالتأكيد، يسعدني مساعدتك. ما هي متطلباتك بالتفصيل؟", time: "10:35", date: "اليوم" },
      { id: 3, senderId: 5, text: "أريد موقع يعرض القائمة والحجوزات. كم التكلفة والمدة؟", time: "10:38", date: "اليوم" },
      { id: 4, senderId: 1, text: "للمطعم عادةً باقة المتقدم بـ 250 ريال وتستغرق 7 أيام. هل تريد دفع أون لاين أيضاً؟", time: "10:42", date: "اليوم" },
      { id: 5, senderId: 5, text: "نعم أريد الدفع أون لاين. هل تستطيع ربطه بـ Stripe؟", time: "10:45", date: "اليوم" },
      { id: 6, senderId: 1, text: "بالتأكيد! ربط Stripe أو PayPal ضمن الباقة الاحترافية بـ 450 ريال. سأرسل لك عينة عمل الآن.", time: "10:50", date: "اليوم" },
    ]
  },
  {
    chatId: 2, participants: [USERS[1], USERS[4]],
    messages: [
      { id: 1, senderId: 4, text: "هلا سارة، شفت شغلك رائع. أحتاج هوية بصرية لمشروع قهوة.", time: "09:00", date: "أمس" },
      { id: 2, senderId: 2, text: "مرحبا! يسعدني مساعدتك. ما اسم المشروع وما الجو العام اللي تريده؟", time: "09:10", date: "أمس" },
      { id: 3, senderId: 4, text: "اسمه \"فنجان\" ونريد جو دافئ وعصري.", time: "09:15", date: "أمس" },
      { id: 4, senderId: 2, text: "جميل جداً! سأبدأ بمقترحات أولية وأرسلها لك خلال يومين. هل لديك ألوان مفضلة؟", time: "09:20", date: "أمس" },
    ]
  },
  {
    chatId: 3, participants: [USERS[2], USERS[4]],
    messages: [
      { id: 1, senderId: 5, text: "يوسف مرحبا، رأيت تقييماتك ممتازة. أحتاج تحليل بيانات لمشروع تخرجي.", time: "14:00", date: "أمس" },
      { id: 2, senderId: 3, text: "أهلاً! سعيد بمساعدتك. ما نوع البيانات وماذا تريد تحليله؟", time: "14:30", date: "أمس" },
    ]
  }
];

const CATEGORIES = [
  { id: 1, name: "الكل", icon: "🌟", count: 8 },
  { id: 2, name: "تطوير الويب", icon: "💻", count: 2 },
  { id: 3, name: "تصميم جرافيك", icon: "🎨", count: 2 },
  { id: 4, name: "تصميم UI/UX", icon: "📱", count: 1 },
  { id: 5, name: "تطوير التطبيقات", icon: "📲", count: 1 },
  { id: 6, name: "بيانات وذكاء اصطناعي", icon: "🤖", count: 2 },
  { id: 7, name: "تسويق رقمي", icon: "📣", count: 2 },
  { id: 8, name: "كتابة وترجمة", icon: "✍️", count: 0 },
];

const NOTIFICATIONS = [
  { id: 1, type: "order", text: "طلب جديد على خدمة \"تطوير موقع React\"", time: "منذ 5 دقائق", read: false, icon: "🛍️" },
  { id: 2, type: "message", text: "رسالة جديدة من فهد الجاسم", time: "منذ 20 دقيقة", read: false, icon: "💬" },
  { id: 3, type: "review", text: "تقييم جديد 5 نجوم من نوف القحطاني", time: "منذ ساعة", read: true, icon: "⭐" },
  { id: 4, type: "payment", text: "تم إيداع 250 ريال في حسابك", time: "منذ 3 ساعات", read: true, icon: "💰" },
  { id: 5, type: "order", text: "اكتمل طلب ORD-002 بنجاح", time: "أمس", read: true, icon: "✅" },
];
