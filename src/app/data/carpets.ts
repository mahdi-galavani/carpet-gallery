export interface Carpet {
  id: number;
  plateNumber: string;
  slug: string;
  name: string;
  englishName: string;
  region: string;
  category: string;
  provenanceTag: string;
  description: string;
  poeticNote: string;
  image: string;
  gallery: string[];
  dimensions: string;
  materials: string;
  colors: string;
  knotDensity: string;
  featured: boolean;
  available: boolean;
}

export interface GalleryPillar {
  value: string;
  label: string;
}

export type SlideComposition = 'hanging' | 'macro' | 'architectural' | 'diptych' | 'atelier';

export interface ExhibitionSlide {
  id: number;
  numeral: string;
  composition: SlideComposition;
  kicker: string;
  title: string;
  caption: string;
  image: string;
  secondaryImage?: string;
  secondaryAlt?: string;
}

export interface WeavingChapter {
  id: string;
  numeral: string;
  title: string;
  summary: string;
  image: string;
  figureCaption: string;
}

export interface WeavingSchool {
  name: string;
  en: string;
  origin: string;
  artisticStyle: string;
  image: string;
  text: string;
}

export interface BlogPost {
  id: number;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  body: string[];
  image: string;
}

export const GALLERY_PILLARS: GalleryPillar[] = [
  { value: '۹۰ رج', label: 'ظرافت بافت تمام‌ابریشم قم' },
  { value: '۱۰۰٪ طبیعی', label: 'ابریشم، پشم دست‌ریس و رنگ گیاهی' },
  { value: 'قم و تهران', label: 'بازدید خصوصی تالار با هماهنگی' },
];

export const EXHIBITION_SLIDES: ExhibitionSlide[] = [
  {
    id: 1,
    numeral: '۰۱',
    composition: 'hanging',
    kicker: 'تالار نمایشگاه · ابریشم قم',
    title: 'قالی چون اثرِ نمایشگاهی',
    caption: 'تمام‌ابریشم دست‌بافت قم بر دیوار عاجی گالری با نور طبیعی روز',
    image: '/images/hero-gallery-hanging.jpg',
  },
  {
    id: 2,
    numeral: '۰۲',
    composition: 'macro',
    kicker: 'نمای نزدیک · ۹۰ رج ابریشم',
    title: 'هندسهٔ گره و گلِ شاه‌عباسی',
    caption: 'تراکم بافت ریز و تابش ملایم ابریشم طبیعی با رنگ‌های گیاهی',
    image: '/images/hero-macro-knots.jpg',
  },
  {
    id: 3,
    numeral: '۰۳',
    composition: 'architectural',
    kicker: 'معماری و قالی · کلکسیون منتخب',
    title: 'وقارِ ترنج در فضای معاصر',
    caption: 'هم‌نشینی سنگ تراورتن، چوب گردو و نقشهٔ اصیل لچک‌وترنج',
    image: '/images/hero-arch-hall.jpg',
  },
  {
    id: 4,
    numeral: '۰۴',
    composition: 'diptych',
    kicker: 'مطالعهٔ دوگانه · طرح و حاشیه',
    title: 'گفت‌وگوی رنگ، تار و قاب',
    caption: 'تقارن تاریخی و درخشش خاموش ابریشم در ترکیب‌بندی گالری',
    image: '/images/gallery-hall-carpets.jpg',
    secondaryImage: '/images/15378-1-desktop.jpg',
    secondaryAlt: 'جزئیات ترنج و حاشیهٔ کتیبه‌دار فرش دستبافت',
  },
  {
    id: 5,
    numeral: '۰۵',
    composition: 'atelier',
    kicker: 'کارگاه بافت · اصالت دست',
    title: 'آرامشِ دار و کلافِ ابریشم',
    caption: 'چله‌کشی ابریشم و رنگرزی گیاهی در کارگاه سنتی گالری MAH',
    image: '/images/hero-loom-atelier.jpg',
  },
];

