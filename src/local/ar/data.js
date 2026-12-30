// src/local/ar/data.js
import {
    HomeHero, campaignHero, campainabout,
    image1, image2, image3,
    camcard1, camcard2, camcard3, camcard4, camcard5, camcard6,
    testimage1, testimage2, testimage3, testimage4,
    card1, card2, card3, card4, card6,
    security, transparency, trust,
    scandi_image, fairness, unified_records, collaborations,
    slidercompliance, slidertransparency, sliderapproval,
    ctaImage,
} from "../../context/imageImport";

export const homeHeroSliderData = {
    badge: "منصة معتمدة من RACA",
    image: HomeHero,
    trustItems: ["متكاملة مع سندي", "شفافية البلوكشين", "تتبع فوري"],
    slides: [
        {
            id: 1,
            titleLine1: "اصنع فرقاً",
            titleLine2: "في قطر",
            subtitle: "انضم إلى آلاف المتبرعين الذين يساعدون المجتمعات في جميع أنحاء قطر من خلال جمعيات خيرية موثقة ومعتمدة من RACA.",
            primaryButton: { text: "عرض الحملات", path: "/campaigns" },
            secondaryButton: { text: "استشارة", path: "/contact" },
        },
        {
            id: 2,
            titleLine1: "الثقة في كل",
            titleLine2: "مساهمة",
            subtitle: "كل تبرع يتم تتبعه والتحقق منه. شفافية كاملة في التقارير الفورية وإشراف RACA.",
            primaryButton: { text: "ادعم قضية", path: "/donor" },
            secondaryButton: { text: "استشارة", path: "/contact" },
        },
        {
            id: 3,
            titleLine1: "عطاء خيري",
            titleLine2: "شفاف",
            subtitle: "أول منصة تبرع شفافة في قطر مع تتبع عبر البلوكتشين من المتبرع إلى المستفيد.",
            primaryButton: { text: "تبرع الآن", path: "/donor" },
            secondaryButton: { text: "استشارة", path: "/contact" },
        },
    ],
};

export const trustedCommunityData = {
    heading: "موثوق من قبل المجتمع الخيري في قطر",
    subtitle: "متكامل بالكامل مع سندي لتقديم عطاء خيري شفاف ومنظم",
    partnerships: {
        title: "الشراكات الرسمية",
        items: [
            { id: 1, short: "راكا", label: "الهيئة التنظيمية", bg: "bg-[#8A1538]" },
            { id: 2, short: "ساندي", label: "المنصة الوطنية", bg: "bg-[#4A2E2B]" },
        ],
    },
    impact: {
        title: "أثرنا",
        stats: [
            { id: 1, value: "42+", label: "جمعية خيرية موثقة" },
            { id: 2, value: "12.4M+", label: "تبرعات تم جمعها" },
            { id: 3, value: "5,241+", label: "أسرة تمت مساعدتها" },
            { id: 4, value: "100%", label: "الامتثال" },
        ],
    },
    security: {
        title: "الأمان والثقة",
        items: [
            { id: 1, icon: "shield-check", label: "آمن" },
            { id: 2, icon: "shield-verified", label: "موثق" },
            { id: 3, icon: "bolt", label: "شفاف" },
            { id: 4, icon: "check", label: "ملتزم" },
        ],
    },
    footer: {
        complianceText: "متوافق 100% مع لوائح العمل الخيري القطرية",
        badges: [
            { id: 1, type: "ssl", label: "تشفير آمن" },
            { id: 2, type: "blockchain", label: "موثق بالبلوكشين" },
        ],
    },
};

export const donationImpactData = {
    badge: "عملية شفافة",
    heading: "كيف يُحدث تبرعك أثراً",
    subtitle: "تضمن منصتنا الشفافية الكاملة من التبرع إلى التوزيع، مع تكامل كامل مع نظام سندي القطري",
    steps: [
        { id: 1, number: 1, icon: "search", title: "اختر حملة موثقة", description: "تصفح الحملات المعتمدة من راكا من جمعيات خيرية موثوقة في قطر", bg: "bg-[#7B1E3C]" },
        { id: 2, number: 2, icon: "card", title: "تبرع بأمان", description: "تبرع بسهولة عبر البطاقة أو التحويل البنكي أو المحفظة الرقمية مع التشفير", bg: "bg-[#4A2E2B]" },
        { id: 3, number: 3, icon: "shield-check", title: "تتبع أثرك", description: "احصل على تحديثات فورية حول كيفية استخدام تبرعك", bg: "bg-[#7B1E3C]" },
    ],
    transparency: {
        title: "شفافية كاملة مع تكامل سندي",
        description: "تستخدم منصتنا تقنية البلوكشين لإنشاء سجل غير قابل للتغيير لكل معاملة، مما يضمن الشفافية الكاملة من المتبرع إلى المستفيد مع التكامل مع منصة سندي الوطنية القطرية.",
        bullets: [
            "متكامل مع سندي لمنع تكرار توزيع المساعدات",
            "حملات معتمدة ومراقبة من راكا بإشراف كامل",
            "تقارير أثر منتظمة مع صور وفيديوهات وقصص المستفيدين",
            "سجلات معاملات موثقة بالبلوكشين لتدقيق كامل",
        ],
        highlightCard: { value: "100%", title: "تتبع شفاف للتبرعات", subtitle: "من المتبرع إلى المستفيد" },
    },
    cta: {
        buttonText: "ابدأ التبرع الآن",
        buttonPath: "/donor",
        disclaimer: "تتم معالجة جميع التبرعات بشكل آمن وقابلة للخصم الضريبي في قطر",
    },
};

