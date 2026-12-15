export const COMPANY_WHATSAPP = '201060542834';

export function buildCompanyWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export interface StackItem {
  layer: string;
  tools: string;
}

export interface ProjectCaseStudy {
  id: string;
  kind: 'website' | 'app';
  category: string;
  filterGroup: 'candles-perfumes' | 'beauty-fashion' | 'food-footwear' | 'mobile';
  brandName: string;
  brandSubtitle: string;
  image?: string;
  palette: Array<{ name: string; hex: string }>;
  shortSummary: string;
  stackSummary: string;
  blogTitle: string;
  readTime: string;
  blogIntro: string;
  blogSections: Array<{ heading: string; body: string }>;
  techStack: StackItem[];
  whatsappInquiry: string;
}

export const WEBSITE_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'lumina-candles',
    kind: 'website',
    category: 'شموع فاخرة',
    filterGroup: 'candles-perfumes',
    brandName: 'LUMINA',
    brandSubtitle: 'متجر إلكتروني لبراند شموع الصويا الفاخرة',
    image: '/src/assets/images/website_candles_lumina_1797352079191.jpg',
    palette: [
      { name: 'داكن ليلي', hex: '#18181B' },
      { name: 'عنبر دافئ', hex: '#D4A373' },
      { name: 'كريمي طبيعي', hex: '#FAF6F0' },
    ],
    shortSummary:
      'تجربة تسوّق هادئة تُبرز روائح الشموع وتفاصيل الشمع الطبيعي مع سلة شراء فورية.',
    stackSummary: 'Next.js 15 · TypeScript · Tailwind CSS · Shopify Storefront API',
    blogTitle: 'كيف صممنا وبرمجنا منصة LUMINA للشموع العطرية بسرعة تحميل فائقة',
    readTime: '4 دقائق قراءة',
    blogIntro:
      'البيع عبر الإنترنت للشموع يعتمد على نقل الإحساس بالدفء والرائحة عبر الشاشة. بنينا متجر LUMINA ليكون هادئاً بصرياً وسريع الاستجابة على الموبايل لتقليل خطوات الشراء إلى أقل حد ممكن.',
    blogSections: [
      {
        heading: 'الهوية البصرية ونظام الألوان',
        body: 'اعتمدنا تبايناً مدروساً بين الخلفية الداكنة الدافئة ولون العنبر الذهبي مع خطوط serif للتركيز على الطابع الحرفي، وإبراز صور البرطمانات الزجاجية على حجر الترافرتين بدون تشتيت.',
      },
      {
        heading: 'البنية البرمجية والأداء',
        body: 'تم تطوير الواجهة باستخدام Next.js 15 مع التوليد الثابت للصفحات (ISR) وربط المخزون لحظياً عبر Shopify Storefront GraphQL API، مما حقق سرعة فتح أقل من 0.8 ثانية مع ضغط تلقائي للصور بصيغة AVIF.',
      },
      {
        heading: 'تحسين التحويل وسلة الشراء',
        body: 'أضفنا ميزة سلة جانبية فورية (Slide-over Cart) مع اختيار الكمية من البطاقة مباشرة وإتمام الطلب عبر بوابات الدفع المصرية أو تأكيد سريع عبر واتساب.',
      },
    ],
    techStack: [
      { layer: 'الواجهة الأمامية', tools: 'Next.js 15 (App Router) & TypeScript' },
      { layer: 'التصميم والحركة', tools: 'Tailwind CSS & Motion' },
      { layer: 'إدارة المتجر', tools: 'Shopify Storefront API (GraphQL)' },
      { layer: 'الدفع والشحن', tools: 'Paymob & Bosta Webhook Integration' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم موقع LUMINA للشموع وأرغب في تنفيذ موقع مشابه لبراند خاص بي.',
  },
  {
    id: 'velora-beauty',
    kind: 'website',
    category: 'مستحضرات تجميل',
    filterGroup: 'beauty-fashion',
    brandName: 'VELORA',
    brandSubtitle: 'منصة عناية بالبشرة ومستحضرات تجميل نباتية',
    image: '/src/assets/images/website_cosmetics_velora_1797352080594.jpg',
    palette: [
      { name: 'عاجي ناعم', hex: '#FAF7F2' },
      { name: 'تيراكوتا وردي', hex: '#B06B58' },
      { name: 'فحمي دافئ', hex: '#2B2523' },
    ],
    shortSummary:
      'تصميم نظيف يسلّط الضوء على المكونات الطبيعية ويساعد العميلة على اختيار الروتين المناسب لبشرتها.',
    stackSummary: 'React 19 · Vite · Sanity CMS · Stripe & Paymob',
    blogTitle: 'الهندسة البرمجية لمتجر VELORA لمستحضرات التجميل والعناية بالبشرة',
    readTime: '5 دقائق قراءة',
    blogIntro:
      'في قطاع مستحضرات التجميل، العميلة تبحث عن الثقة والوضوح في المكونات وطريقة الاستخدام قبل الضغط على زر الشراء. صممنا واجهة VELORA بأسلوب تحريري مريح يقدّم المعلومة بسلاسة.',
    blogSections: [
      {
        heading: 'تصميم صفحة المنتج والروتين',
        body: 'تم تقسيم الصفحة إلى بطاقات منتج موحدة بمساحات بيضاء واسعة مع عرض حجم العبوة (30ml / 50ml) والسعر والمكونات النشطة بوضوح تام على الموبايل والديسكتوب.',
      },
      {
        heading: 'إدارة المحتوى والمدونة التجميلية',
        body: 'ربطنا الموقع بنظام Sanity Headless CMS بحيث يتمكن فريق البراند من إضافة منتجات جديدة ومقالات روتين البشرة بضغطة زر مع تحديث فوري في الموقع.',
      },
      {
        heading: 'الأمان وسرعة البحث',
        body: 'أضفنا محرك بحث فوري للمكونات ونوع البشرة مدعوماً بفهرسة سريعة وتخزين مؤقت ذكي يضمن تجربة تصفح بلا أي تأخير.',
      },
    ],
    techStack: [
      { layer: 'الواجهة الأمامية', tools: 'React 19 & TypeScript' },
      { layer: 'إدارة المحتوى', tools: 'Sanity.io Headless CMS' },
      { layer: 'التصميم', tools: 'Tailwind CSS v4' },
      { layer: 'قاعدة البيانات والطلبات', tools: 'Node.js, PostgreSQL & Paymob' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم موقع VELORA لمستحضرات التجميل وأرغب في تصميم موقع لبراند التجميل الخاص بي.',
  },
  {
    id: 'dar-al-oud',
    kind: 'website',
    category: 'عطور فاخرة',
    filterGroup: 'candles-perfumes',
    brandName: 'DAR AL OUD',
    brandSubtitle: 'دار عطور شرقية فاخرة بهوية ليلية مذهّبة',
    image: '/src/assets/images/website_perfumes_sultan_1797352080477.jpg',
    palette: [
      { name: 'أسود ملكي', hex: '#0B0B0D' },
      { name: 'ذهب مطفي', hex: '#C8A45D' },
      { name: 'لؤلؤي دافئ', hex: '#F5EFE6' },
    ],
    shortSummary:
      'واجهة فاخرة تعرض هرم النوتات العطرية (Top / Heart / Base) بتفاصيل بصرية دقيقة.',
    stackSummary: 'Next.js · Three.js · Tailwind CSS · Headless WooCommerce',
    blogTitle: 'بناء الهوية الرقمية وتجربة النوتات العطرية لموقع DAR AL OUD',
    readTime: '4 دقائق قراءة',
    blogIntro:
      'العطور الفاخرة تحتاج واجهة تترجم الفخامة دون ازدحام. في موقع دار العود، ركّزنا على إبراز الزجاجة الكريستالية وتفكيك النوتات العطرية (الزعفران، العود، العنبر، خشب الصندل) بطريقة تفاعلية.',
    blogSections: [
      {
        heading: 'تصميم خريطة النوتات العطرية',
        body: 'أنشأنا مكوناً مخصصاً لعرض طبقات العطر الثلاث (القمة، القلب، القاعدة) برسوم خطية ذهبية متناغمة مع الخلفية الداكنة لتعطي المشتري تصوراً دقيقاً للرائحة.',
      },
      {
        heading: 'الربط مع المخزون والعملات المتعددة',
        body: 'تم برمجة النظام ليدعم البيع داخل مصر والخليج مع تحويل تلقائي للعملات وحساب رسوم الشحن الدولي لحظياً عبر APIs مخصصة.',
      },
      {
        heading: 'حماية البيانات وأداء الصور',
        body: 'استخدمنا تحميل الصور التدريجي عالي الدقة لضمان ظهور تفاصيل الزجاجة الذهبية بوضوح 4K على شاشات Retina بدون إبطاء الصفحة.',
      },
    ],
    techStack: [
      { layer: 'الواجهة الأمامية', tools: 'Next.js & TypeScript' },
      { layer: 'التفاعلات البصرية', tools: 'Custom SVG & GSAP Scroll Animations' },
      { layer: 'إدارة التجارة', tools: 'Node.js Custom API & Multi-Currency' },
      { layer: 'الاستضافة والأداء', tools: 'Vercel Edge Network & Cloudflare CDN' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم موقع DAR AL OUD للعطور وأريد إنشاء موقع عطور فاخرة مشابه.',
  },
  {
    id: 'kairo-thread',
    kind: 'website',
    category: 'ملابس وستريت وير',
    filterGroup: 'beauty-fashion',
    brandName: 'KAIRO THREAD',
    brandSubtitle: 'متجر أزياء عصرية وستريت وير بتصميم شبكي معماري',
    image: '/src/assets/images/website_apparel_kairo_1797352079989.jpg',
    palette: [
      { name: 'رمادي خرساني', hex: '#F3F4F6' },
      { name: 'أزرق كوبالت', hex: '#1D4ED8' },
      { name: 'أسود جرافيت', hex: '#111827' },
    ],
    shortSummary:
      'كتالوج ملابس يجمع بين صور اللوك بوك التحريرية وسرعة اختيار المقاسات والألوان.',
    stackSummary: 'Next.js 15 · Medusa.js · Redis · Tailwind CSS',
    blogTitle: 'كيف بنينا متجر KAIRO THREAD للملابس بنظام المقاسات السريع واللوك بوك',
    readTime: '5 دقائق قراءة',
    blogIntro:
      'براندات الملابس تعتمد على الإطلالة الكاملة (Lookbook) وسرعة التحقق من توفر المقاس قبل نفاد الكمية. صممنا KAIRO THREAD بنظام شبكي معماري واضح يجمع بين الجرأة وسهولة الشراء.',
    blogSections: [
      {
        heading: 'نظام الشبكة السويسرية واللوك بوك',
        body: 'وزعنا الصفحة الرئيسية بين صور عرض أزياء عالية التباين وبطاقات منتجات منفصلة تسمح للمستخدم بمعاينة الجاكيت والهودي وإضافته للسلة بنقرة واحدة.',
      },
      {
        heading: 'محرك المخزون والمقاسات اللحظي',
        body: 'اعتمدنا على Medusa.js مع Redis Cache لتحديث حالة المقاسات (S, M, L, XL) في أجزاء من الثانية ومنع تعارض الطلبات أثناء إطلاق الكوليكشن الجديد (Drops).',
      },
      {
        heading: 'دليل المقاسات الذكي',
        body: 'برمجنا حاسبة مقاسات تفاعلية داخل صفحة كل قطعة لتقليل نسبة المرتجعات وزيادة ثقة المشتري.',
      },
    ],
    techStack: [
      { layer: 'الواجهة الأمامية', tools: 'Next.js 15 & TypeScript' },
      { layer: 'محرك المتجر', tools: 'Medusa.js Headless Commerce' },
      { layer: 'الكاش والأداء', tools: 'Redis & PostgreSQL' },
      { layer: 'التصميم', tools: 'Tailwind CSS Grid System' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم موقع KAIRO THREAD للملابس وأرغب في تصميم متجر ملابس لبراند خاص بي.',
  },
  {
    id: 'cacao-raw',
    kind: 'website',
    category: 'شوكولاتة طبيعية',
    filterGroup: 'food-footwear',
    brandName: 'CACAO RAW',
    brandSubtitle: 'متجر شوكولاتة عضوية طبيعية مصنوعة يدوياً',
    image: '/src/assets/images/website_chocolate_cacaoraw_1797352080942.jpg',
    palette: [
      { name: 'كاكاو محمّص', hex: '#2C1A12' },
      { name: 'فستق عضوي', hex: '#84A955' },
      { name: 'ورق كتان', hex: '#F8F4EC' },
    ],
    shortSummary:
      'واجهة دافئة تستعرض نسب الكاكاو والمكونات الطبيعية مع إمكانية تكوين بوكس هدايا مخصص.',
    stackSummary: 'React · TypeScript · Express API · Stripe & Paymob',
    blogTitle: 'تصميم وبرمجة متجر CACAO RAW للشوكولاتة الطبيعية وبوكسات الهدايا',
    readTime: '4 دقائق قراءة',
    blogIntro:
      'بيع المنتجات الغذائية الطبيعية يتطلب إبراز نقاء المكونات وقصة التحضير. في متجر CACAO RAW مزجنا بين ألوان الكاكاو والكتان الطبيعي والأخضر العضوي مع تجربة تكوين بوكس مخصص.',
    blogSections: [
      {
        heading: 'بطاقات المكونات ونسب الكاكاو',
        body: 'صممنا كل بطاقة بار شوكولاتة لتعرض نسبة الكاكاو (70% / 85%) والمكونات الطبيعية (بندق محمص، لوز، ملح بحري) بشكل بصري فوري دون إجبار الزائر على قراءة فقرات طويلة.',
      },
      {
        heading: 'أداة تجميع البوكس الخاص (Bundle Builder)',
        body: 'برمجنا أداة تفاعلية تتيح للعميل اختيار 4 أو 6 ألواح شوكولاتة داخل بوكس واحد مع خصم تلقائي وتحديث مباشر للسعر الإجمالي في السلة.',
      },
      {
        heading: 'التكامل مع التوصيل السريع المبرد',
        body: 'تم ربط نظام الطلبات باختيار مواعيد التوصيل المناسبة للحفاظ على جودة الشوكولاتة وإرسال إشعارات فورية للعميل عبر واتساب.',
      },
    ],
    techStack: [
      { layer: 'الواجهة الأمامية', tools: 'React 19, TypeScript & Tailwind CSS' },
      { layer: 'الباك إند', tools: 'Node.js, Express & Prisma ORM' },
      { layer: 'قاعدة البيانات', tools: 'PostgreSQL' },
      { layer: 'الدفع والتنبيهات', tools: 'Paymob & WhatsApp Cloud API' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم موقع CACAO RAW للشوكولاتة الطبيعية وأريد تصميم موقع لبراند منتجات غذائية.',
  },
  {
    id: 'stridex-sneakers',
    kind: 'website',
    category: 'أحذية رياضية',
    filterGroup: 'food-footwear',
    brandName: 'STRIDEX',
    brandSubtitle: 'منصة إطلاق وبيع الأحذية الرياضية عالية الأداء',
    image: '/src/assets/images/website_sneakers_stridex_1797352082692.jpg',
    palette: [
      { name: 'جرافيت رياضي', hex: '#111215' },
      { name: 'فولت نيون', hex: '#D4FF00' },
      { name: 'أبيض ناصع', hex: '#FFFFFF' },
    ],
    shortSummary:
      'موقع سريع مخصص لإطلاق الإصدارات الرياضية مع مصفوفة مقاسات فورية ومعاينة من 3 زوايا.',
    stackSummary: 'Next.js · WebGL Preview · Edge Functions · Stripe',
    blogTitle: 'كيف صممنا تجربة إطلاق الأحذية الرياضية عالية الضغط في موقع STRIDEX',
    readTime: '5 دقائق قراءة',
    blogIntro:
      'مواقع الأحذية الرياضية (Sneaker Drops) تواجه ذروة زيارات مفاجئة في لحظة إطلاق الإصدار الجديد وتحتاج سرعة استجابة فائقة لمصفوفة المقاسات ومعاينة الحذاء من كل الزوايا.',
    blogSections: [
      {
        heading: 'تصميم عالي الطاقة والتباين',
        body: 'اخترنا خلفية جرافيت داكنة مع لون الفولت الرياضي الساطع لإبراز الحذاء كعنصر محوري وحيد في الشاشة مع خطوط هندسية عريضة تعكس السرعة والأداء.',
      },
      {
        heading: 'معاينة الزوايا ومصفوفة المقاسات',
        body: 'برمجنا محول زوايا فوري (جانبي، نعل، خلفي) ومصفوفة مقاسات تفاعلية تتحقق من الكمية المتاحة لحظياً دون إعادة تحميل الصفحة.',
      },
      {
        heading: 'تحمل الزيارات العالية (High-Traffic Drop Architecture)',
        body: 'تم نشر صفحة الإطلاق عبر Edge Caching وقاعدة بيانات سريعة لإتمام الطلبات في أقل من 3 ثوانٍ دون تعليق.',
      },
    ],
    techStack: [
      { layer: 'الواجهة الأمامية', tools: 'Next.js 15 & TypeScript' },
      { layer: 'المعاينة والحركة', tools: 'Motion & High-Res Gallery Engine' },
      { layer: 'إدارة الإطلاقات', tools: 'Edge Functions & Upstash Redis' },
      { layer: 'الدفع السريع', tools: 'Apple Pay, Google Pay & Paymob' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم موقع STRIDEX للأحذية الرياضية وأرغب في تنفيذ موقع لبراند أحذية.',
  },
];

export const APP_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'velora-care-app',
    kind: 'app',
    category: 'تطبيق موبايل · تجميل وعناية',
    filterGroup: 'mobile',
    brandName: 'Velora Care App',
    brandSubtitle: 'تطبيق iOS و Android لمتابعة روتين البشرة وإعادة الطلب بضغطة زر',
    image: '/src/assets/images/app_velora_skincare_1797353979783.jpg',
    palette: [
      { name: 'عاجي ناعم', hex: '#FAF7F2' },
      { name: 'تيراكوتا وردي', hex: '#B06B58' },
      { name: 'داكن ناعم', hex: '#1F1B1A' },
    ],
    shortSummary:
      'تطبيق تسوّق مخصص يذكّر العميلة بمواعيد الروتين الصباحي والمسائي ويتيح إعادة طلب السيروم تلقائياً.',
    stackSummary: 'React Native · Expo · TypeScript · Reanimated · Paymob SDK',
    blogTitle: 'بناء تطبيق Velora Care للموبايل وتنبيهات روتين العناية بالبشرة',
    readTime: '4 دقائق قراءة',
    blogIntro:
      'وجود تطبيق موبايل للبراند يضاعف معدل تكرار الشراء. في تطبيق Velora Care دمجنا المتجر الإلكتروني مع متتبع يومي لروتين البشرة وإشعارات ذكية عند قرب نفاد العبوة.',
    blogSections: [
      {
        heading: 'تجربة مستخدم سلسة بيد واحدة',
        body: 'تم تصميم كل الأزرار وشريط التنقل السفلي في نطاق وصول الإبهام مع انتقالات ناعمة بسرعة 60 إطاراً في الثانية باستخدام React Native Reanimated.',
      },
      {
        heading: 'إشعارات ذكية وتكرار الشراء',
        body: 'يحسب التطبيق متوسط استهلاك المنتج ويرسل تنبيهاً مخصصاً للعميلة قبل انتهائه بأيام مع رابط شراء مباشر بضغطة واحدة.',
      },
    ],
    techStack: [
      { layer: 'تطوير الموبايل', tools: 'React Native & Expo SDK (iOS / Android)' },
      { layer: 'إدارة الحالة', tools: 'TanStack Query & Zustand' },
      { layer: 'الإشعارات والتحليلات', tools: 'Firebase Cloud Messaging' },
      { layer: 'بوابة الدفع', tools: 'Paymob Mobile SDK & Apple Pay' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم تطبيق Velora Care وأرغب في تطوير تطبيق موبايل للبراند الخاص بي.',
  },
  {
    id: 'cacao-raw-app',
    kind: 'app',
    category: 'تطبيق موبايل · طلب وتوصيل',
    filterGroup: 'mobile',
    brandName: 'Cacao Raw Express',
    brandSubtitle: 'تطبيق طلب وتخصيص بوكسات الشوكولاتة مع تتبع التوصيل لحظياً',
    image: '/src/assets/images/app_cacaoraw_delivery_1797353980341.jpg',
    palette: [
      { name: 'كاكاو عميق', hex: '#2C1A12' },
      { name: 'فستق عضوي', hex: '#84A955' },
      { name: 'كريم دافئ', hex: '#F8F4EC' },
    ],
    shortSummary:
      'تطبيق طلب سريع يتيح تكوين بوكس الشوكولاتة، كتابة بطاقة إهداء، وتتبع المندوب على الخريطة.',
    stackSummary: 'Flutter · Dart · Firebase · Google Maps SDK',
    blogTitle: 'تطوير تطبيق Cacao Raw Express بـ Flutter وتتبع التوصيل المباشر',
    readTime: '4 دقائق قراءة',
    blogIntro:
      'لتقديم تجربة طلب سريعة ومخصصة لعملاء الشوكولاتة والهدايا، طوّرنا تطبيق Cacao Raw Express بكود موحد لنظامي iOS و Android مع تتبع حي لمسار المندوب.',
    blogSections: [
      {
        heading: 'بناء البوكس التفاعلي على الموبايل',
        body: 'يستطيع العميل سحب وإضافة النكهات المفضلة داخل البوكس ومشاهدة الوزن والسعر لحظياً مع إضافة رسالة إهداء مخصصة.',
      },
      {
        heading: 'تتبع الطلب لحظياً على الخريطة',
        body: 'ربطنا التطبيق بـ Firebase Realtime Updates و Google Maps SDK لعرض موقع المندوب والوقت المتبقي للوصول بدقة.',
      },
    ],
    techStack: [
      { layer: 'إطار العمل', tools: 'Flutter & Dart (iOS / Android)' },
      { layer: 'البيانات الحية', tools: 'Firebase Firestore & Cloud Functions' },
      { layer: 'الخرائط والموقع', tools: 'Google Maps SDK' },
      { layer: 'نقاط الولاء', tools: 'Custom Loyalty Points Engine' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم تطبيق Cacao Raw Express وأرغب في بناء تطبيق طلب وتوصيل لبراند خاص بي.',
  },
  {
    id: 'stridex-drops-app',
    kind: 'app',
    category: 'تطبيق موبايل · حجوزات وإصدارات',
    filterGroup: 'mobile',
    brandName: 'StrideX Drops',
    brandSubtitle: 'تطبيق حجوزات الإصدارات المحدودة وتنبيهات المقاسات للأحذية الرياضية',
    image: '/src/assets/images/app_stridex_drops_1797353978167.jpg',
    palette: [
      { name: 'أسود داكن', hex: '#0D0E12' },
      { name: 'فولت نيون', hex: '#D4FF00' },
      { name: 'رمادي فضي', hex: '#E4E4EC' },
    ],
    shortSummary:
      'تطبيق مخصص لعشاق السنيكرز مع عد تنازلي للإصدارات وحجز المقاس المفضل تلقائياً.',
    stackSummary: 'React Native · GraphQL · Node.js · Redis Queue',
    blogTitle: 'هندسة نظام الطوابير والحجز الفوري في تطبيق StrideX Drops',
    readTime: '5 دقائق قراءة',
    blogIntro:
      'تطبيقات الإصدارات المحدودة تتطلب دقة في التوقيت ومنع تكرار الحجز لنفس القطعة. صممنا تطبيق StrideX Drops بواجهة رياضية جريئة ونظام حجز لحظي.',
    blogSections: [
      {
        heading: 'عداد التنازل والتنبيه اللحظي',
        body: 'يتيح التطبيق للمستخدم تفعيل إشعار قبل الإطلاق بـ 10 دقائق وحفظ مقاسه الافتراضي ووسيلة الدفع لإتمام الطلب في ثانيتين.',
      },
      {
        heading: 'نظام الطوابير العادل (Queue Engine)',
        body: 'اعتمدنا على Redis Queues في الباك إند لضمان معالجة آلاف الطلبات المتزامنة بعدالة وبدون سقوط السيرفر.',
      },
    ],
    techStack: [
      { layer: 'تطبيق الموبايل', tools: 'React Native & TypeScript' },
      { layer: 'الربط والبيانات', tools: 'GraphQL & Node.js' },
      { layer: 'الطوابير والسرعة', tools: 'Redis BullMQ' },
      { layer: 'التوثيق والدفع', tools: 'Biometric FaceID & Apple Pay' },
    ],
    whatsappInquiry:
      'مرحباً Code Force، أعجبني تصميم تطبيق StrideX Drops وأرغب في تطوير تطبيق موبايل احترافي لمشروعي.',
  },
];