export const WEAVING_CHAPTERS: WeavingChapter[] = [
  {
    id: 'fibers',
    numeral: '۰۱',
    title: 'الیاف ابریشم و رنگرزی گیاهی',
    summary: 'کلاف‌های ابریشم قم و پشم دست‌ریس با رنگ‌های طبیعی و ثابت.',
    image: '/images/botanical-silk-skeins.jpg',
    figureCaption: 'کلاف‌های ابریشم طبیعی رنگرزی‌شده با عصاره‌های گیاهی',
  },
  {
    id: 'knots',
    numeral: '۰۲',
    title: 'توازن نقشه و یکدستی گره',
    summary: 'کنترل دقیق رج‌شمار، تقارن بافت و استحکام شیرازه در دار چوبی.',
    image: '/images/weaving-loom-hands.jpg',
    figureCaption: 'بافت دستی بر دار چوبی با چله‌کشی ابریشم',
  },
  {
    id: 'patina',
    numeral: '۰۳',
    title: 'شناسنامهٔ اثر و هم‌نشینی با فضا',
    summary: 'تضمین اصالت بافت همراه با مشاورهٔ هماهنگی نور و معماری.',
    image: '/images/15378-6-primary.webp.jpeg',
    figureCaption: 'نمای نزدیک بافت ۶۰ رج و ظرافت پرداخت نهایی',
  },
];