export const verifiedCampaignsData = {
    badge: "حملات موثقة",
    heading: "اصنع فرقاً اليوم",
    subtitle: "ادعم الحملات المعتمدة من راكا من جمعيات خيرية موثوقة في قطر. جميع الحملات متكاملة مع سندي لأثر شفاف.",
    footnote: "متكامل مع سندي لمنع الازدواجية",
    cards: [
        { id: 1, image: card1, category: "صحة", categoryBg: "bg-[#FCE4E9]", categoryText: "text-[#A52655]", org: "الهلال الأحمر القطري", title: "دعم طبي للأسر", description: "توفير الرعاية الطبية والأدوية الأساسية للأسر ذات الدخل المحدود في جميع أنحاء قطر", raised: 450000, goal: 750000, donatePath: "/donor" },
        { id: 2, image: card2, category: "تعليم", categoryBg: "bg-[#E5EEFB]", categoryText: "text-[#3A6EA5]", org: "التعليم فوق الجميع", title: "التعلم الرقمي للطلاب", description: "توفير الأجهزة اللوحية والإنترنت للطلاب المحتاجين لمواصلة تعليمهم", raised: 285000, goal: 500000, donatePath: "/donor" },
        { id: 3, image: card3, category: "إغاثة", categoryBg: "bg-[#FBF0D9]", categoryText: "text-[#8A6D1F]", org: "قطر الخيرية", title: "توزيع حزم المساعدات الشتوية", description: "توفير الملابس الدافئة والبطانيات ومعدات التدفئة للأسر خلال أشهر الشتاء", raised: 620000, goal: 800000, donatePath: "/donor" },
    ],
    cta: {
        buttonText: "عرض جميع الحملات",
        buttonPath: "/campaigns",
        disclaimer: "جميع الحملات معتمدة من راكا ومتكاملة مع سندي",
    },
};

export const platformSandiData = {
    stakeholders: {
        headingPrefix: "منصة ",
        headingHighlight: "للجميع",
        subtitle: "مصممة لخدمة جميع أصحاب المصلحة في النظام الخيري القطري بشفافية وكفاءة",
        cards: [
            {
                id: 1, icon: "donors", title: "المتبرعون", description: "أفراد وشركات متحدون لإحداث فرق.",
                bullets: ["تبرع بثقة من خلال التتبع الشفاف", "خيارات دفع مرنة: تحويل بنكي، رمز QR", "احصل على تأكيدات فورية وتحديثات أثرية في الوقت الحقيقي", "اختر من حملات الصحة والتعليم والإغاثة"],
                buttonText: "ابدأ التبرع", buttonPath: "/donor",
            },
            {
                id: 2, icon: "charities", title: "الجمعيات الخيرية", description: "منظمات تدير الحملات والتبرعات",
                bullets: ["أنشئ وأدر حملات التبرع بكفاءة", "ارفع المستندات القانونية والتراخيص للتحقق", "تتبع التبرعات والتوزيع للمستفيدين", "أنشئ تقارير آلية لامتثال RACA"],
                buttonText: "سجّل جمعيتك", buttonPath: "/contact",
            },
            {
                id: 3, icon: "authority", title: "الهيئة (RACA)", description: "هيئة تنظيمية بأدوات إشراف وامتثال",
                bullets: ["الموافقة على حملات الجمعيات أو رفضها", "عرض جميع التبرعات والحملات في الوقت الحقيقي", "استلام تقارير الامتثال والمالية الآلية", "تتبع الأداء من خلال لوحات مؤشرات الأداء"],
                buttonText: "تعرّف على الإشراف", buttonPath: "/about",
            },
        ],
    },
    sandi: {
        badge: "حل متكامل",
        heading: "تكامل سلس مع سندي",
        description: "تتكامل منصتنا مباشرة مع منصة سندي الوطنية القطرية لضمان توزيع منسق للمساعدات ومنع ازدواج المساعدة.",
        bullets: ["مزامنة بيانات المستفيدين لمنع ازدواج المساعدة", "قاعدة بيانات موحدة تجمع سندي ومنصتنا", "رؤية كاملة لجميع توزيعات المساعدات في قطر"],
        highlight: { value: "100%", title: "كفاءة التنسيق", subtitle: "لا ازدواج للمساعدة" },
    },
};

export const transformingData = {
    badge: "منصة قطر الرائدة للعمل الخيري",
    heading: "تحويل العطاء الخيري في قطر",
    subtitle: "منصة رقمية شاملة متكاملة مع سندي لجلب الشفافية والكفاءة والثقة للتبرعات الخيرية في جميع أنحاء قطر.",
    stats: [
        { id: 1, value: "2.5M+", label: "تبرعات تمت معالجتها", sublabel: "+15% هذا الشهر" },
        { id: 2, value: "150+", label: "جمعية مسجلة", sublabel: "في جميع أنحاء قطر" },
        { id: 3, value: "98%", label: "رضا المتبرعين", sublabel: "بناءً على +10 آلاف تقييم" },
        { id: 4, value: "100%", label: "الامتثال التنظيمي", sublabel: "صفر مخالفات" },
    ],
};

export const platformFeaturesData = {
    heading: "ميزات المنصة",
    subtitle: "قدرات متقدمة مصممة لجميع أصحاب المصلحة في النظام الخيري",
    categories: [
        { key: "all", label: "جميع الميزات" },
        { key: "transparency", label: "الشفافية" },
        { key: "security", label: "الأمان والامتثال" },
        { key: "sandi", label: "التكامل مع سندي" },
        { key: "management", label: "الإدارة" },
        { key: "accessibility", label: "إمكانية الوصول" },
    ],
    features: [
        { id: 1, icon: "chart-bars", title: "التتبع الفوري", description: "تابع تبرعك من البداية إلى النهاية بشفافية كاملة.", categoryKey: "transparency", categoryLabel: "الشفافية" },
        { id: 2, icon: "arrows", title: "التكامل مع سندي", description: "تنسيق سلس مع منصة المساعدات الوطنية القطرية لمنع الازدواجية.", categoryKey: "sandi", categoryLabel: "التكامل مع سندي" },
        { id: 3, icon: "shield-check", title: "أمان البلوكشين", description: "سجلات غير قابلة للتلاعب لجميع المعاملات تضمن شفافية كاملة.", categoryKey: "security", categoryLabel: "الأمان والامتثال" },
        { id: 4, icon: "phone", title: "وصول متعدد المنصات", description: "تطبيقات ويب وجوال متاحة باللغتين العربية والإنجليزية.", categoryKey: "accessibility", categoryLabel: "إمكانية الوصول" },
        { id: 5, icon: "shield-check", title: "مكافحة غسل الأموال وكشف الاحتيال", description: "خوارزميات متقدمة لكشف ومنع الأنشطة المشبوهة.", categoryKey: "security", categoryLabel: "الأمان والامتثال" },
        { id: 6, icon: "file-chart", title: "تقارير آلية", description: "أنشئ تقارير الامتثال والمالية بنقرة واحدة.", categoryKey: "management", categoryLabel: "الإدارة" },
        { id: 7, icon: "dashboard", title: "لوحات مؤشرات الأداء", description: "راقب مقاييس أداء الجمعيات والحملات.", categoryKey: "management", categoryLabel: "الإدارة" },
        { id: 8, icon: "credit-card", title: "خيارات دفع متعددة", description: "بطاقات ائتمان، تحويلات بنكية، رموز QR، ومحافظ رقمية.", categoryKey: "accessibility", categoryLabel: "إمكانية الوصول" },
    ],
};

export const usersSayData = {
    heading: "ماذا يقول مستخدمونا",
    subtitle: "استمع إلى أصحاب المصلحة في النظام الخيري",
    testimonials: [
        { id: 1, image: testimage2, name: "أحمد آل ثاني", role: "متبرع منتظم", quote: "كمتبرع، أصبحت أرى بالضبط أين يذهب تبرعي، مما يجعلني أكثر ثقة في العطاء." },
        { id: 2, image: testimage1, name: "فاطمة العطية", role: "إدارية جمعية خيرية", quote: "أزال التكامل مع سندي ازدواجية توزيع المساعدات، مما جعل عملياتنا أكثر كفاءة." },
        { id: 3, image: testimage4, name: "خالد السليطي", role: "مسؤول RACA", quote: "تمنحنا أدوات الامتثال إشرافاً كاملاً مع تقليل عبء العمل الإداري بشكل كبير." },
    ],
    cta: {
        heading: "انضم إلى منصة قطر الخيرية الموثوقة",
        primaryButton: { text: "سجّل جمعيتك", path: "/contact" },
        secondaryButton: { text: "قم بتبرع", path: "/donor" },
    },
};