export const CARPETS: Carpet[] = [
  {
    id: 6,
    plateNumber: 'اثر ۰۱',
    slug: 'qom-pure-silk',
    name: 'تمام‌ابریشم قم — باغ‌بهشت',
    englishName: 'QOM PURE SILK · 90 RAJ',
    region: 'قم',
    category: 'قم',
    provenanceTag: 'مکتب قم · ۹۰ رج تمام‌ابریشم',
    description: 'تمام‌ابریشم ۹۰ رج با بازی نور کرم، صدفی و طلایی.',
    poeticNote:
      'خواب لطیف ابریشم طبیعی در این اثر باعث می‌شود با تغییر زاویهٔ نور روز، سایه‌روشن‌های کرم و طلایی به‌صورت زنده بدرخشند.',
    image: '/images/gallery-hall-carpets.jpg',
    gallery: [
      '/images/gallery-hall-carpets.jpg',
      '/images/hero-gallery-hanging.jpg',
      '/images/hero-macro-knots.jpg',
    ],
    dimensions: '۲۰۰ × ۳۰۰ سانتی‌متر',
    materials: 'چله و پرز تمام‌ابریشم طبیعی',
    colors: 'کرم صدفی، طلایی شامپاینی، قهوه‌ای سوخته',
    knotDensity: '۹۰ رج · ابریشم دست‌بافت قم',
    featured: true,
    available: true,
  },
  {
    id: 1,
    plateNumber: 'اثر ۰۲',
    slug: 'tabriz-khatibi-60',
    name: 'تبریز ۶۰ رج خطیبی — سالاری',
    englishName: 'TABRIZ KHATIBI · 60 RAJ',
    region: 'تبریز',
    category: 'تبریز',
    provenanceTag: 'مکتب تبریز · ۶۰ رج چله‌ابریشم',
    description: 'چله‌ابریشم ۶۰ رج با زمینهٔ عاجی و گل‌ابریشم برجسته.',
    poeticNote:
      'قلم‌گیری ظریف، بافت یکدست و تعادل میان کرم عاجی و لاجوردی، این اثر را برای فضاهای رسمی و کلاسیک ماندگار کرده است.',
    image: '/images/15378-6-primary.webp.jpeg',
    gallery: [
      '/images/15378-6-primary.webp.jpeg',
      '/images/15378-5-desktop.jpg',
      '/images/hero-arch-hall.jpg',
    ],
    dimensions: '۲۰۰ × ۳۰۰ سانتی‌متر',
    materials: 'چله ابریشم، کرک مرینوس و گل‌ابریشم',
    colors: 'کرم عاجی، لاجوردی، طلایی مات',
    knotDensity: '۶۰ رج تبریز · گره متقارن',
    featured: true,
    available: true,
  },
  {
    id: 2,
    plateNumber: 'اثر ۰۳',
    slug: 'heriz-tajeri-wool',
    name: 'هریس تاجری — ترنج کوهستانی',
    englishName: 'HERIZ TAJERI · WOOL',
    region: 'هریس',
    category: 'هریس',
    provenanceTag: 'مکتب هریس · پشم دست‌ریس',
    description: 'پشم دست‌ریس بادوام با خطوط هندسی و طیف گرم روناسی.',
    poeticNote:
      'گره‌های مستحکم و هندسهٔ صریح هریس، گرمای اصیلی در کنار چوب، سنگ و مبلمان معاصر پدید می‌آورد.',
    image: '/images/b-70-17c.jpeg',
    gallery: [
      '/images/b-70-17c.jpeg',
      '/images/b-70-17c (1).jpeg',
      '/images/hero-loom-atelier.jpg',
    ],
    dimensions: '۲۵۰ × ۳۵۰ سانتی‌متر',
    materials: 'پشم دست‌ریس آذربایجان و تار پنبه‌ای',
    colors: 'روناسی، کرم گرم، اُخرایی، سرمه‌ای',
    knotDensity: '۳۰ رج · بافت مستحکم',
    featured: true,
    available: true,
  },
  {
    id: 3,
    plateNumber: 'اثر ۰۴',
    slug: 'ardabil-sheikh-safi',
    name: 'اردبیل — نقشهٔ شیخ‌صفی',
    englishName: 'ARDABIL SHEIKH SAFI',
    region: 'اردبیل',
    category: 'اردبیل',
    provenanceTag: 'مکتب اردبیل · کتیبه و ترنج صفوی',
    description: 'بازآفرینی وفادارانهٔ ترنج شانزده‌پر در زمینهٔ لاجوردی عمیق.',
    poeticNote:
      'توازن میان ترنج مرکزی، قندیل‌ها و حاشیهٔ کتیبه‌دار، تمرکز بصری باشکوهی به تالارهای بزرگ می‌بخشد.',
    image: '/images/15378-1-desktop.jpg',
    gallery: [
      '/images/15378-1-desktop.jpg',
      '/images/15378-2-desktop.jpg',
      '/images/hero-arch-hall.jpg',
    ],
    dimensions: '۳۰۰ × ۴۰۰ سانتی‌متر',
    materials: 'چله ابریشم و پرز پشم ظریف دست‌ریس',
    colors: 'سرمه‌ای لاجوردی، طلایی زعفرانی، کرم',
    knotDensity: '۵۰ رج · بافت ریز و متراکم',
    featured: true,
    available: true,
  },
  {
    id: 4,
    plateNumber: 'اثر ۰۵',
    slug: 'sarab-natural-wool',
    name: 'قالیچهٔ سراب — پشم خودرنگ',
    englishName: 'SARAB NATURAL WOOL',
    region: 'سراب',
    category: 'سراب',
    provenanceTag: 'مکتب سراب · الیاف خودرنگ طبیعی',
    description: 'طراحی خلوت در طیف طبیعی شتری، عسلی و کرم.',
    poeticNote:
      'پشم بدون رنگ‌بری با سایه‌روشن‌های طبیعی، انتخابی آرام برای فضاهای مینیمال و روشن است.',
    image: '/images/download (4).jpg',
    gallery: [
      '/images/download (4).jpg',
      '/images/botanical-silk-skeins.jpg',
      '/images/hero-loom-atelier.jpg',
    ],
    dimensions: '۱۵۰ × ۲۵۰ سانتی‌متر',
    materials: 'پشم طبیعی خودرنگ گوسفند و شتر',
    colors: 'کرم، عسلی، شتری، گردویی',
    knotDensity: '۳۵ رج · بافت سنتی متعادل',
    featured: true,
    available: true,
  },
  {
    id: 5,
    plateNumber: 'اثر ۰۶',
    slug: 'azarbaijan-mahi',
    name: 'آذربایجان — نقشهٔ ریزه‌ماهی',
    englishName: 'AZERBAIJAN MAHI',
    region: 'آذربایجان',
    category: 'آذربایجان',
    provenanceTag: 'مکتب آذربایجان · طرح سراسری افشان',
    description: 'نقشهٔ سراسری افشان بدون ترنج مرکزی با رنگرزی گیاهی.',
    poeticNote:
      'تکرار موزون ریزه‌ماهی بدون محدودیت مرکز، آزادی کاملی در چیدمان میز و مبلمان ایجاد می‌کند.',
    image: '/images/Flare Aspect Bordeaux Rug.jpg',
    gallery: [
      '/images/Flare Aspect Bordeaux Rug.jpg',
      '/images/download (6).jpg',
      '/images/hero-macro-knots.jpg',
    ],
    dimensions: '۲۰۰ × ۳۰۰ سانتی‌متر',
    materials: 'پشم مرغوب با رنگرزی گیاهی',
    colors: 'عنابی پخته، کرم شامپاینی، خاکی',
    knotDensity: '۴۵ رج · گره متقارن ترکی',
    featured: false,
    available: true,
  },
];