export const faqData = {
    heading: "الأسئلة الشائعة",
    subtitle: "اعثر على إجابات للأسئلة الشائعة حول منصة إدارة الجمعيات الخيرية الرائدة في قطر",
    categories: [
        {
            id: "general", label: "أسئلة عامة", icon: "📋",
            questions: [
                { id: 1, question: "ما هي منصة قطر الخيرية؟", answer: "منصة قطر الخيرية هي نظام رقمي شامل لإدارة ومراقبة وتنظيم التبرعات والحملات الخيرية في قطر. تتكامل مع منصة سندي لضمان الشفافية والامتثال والتوزيع الفعال للمساعدات." },
                { id: 2, question: "كيف تضمن المنصة الشفافية؟", answer: "نستخدم تقنية البلوكشين لإنشاء سجلات غير قابلة للتلاعب لجميع المعاملات. يمكن للمتبرعين تتبع مساهماتهم في الوقت الحقيقي من التبرع إلى التوزيع، مع إثبات الإنفاق المقدم من الجمعيات الخيرية." },
                { id: 3, question: "هل معلوماتي الشخصية آمنة؟", answer: "نعم، نستخدم تدابير أمنية بمستوى البنوك بما في ذلك التشفير والخوادم الآمنة والامتثال للوائح حماية البيانات القطرية. لا تتم مشاركة معلوماتك أبداً دون موافقتك." },
                { id: 4, question: "ما اللغات المدعومة؟", answer: "المنصة متاحة بالكامل باللغتين العربية والإنجليزية، مع خطط لإضافة المزيد من اللغات مستقبلاً بناءً على احتياجات المستخدمين." },
            ],
        },
        {
            id: "donors", label: "للمتبرعين", icon: "🤲",
            questions: [
                { id: 1, question: "كيف يمكنني التبرع؟", answer: "يمكنك التبرع بأمان عبر منصتنا باستخدام بطاقة الائتمان أو التحويل البنكي أو رمز QR أو المحفظة الرقمية. اختر حملة موثقة، حدد المبلغ، وأكمل الدفع." },
                { id: 2, question: "هل سأحصل على إيصال لتبرعي؟", answer: "نعم، يتم إنشاء إيصال رقمي رسمي فور تبرعك وإرساله إلى بريدك الإلكتروني المسجل. يمكنك أيضاً تنزيله من لوحة المتبرع في أي وقت." },
                { id: 3, question: "كيف يمكنني تتبع أثر تبرعي؟", answer: "تُظهر لوحة المتبرع تحديثات فورية من الجمعية الخيرية، بما في ذلك تقارير التوزيع والصور وقصص أثر المستفيدين المرتبطة بمساهمتك." },
                { id: 4, question: "هل يمكنني إعداد تبرعات متكررة؟", answer: "نعم، يمكنك جدولة تبرعات أسبوعية أو شهرية أو متكررة مخصصة من إعدادات حسابك وإيقافها أو تعديلها في أي وقت." },
                { id: 5, question: "هل هناك أي رسوم على التبرع؟", answer: "لا توجد رسوم منصة تُفرض على المتبرعين. قد تُطبق رسوم معالج الدفع القياسية حسب طريقة الدفع." },
            ],
        },
        {
            id: "charities", label: "للجمعيات الخيرية", icon: "🏛️",
            questions: [
                { id: 1, question: "كيف يمكن لمنظمتي التسجيل في المنصة؟", answer: "قدّم المستندات الرسمية للتسجيل والتراخيص وموافقة RACA عبر نموذج تسجيل الجمعيات الخيرية. يراجع فريق الامتثال الطلبات خلال بضعة أيام عمل." },
                { id: 2, question: "ما متطلبات التقارير؟", answer: "يجب على الجمعيات الخيرية تقديم تحديثات تقدم منتظمة وتفاصيل الإنفاق وأدلة التوزيع لكل حملة نشطة للحفاظ على امتثال RACA والتحقق من المنصة." },
                { id: 3, question: "كيف يعمل التكامل مع سندي؟", answer: "تقوم منصتنا بمزامنة سجلات المستفيدين وتوزيع المساعدات مباشرة مع نظام سندي الوطني القطري لمنع ازدواج المساعدة وضمان دعم خيري منسق." },
                { id: 4, question: "ما الدعم المتاح لمسؤولي الجمعيات الخيرية؟", answer: "يحصل مسؤولو الجمعيات الخيرية على أدلة الإعداد ومديري حسابات مخصصين وأدوات تقارير امتثال آلية ودعم فني على مدار الساعة." },
            ],
        },
        {
            id: "technical", label: "الدعم الفني", icon: "🔧",
            questions: [
                { id: 1, question: "ما المتصفحات المدعومة؟", answer: "تدعم المنصة جميع المتصفحات الحديثة بما في ذلك Chrome وFirefox وSafari وMicrosoft Edge على أجهزة الكمبيوتر والجوال." },
                { id: 2, question: "هل يوجد تطبيق جوال؟", answer: "نعم، تتوفر تطبيقات جوال أصلية لنظامي iOS وAndroid، تقدم إمكانيات كاملة للتبرع والتتبع والتقارير أثناء التنقل." },
                { id: 3, question: "ماذا أفعل إذا واجهت مشاكل فنية؟", answer: "اتصل بفريق الدعم الفني عبر صفحة الاتصال أو مركز الدعم. نهدف إلى الرد على جميع المشاكل الحرجة خلال 24 ساعة." },
                { id: 4, question: "كم مرة يتم تحديث المنصة؟", answer: "نصدر تحديثات الأمان والميزات وفق جدول منتظم، مع مراقبة مستمرة للخوادم لضمان أقصى وقت تشغيل وموثوقية." },
            ],
        },
    ],
    cta: {
        heading: "لا تزال لديك أسئلة؟",
        subtitle: "فريق الدعم لدينا جاهز لمساعدتك في أي أسئلة إضافية حول المنصة.",
        buttonText: "اتصل بالدعم",
        buttonPath: "/contact",
    },
};

export const sliderData = [
    { id: 1, image: image1, title: "معاً من أجل الإنسانية", subtitle: "قف معنا لمكافحة الجوع والفقر ونشر الرحمة في جميع أنحاء العالم." },
    { id: 2, image: image2, title: "اللطف يصنع التغيير", subtitle: "كل مساهمة تدعم التعليم والرعاية الصحية، وتساعد المجتمعات على بناء مستقبل أكثر إشراقاً." },
    { id: 3, image: image3, title: "امنح الأمل، أنقذ الأرواح", subtitle: "تبرعك الصغير يمكن أن يجلب الطعام والمأوى والرعاية لمن هم في أمس الحاجة." },
];

export const campaignHeroData = {
    icon: "handshake",
    title: "ابدأ حملتك الخيرية",
    subtitle: "شارك قصتك، وزد الوعي، وألهم الناس لإحداث فرق من خلال الدعم الجماعي.",
    backgroundImage: campaignHero,
};

export const campaignPageData = {
    HowItWorksHeading: "كيف يعمل",
    WhatPeopleSays: "ماذا يقول الناس",
}

export const campaignHowItWorksData = [
    { id: 1, icon: "🤝", title: "اختر حملة", description: "تصفح مختلف القضايا واختر الحملة التي تود دعمها. كل حملة شفافة بأهداف واضحة." },
    { id: 2, icon: "💲", title: "قم بالتبرع", description: "ساهم بأمان عبر منصتنا. حتى أصغر مبلغ يمكن أن يحدث أثراً غير حياتياً لشخص محتاج." },
    { id: 3, icon: "😊", title: "شاهد الأثر", description: "تتبع تقدم الحملات التي دعمتها وشاهد التغيير الحقيقي الذي أحدثته مساهمتك." },
];

export const aboutCauseData = {
    title: "عن قضيتنا",
    image: campainabout,
    paragraphs: [
        "نحن ملتزمون بإحداث فرق من خلال دعم الفئات الضعيفة عبر التعليم والرعاية الصحية والإغاثة الطارئة. كل حملة مصممة لإحداث تغيير حقيقي لمن هم في أمس الحاجة إليه.",
        "بدعمكم، أثرنا في آلاف الأرواح، وبنينا مدارس، وقدمنا مساعدات طبية، وقدمنا الإغاثة أثناء الكوارث الطبيعية. معاً، يمكننا مواصلة نشر الأمل واللطف.",
    ],
};

export const camcampaignsData = [
    { id: 1, image: camcard1, category: "صحة", categoryKey: "health", title: "مساعدات طبية للأطفال", description: "تقديم مساعدات طبية للأطفال المحرومين في المناطق الريفية.", goal: 100000, raised: 65000, startDate: "5/1/2023", endDate: "12/31/2023" },
    { id: 2, image: camcard2, category: "تعليم", categoryKey: "education", title: "التعليم للجميع", description: "بناء مدارس وتوفير المواد التعليمية للأطفال المحتاجين.", goal: 100000, raised: 42000, startDate: "6/15/2023", endDate: "11/30/2023" },
    { id: 3, image: camcard3, category: "إغاثة", categoryKey: "relief", title: "صندوق إغاثة الفيضانات", description: "مساعدة المجتمعات المتضررة من الفيضانات الأخيرة بالإمدادات الأساسية وجهود إعادة البناء.", goal: 200000, raised: 176000, startDate: "7/1/2023", endDate: "10/31/2023" },
    { id: 4, image: camcard4, category: "جوع", categoryKey: "hunger", title: "الطعام للأسر", description: "توزيع حزم الطعام على الأسر ذات الدخل المحدود لمكافحة الجوع.", goal: 80000, raised: 55000, startDate: "8/1/2023", endDate: "12/15/2023" },
    { id: 5, image: camcard5, category: "بيئة", categoryKey: "environment", title: "مشروع المياه النظيفة", description: "بناء آبار وتوفير المياه النظيفة للمجتمعات المحتاجة.", goal: 120000, raised: 90000, startDate: "9/10/2023", endDate: "2/28/2024" },
    { id: 6, image: camcard6, category: "الغذاء والتغذية", categoryKey: "food", title: "حملة بلا جوع", description: "توزيع الوجبات وحزم الحصص على الأسر المشردة والمجتمعات المحرومة لمكافحة الجوع وسوء التغذية.", goal: 120000, raised: 47000, startDate: "9/1/2023", endDate: "2/28/2024" },
];

export const testimonialsData = [
    { id: 1, image: testimage1, quote: "كان دعم الحملات هنا تجربة رائعة. أستطيع بالفعل رؤية التغيير الذي يحدثه تبرعي.", name: "سارة جونسون", role: "متبرعة" },
    { id: 2, image: testimage2, quote: "علمني التطوع قيمة الدعم المجتمعي. لقد غيّرت هذه المنصة حياة عدد لا يحصى.", name: "ديفيد مارتينيز", role: "متطوع" },
    { id: 3, image: testimage3, quote: "بفضل المتبرعين، حصلت قريتي على مياه نظيفة. لقد غيّر هذا حياتنا اليومية نحو الأفضل.", name: "عائشة خان", role: "مستفيدة" },
];

export const changeCtaData = {
    title: "كن جزءاً من التغيير اليوم",
    subtitle: "يمكن لمساهمتك أن تجلب الأمل للمجتمعات المحتاجة. ابدأ بدعم حملة الآن وساعدنا في خلق غدٍ أفضل.",
    buttonText: "تبرع الآن",
};

export const aboutHeroData = {
    titleLine1: "انضم إلينا في جعل",
    titleLine2: "التبرعات شفافة",
    subtitle: "كن جزءاً من نظام موثوق تدعمه RACA ومتكامل مع سندي",
    backgroundImage: image2,
    primaryButton: { text: "تبرع الآن" },
    secondaryButton: { text: "حملاتنا" },
    stats: [
        { id: 1, value: "50K+", label: "حياة تأثرت" },
        { id: 2, value: "120+", label: "حملة" },
        { id: 3, value: "100%", label: "شفافية" },
        { id: 4, value: "24/7", label: "ساعات الدعم" },
    ],
};

export const aboutPageData = {
    who: "من",
    weAre: "نحن",
    description: "نحن المنصة الوطنية الموثوقة للتبرع في دولة قطر، ونكرس جهودنا لبناء تجارب عطاء تتسم بالأمان والشفافية وتحقيق الأثر الإيجابي.",
    oversightCompliance: "الرقابة والامتثال",
    oversightLower: "ضمان المساءلة والامتثال والثقة في كل خطوة.",
}


// donor page extra data 
export const donorPageData = {
    sliderBadge: "إحداث فارق",
    donateBtn: "تبرع الآن",
    aboutBtn: "معلومات عنا",
    section1Heading: "الرعاية المؤسسية",
    section1description: "انضموا إلينا لإحداث أثر اجتماعي طويل الأمد. يتيح برنامجنا لرعاية الشركات الحصول على تقارير موثقة، وتعزيز الحضور الإعلامي للعلامة التجارية، وتوفير فرص مؤثرة تتيح للشركات الإسهام في خدمة المجتمع.",
    section1Btn: "أصبح شريكاً مؤسسياً",
    section2Heading: "اختر طريقة دفع",
    section2Btn: "يتبرع",
    section3Heading: "الحملات النشطة",
    cardBtn: "تبرع الآن",
    cardTarget: "هدف",
    cardRaised: "نشأ",
    section3Badge: "عملية شفافة",
    section3Heading: "ماذا يحدث",
    section3SubHeading : "لتبرعك?" ,
    section3Description: "تخضع كل مساهمة لعملية مُدارة بعناية، وذلك لضمان تحقيق أقصى قدر من الأثر والشفافية.",
    section4Badge: "اطلع على أثرنا",
    section4Heading: "شاهد ",
    section4SubHeading : "الفرق" ,
    section4Description: "شاهد هذه المقاطع لترى كيف تُغيّر تبرعاتك حياة الأفراد والمجتمعات.",
    section5Badge: "الثقة والشفافية",
    section5Heading: "لماذا تختارنا؟",
    section5SubHeading : "?" ,
    section5Description: "نحن ملتزمون ببناء الثقة من خلال ضمان الشفافية والامتثال والأمان في كل خطوة من خطوات عملية التبرع.",
    lowerCardHeading: "هل أنت مستعد لإحداث تغيير؟",
    lowerCardDescription: "يمكن لتبرعك أن يغير حياة الآخرين اليوم.",
    lowerCardBtn: "تبرع الآن",
  
}