export const CATEGORIES: WeavingSchool[] = [
  {
    name: 'قم',
    en: 'QOM SILK',
    origin: 'فلات مرکزی · قم',
    artisticStyle: 'تمام‌ابریشم و نگارگری باغ‌بهشت',
    image: '/images/gallery-hall-carpets.jpg',
    text: 'بافت ۹۰ رج تمام‌ابریشم با درخشش زنده و ظرافت نگارگری.',
  },
  {
    name: 'تبریز',
    en: 'TABRIZ',
    origin: 'شمال‌غرب · تبریز',
    artisticStyle: 'قلم‌گیری کلاسیک و گل‌ابریشم',
    image: '/images/15378-5-desktop.jpg',
    text: 'تعادل دقیق رنگ‌ها و برجسته‌کاری ابریشم روی زمینهٔ عاجی.',
  },
  {
    name: 'هریس',
    en: 'HERIZ',
    origin: 'دامنهٔ سبلان · هریس',
    artisticStyle: 'هندسهٔ شکستهٔ کوهستانی',
    image: '/images/b-70-17c.jpeg',
    text: 'پشم دست‌ریس بادوام با ترنج‌های هندسی و رنگ‌های گرم روناسی.',
  },
  {
    name: 'اردبیل',
    en: 'ARDABIL',
    origin: 'دارالارشاد · اردبیل',
    artisticStyle: 'کتیبه‌های تاریخی و ترنج تالاری',
    image: '/images/download (3).jpg',
    text: 'الهام‌گرفته از مکتب صفوی با زمینهٔ لاجوردی و وقار تالاری.',
  },
  {
    name: 'سراب',
    en: 'SARAB',
    origin: 'کوهپایه‌های سراب',
    artisticStyle: 'پشم خودرنگ و مینیمالیسم اصیل',
    image: '/images/download (4).jpg',
    text: 'ترکیب خالص رنگ‌های طبیعی عسلی، شتری و کرم در بافتی آرام.',
  },
  {
    name: 'آذربایجان',
    en: 'AZERBAIJAN',
    origin: 'کارگاه‌های آذربایجان',
    artisticStyle: 'نقوش افشان و ریزه‌ماهی',
    image: '/images/download (6).jpg',
    text: 'بافت موزون سراسری با رنگرزی گیاهی مناسب چیدمان‌های آزاد.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'تشخیص اصالت رنگرزی گیاهی در یک نگاه',
    category: 'شناخت بافت',
    readTime: '۴ دقیقه',
    date: 'پاییز ۱۴۰۵',
    excerpt: 'سه نشانهٔ بصری و عملی برای تشخیص رنگ‌های طبیعی از شیمیایی.',
    body: [
      'مهم‌ترین آزمایش پیش از خرید، کشیدن یک دستمال نخی سفید و کمی مرطوب روی چند بخش پررنگ فرش است؛ رنگ گیاهی اصیل پس از تثبیت نباید روی دستمال پس بدهد.',
      'نشانهٔ دوم، تغییر سایه‌روشن ملایم در یک رنگ واحد است که به آن «ابرش» می‌گویند. در رنگرزی گیاهی با پوست گردو، روناس یا نیل، کلاف‌ها تفاوت‌های جزئی و طبیعی دارند که سطح فرش را زنده نشان می‌دهد.',
      'همچنین با باز کردن پرزهای یک نقطه تا نزدیک ریشهٔ گره می‌توانید یکنواختی نفوذ رنگ را ببینید؛ رنگ‌های شیمیایی ارزان معمولاً فقط سرِ پرز را رنگ می‌کنند و در بن گره کمرنگ‌ترند.',
    ],
    image: '/images/botanical-silk-skeins.jpg',
  },
  {
    id: 2,
    title: 'ترنج مرکزی یا نقشهٔ افشان در معماری خانه',
    category: 'چیدمان و فضا',
    readTime: '۵ دقیقه',
    date: 'مهر ۱۴۰۵',
    excerpt: 'انتخاب تناسب نقشه بر پایهٔ نور، مبلمان و کشیدگی سالن.',
    body: [
      'اگر مبلمان شما به‌صورت دورتادور چیده شده و مرکز سالن باز می‌ماند، فرش‌های لچک‌وترنج مانند تبریز و اردبیل نقطهٔ کانونی بسیار زیبایی در میانهٔ فضا می‌سازند.',
      'اما در فضاهایی که میز ناهارخوری روی فرش قرار می‌گیرد یا از مبل ال استفاده می‌کنید، نقشه‌های سراسری و افشان بدون ترنج مرکزی (مانند طرح ماهی یا گل‌فرنگ) انتخاب منطقی‌تری هستند.',
      'در چیدمان مدرن، بهتر است حداقل پایه‌های جلویی مبل‌ها روی حاشیهٔ فرش قرار بگیرند تا فضای نشیمن یکپارچه و بزرگ‌تر دیده شود.',
    ],
    image: '/images/b-70-17c.jpeg',
  },
  {
    id: 3,
    title: 'مراقبت از قالی تمام‌ابریشم در گذر زمان',
    category: 'نگهداری',
    readTime: '۳ دقیقه',
    date: 'آبان ۱۴۰۵',
    excerpt: 'اصول نورگیری، جاروکشی در جهت خواب پرز و شست‌وشوی تخصصی.',
    body: [
      'برای جارو کشیدن فرش‌های دستباف به‌ویژه تمام‌ابریشم قم، همیشه از سری سادهٔ جاروبرقی (بدون برس چرخان) و در جهت خواب پرزها استفاده کنید تا به گره‌ها و ریشه‌ها فشار نیاید.',
      'نور مستقیم و شدید آفتاب در طولانی‌مدت رنگ یک سمت فرش را کمرنگ‌تر می‌کند؛ بنابراین سالی یک‌بار فرش را ۱۸۰ درجه بچرخانید تا پاخور و نوردهی در دو سمت متعادل بماند.',
      'زیر پایه‌های سنگین مبل یا میز حتماً از پدهای محافظ نمدی استفاده کنید و برای شست‌وشو تنها به کارگاه‌های تخصصی قالیشویی دستباف با آب سرد و شوینده‌های خنثی بسپارید.',
    ],
    image: '/images/gallery-hall-carpets.jpg',
  },
];

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  note?: string;
  href?: string;
  icon: 'location' | 'phone' | 'mail' | 'clock';
  ltr?: boolean;
}