export const whoWeAreData = [
    { id: 1, icon: "shield", title: "الأمان", description: "كل تبرع مشفر ومراقب ومحمي بموجب قوانين الامتثال القطرية.", image: security },
    { id: 2, icon: "people", title: "الشفافية", description: "تتبع تبرعاتك برؤية كاملة من المتبرع إلى المستفيد.", image: transparency },
    { id: 3, icon: "heart-hands", title: "الثقة", description: "مدعومة من RACA ومتكاملة مع سندي للعدالة والمساءلة.", image: trust },
];

export const missionData = {
    title: "مهمتنا",
    description: "إحداث ثورة في العطاء الخيري في قطر من خلال الجمع بين الابتكار والامتثال والرحمة، وضمان وصول كل مساهمة إلى المحتاجين بأقصى أثر.",
    buttonText: "اعرف المزيد",
};

export const sandiData = {
    headingPrefix: "ما هي ",
    headingHighlight: "سندي؟",
    description: "سندي هي المنصة الوطنية القطرية لإدارة المساعدات الخيرية والاجتماعية. تضمن العدالة والأمان والشفافية في التبرعات من خلال توحيد البيانات عبر المنظمات، ومنع الاحتيال، وبناء الثقة بين المتبرعين والجمعيات الخيرية والمستفيدين.",
    buttonText: "اعرف المزيد",
    image: scandi_image,
    features: [
        { id: 1, icon: "shield", title: "العدالة والأمان", description: "تمنع ازدواج المستفيدين، وتضمن وصول المساعدة لمن يحتاجها فعلاً.", image: fairness },
        { id: 2, icon: "database", title: "سجلات موحدة", description: "تحافظ على قاعدة بيانات وطنية مركزية لجميع المعاملات الخيرية.", image: unified_records },
        { id: 3, icon: "collaboration", title: "التعاون", description: "تربط الجمعيات الخيرية والحكومة والمتبرعين بعطاء أكثر تأثيراً.", image: collaborations },
    ],
};

export const missionVisionData = {
    heading: "المهمة والرؤية والقيم",
    subtitle: "بقيادة النزاهة والابتكار والامتثال، نبني أكثر نظام تبرع رقمي موثوق ومؤثر في قطر.",
    missionVisionCards: [
        { id: 1, title: "المهمة", description: "توفير نظام تبرع رقمي آمن وشفاف وفعال يضمن العدالة والمساءلة في جميع أنحاء قطر." },
        { id: 2, title: "الرؤية", description: "خلق مستقبل يكون فيه كل تبرع قابلاً للتتبع ومؤثراً وموثوقاً — لدفع التقدم الاجتماعي في قطر وخارجها." },
    ],
    values: [
        { id: 1, icon: "target", title: "الامتثال", description: "متوافق بدقة مع لوائح RACA لضمان أن جميع التبرعات شرعية وأخلاقية.", gradient: "from-[#8F1F49] via-[#B32D5B] to-[#D45A7C]" },
        { id: 2, icon: "eye", title: "الشفافية", description: "يتمتع المتبرعون والجمعيات الخيرية والجهات التنظيمية برؤية كاملة لتدفقات التبرعات.", gradient: "from-[#7B1E3C] via-[#68172F] to-[#5A1229]" },
        { id: 3, icon: "lightbulb", title: "الابتكار", description: "دمج البلوكشين والذكاء الاصطناعي والواقع المعزز/الافتراضي لإعادة تعريف العطاء الرقمي في قطر.", gradient: "from-[#7B1E3C] via-[#61152D] to-[#4B0E21]" },
    ],
};

export const howItWorksData = {
    heading: "كيف تعمل",
    steps: [
        { id: 1, icon: "donor", title: "المتبرع", description: "يختار حملة ويقوم بتبرع آمن." },
        { id: 2, icon: "charity", title: "الجمعية الخيرية", description: "تستلم الأموال وتدير توزيع المساعدات." },
        { id: 3, icon: "sandi-sync", title: "مزامنة سندي", description: "تضمن عدم وجود مستفيدين مكررين." },
        { id: 4, icon: "raca", title: "الهيئة (RACA)", description: "تراقب التبرعات في الوقت الحقيقي." },
    ],
};

export const oversightData = [
    { id: 1, icon: "file-check", title: "الموافقة على الحملة", description: "تتم مراجعة كل حملة والتحقق منها من قبل RACA قبل الإطلاق.", image: sliderapproval },
    { id: 2, icon: "scales", title: "الامتثال", description: "المراقبة المالية الصارمة وآليات مكافحة الاحتيال تضمن الثقة.", image: slidercompliance },
    { id: 3, icon: "shield-check", title: "الشفافية", description: "يوفر البلوكشين تتبعاً غير قابل للتلاعب للتبرعات والأموال.", image: slidertransparency },
];

export const ctaData = {
    title: "انضم إلينا في جعل التبرعات شفافة ومؤثرة",
    subtitle: "كن جزءاً من نظام موثوق تدعمه RACA ومتكامل مع سندي",
    backgroundImage: ctaImage,
    primaryButton: { text: "تبرع الآن" },
    secondaryButton: { text: "سجّل كجمعية خيرية" },
};

export const donorData = {
    title: "كن متبرعاً",
    description: "مساهمتك يمكن أن تغير الأرواح.",
};

export const sponsorshipData = [
    { id: 1, title: "فرص الرعاية", description: "اختر من حزم الرعاية المصممة خصيصاً لتتوافق مع أهداف المسؤولية الاجتماعية لشركتك مع دعم المبادرات المجتمعية المغيرة للحياة.", icon: "🤝" },
    { id: 2, title: "تقارير أثر موثقة", description: "احصل على تقارير شفافة قائمة على البيانات تُظهر النتائج المباشرة لمساهماتك، مما يضمن المساءلة والثقة.", icon: "📈" },
    { id: 3, title: "ظهور العلامة التجارية", description: "أظهر أثرك بفرص تقدير مثل إبراز مساهمة شركتك ودورها في إحداث التغيير.", icon: "🏢" },
];

export const paymentMethodsData = [
    { id: 1, title: "بطاقة الائتمان", description: "قم بمدفوعات سريعة وآمنة باستخدام بطاقة الائتمان عبر الإنترنت.", icon: "credit-card" },
    { id: 2, title: "التحويل البنكي", description: "حوّل الأموال بسهولة مباشرة من حسابك البنكي الموثوق.", icon: "bank" },
    { id: 3, title: "رمز QR", description: "امسح رمز QR بسرعة لإتمام المدفوعات الآمنة.", icon: "qr-code" },
    { id: 4, title: "المحفظة الرقمية", description: "ادفع بسهولة مع خدمات PayPal أو Apple Pay أو Google Pay.", icon: "wallet" },
];

export const activecampaignsData = [
    { id: 1, image: card1, title: "التعليم للجميع", description: "ساعد الأطفال المحرومين في الحصول على تعليم عالي الجودة.", raised: 4500, target: 10000 },
    { id: 2, image: card2, title: "مشروع المياه النظيفة", description: "توفير مياه شرب نظيفة وآمنة في المناطق الريفية.", raised: 5200, target: 8000 },
    { id: 3, image: card3, title: "المساعدات الطبية", description: "دعم العلاجات الطبية الحرجة للمحتاجين.", raised: 9800, target: 15000 },
    { id: 4, image: card4, title: "الطعام للأسر", description: "توفير البقالة الأساسية للأسر المتعثرة.", raised: 7600, target: 12000 },
    { id: 5, image: card2, title: "الإغاثة من الكوارث", description: "مساعدة طارئة للأسر المتضررة من الكوارث الطبيعية.", raised: 12400, target: 20000 },
    { id: 6, image: card6, title: "دعم الإسكان", description: "مساعدة الأسر المشردة بحلول سكنية آمنة.", raised: 14700, target: 25000 },
];

export const transparencyData = [
    { id: 1, icon: "donate", title: "أنت تتبرع", description: "يتم استلام مساهمتك بأمان عبر منصتنا." },
    { id: 2, icon: "allocation", title: "التخصيص", description: "يتم تخصيص الأموال لحملات خيرية موثقة." },
    { id: 3, icon: "distribution", title: "التوزيع", description: "يتم توزيع الأموال لتوفير الطعام أو المأوى أو الرعاية الصحية." },
    { id: 4, icon: "impact", title: "الأثر", description: "يتلقى المتبرعون تحديثات بالصور والقصص والنتائج الحقيقية." },
];

export const impactVideosData = [
    { id: 1, title: "أثرنا المجتمعي", videoUrl: "https://www.youtube.com/embed/QaN6ibm5r-I" },
    { id: 2, title: "نغير الأرواح معاً", videoUrl: "https://www.youtube.com/embed/EPjhpXTpHjs" },
    { id: 3, title: "قصص الأمل", videoUrl: "https://www.youtube.com/embed/bdBG5VO01e0" },
];

export const chooseusData = [
    { id: 1, icon: "transparency", title: "الشفافية", description: "مدعومة بالبلوكشين والتتبع الفوري لكل تبرع." },
    { id: 2, icon: "sandi integration", title: "التكامل مع سندي", description: "يضمن عدم ازدواج التبرعات والتحقق من الحملات." },
    { id: 3, icon: "compilance", title: "الامتثال", description: "منظمة بالكامل وفق إرشادات RACA للعطاء الآمن." },
    { id: 4, icon: "security", title: "الأمان", description: "تشفير SSL متقدم ومراقبة مكافحة غسل الأموال وكشف الاحتيال." },
];