export interface SocialChannel {
  id: string;
  name: string;
  handle: string;
  description: string;
  href: string;
  icon: 'instagram' | 'telegram' | 'whatsapp' | 'link';
  ltr?: boolean;
}

export const CONTACT_ITEMS: ContactItem[] = [
  {
    id: 'address',
    label: 'نشانی گالری',
    value: 'قم، خیابان صفائیه · گالری MAH',
    note: 'بازدید حضوری در قم و تهران با هماهنگی',
    icon: 'location',
  },
  {
    id: 'phone',
    label: 'تماس مستقیم',
    value: '+98 912 345 6789',
    note: 'همه‌روزه از ۱۰ تا ۲۰',
    href: 'tel:+989123456789',
    icon: 'phone',
    ltr: true,
  },
  {
    id: 'email',
    label: 'پست الکترونیک',
    value: 'mah@mahcarpets.com',
    href: 'mailto:mah@mahcarpets.com',
    icon: 'mail',
    ltr: true,
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'whatsapp',
    name: 'واتساپ',
    handle: '+98 912 345 6789',
    description: 'استعلام قیمت و دریافت تصاویر جزئیات اثر',
    href: 'https://wa.me/989123456789',
    icon: 'whatsapp',
    ltr: true,
  },
  {
    id: 'telegram',
    name: 'تلگرام',
    handle: '@mahcarpets',
    description: 'کاتالوگ آثار و گفت‌وگو با کارشناس گالری',
    href: 'https://t.me/mahcarpets',
    icon: 'telegram',
    ltr: true,
  },
  {
    id: 'instagram',
    name: 'اینستاگرام',
    handle: '@mahcarpets',
    description: 'بافت‌های تازه و روایت چیدمان در فضا',
    href: 'https://instagram.com/mahcarpets',
    icon: 'instagram',
    ltr: true,
  },
];