export const contactData = {
  hero: {
    heading: "يسعدنا أن نسمع منك",
    description:
      "سواء كان استفسارك حول التبرعات أو الإيصالات أو الدعم — فريقنا هنا لمساعدتك.",
    highlight: "نرد خلال 24 ساعة.",
    primaryButton: { text: "عرض الحملات", path: "/campaigns" },
    secondaryButton: { text: "ابدأ الآن", path: "#contact-form" },
  },

  section: {
    heading: "تواصل معنا",
    subtitle:
      "يسعدنا التواصل معك. راسلنا لأي أسئلة أو استفسارات.",
  },

  form: {
    title: "أرسل لنا رسالة",
    subtitle: "سنرد عليك في أقرب وقت ممكن",
    namePlaceholder: "الاسم الكامل",
    emailPlaceholder: "بريدك الإلكتروني",
    topicPlaceholder: "اختر موضوعاً",
    topics: [
      { value: "General Inquiry", label: "استفسار عام" },
      { value: "Donation Support", label: "دعم التبرعات" },
      { value: "Campaign Information", label: "معلومات الحملة" },
      { value: "Technical Support", label: "الدعم الفني" },
      { value: "Other", label: "أخرى" },
    ],
    subjectPlaceholder: "الموضوع",
    messagePlaceholder: "رسالتك",
    submitButton: "إرسال الرسالة",
  },

  info: {
    title: "معلومات الاتصال",
    email: {
      label: "البريد الإلكتروني",
      value: "support@charity.org",
      href: "mailto:support@charity.org",
      note: "عادةً ما نرد خلال 24 ساعة",
    },
    phone: {
      label: "الهاتف",
      value: "+123 456 7890",
      href: "tel:+1234567890",
      note: "واتساب متاح (9 صباحاً - 5 مساءً)",
    },
    office: {
      label: "المكتب",
      address: "شارع الخير 123، المدينة، الدولة",
      note: "الزيارة بموعد مسبق فقط",
    },
  },

  support: {
    title: "دعم سريع",
    items: [
      {
        id: 1,
        title: "تنزيل الإيصالات",
        description: "الوصول إلى سجلات تبرعاتك",
        path: "",
      },
      {
        id: 2,
        title: "سجل التبرعات / الأسئلة الشائعة",
        description: "عرض مساهماتك والأسئلة الشائعة",
        path: "",
      },
      {
        id: 3,
        title: "تحتاج مساعدة؟ زر الأسئلة الشائعة",
        description: "اعثر على إجابات للأسئلة الشائعة",
        path: "",
      },
    ],
  },

  map: {
    locationLabel: "الموقع",
    heading: "قم بزيارة مكتبنا",
    description:
      "نحن في موقع مناسب لراحتك. تفضل بزيارة مكتبنا للاستفسارات أو الدعم أو للتواصل مع فريقنا شخصياً.",
    iframeTitle: "موقع مكتب قطر الخيرية",
    headquartersTitle: "المقر الرئيسي",
    addressForMap: "West Bay, Diplomatic Area, Doha, Qatar",
    addressLine1: "الخليج الغربي، المنطقة الدبلوماسية",
    addressLine2: "الدوحة، قطر",
    directionsButton: "احصل على الاتجاهات",
    copyButton: "نسخ العنوان",
  },
};



export const footerData = {
    brand: "قطر الخيرية",
    description:
        "نربط الكرم بالاحتياج من خلال الشفافية والتقنية، لجعل العطاء الخيري أكثر أثراً في قطر وخارجها.",
    quickLinksTitle: "روابط سريعة",
    resourcesTitle: "الموارد",
    contactTitle: "اتصل بنا",
    addressLine1: "الدوحة، قطر",
    addressLine2: "الخليج الغربي، المنطقة الدبلوماسية",
    phone: "+974 4494 4444",
    email: "info@qcharity.org",
    newsletterTitle: "ابقَ على اطلاع بمبادراتنا",
    newsletterDescription:
        "اشترك في نشرتنا الإخبارية لتصلك آخر التحديثات حول حملاتنا وقصص الأثر وطرق المساهمة.",
    emailPlaceholder: "بريدك الإلكتروني",
    subscribeButton: "اشترك",
    copyrightSuffix: "منصة قطر الخيرية. جميع الحقوق محفوظة.",
};


export const quickLinks = [
    { name: "الرئيسية", path: "/" },
    { name: "من نحن", path: "/about" },
    { name: "حملاتنا", path: "/campaigns" },
    { name: "المتبرع", path: "/donor" },
    { name: "اتصل بنا", path: "/contact" },
];

export const resources = [
    { name: "الأسئلة الشائعة", path: "/faq" },
    { name: "المدونة والأخبار", path: "/blog" },
    { name: "الوثائق", path: "/documentation" },
    { name: "مركز الدعم", path: "/support" },
    { name: "المجتمع", path: "/community" },
];

export const footerLinks = [
    { name: "سياسة الخصوصية", path: "/privacy-policy" },
    { name: "شروط الخدمة", path: "/terms" },
    { name: "سياسة ملفات تعريف الارتباط", path: "/cookie-policy" },
];


export const loginRegisterData = {
  joinMovement: "انضم إلى الحركة",
  emailAddress: "البريد الإلكتروني",
  emailPlaceholder: "أدخل بريدك الإلكتروني",
  password: "كلمة المرور",
  passwordPlaceholder: "أدخل كلمة المرور",
  forgotPassword: "نسيت كلمة المرور؟",
  login: "تسجيل الدخول",
  noAccount: "ليس لديك حساب؟",
  signUp: "إنشاء حساب",
  createHope: "اصنع الأمل اليوم",
  fullName: "الاسم الكامل",
  fullNamePlaceholder: "أدخل اسمك الكامل",
  confirmPassword: "تأكيد كلمة المرور",
  confirmPasswordPlaceholder: "أكد كلمة المرور",
  alreadyAccount: "لديك حساب بالفعل؟",
  loginLink: "تسجيل الدخول",
};

export default {
    sliderData, homeHeroSliderData, trustedCommunityData, donationImpactData,
    verifiedCampaignsData, platformSandiData, transformingData, platformFeaturesData,
    usersSayData, faqData, campaignHeroData, campaignPageData, campaignHowItWorksData, camcampaignsData,
    testimonialsData, changeCtaData, aboutCauseData, aboutHeroData, aboutPageData, donorPageData , whoWeAreData,
    missionData, sandiData, missionVisionData, howItWorksData, oversightData,
    ctaData, donorData, sponsorshipData, paymentMethodsData, activecampaignsData,
    transparencyData, impactVideosData, chooseusData, contactData, footerData,
    quickLinks, resources, footerLinks, loginRegisterData , 
};