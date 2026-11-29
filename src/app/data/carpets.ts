export interface Carpet {
  id: number;
  slug: string;
  name: string;
  englishName: string;
  region: string;
  category: string;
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

export interface ExhibitionSlide {
  id: number;
  numeral: string;
  kicker: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
}

export interface WeavingChapter {
  id: string;
  numeral: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  figureCaption: string;
}

export interface WeavingSchool {
  name: string;
  en: string;
  image: string;
  text: string;
  character: string;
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

export const EXHIBITION_SLIDES: ExhibitionSlide[] = [
  {
    id: 1,
    numeral: '۰۱',
    kicker: 'گالری تخصصی قالی دستباف · قم و تهران',
    title: 'اصالتِ دستباف ایرانی، از کارگاهِ استادکار تا خانهٔ شما',
    subtitle:
      'گزینشی دقیق از فرش‌های تمام‌ابریشم قم، تبریز و دستبافت‌های اصیل ایران با شناسنامهٔ کامل بافت و ضمانت اصالت.',
    caption: 'کارگاه بافت · گره‌زنی دستی بر چلهٔ ابریشم',
    image: '/images/weaving-loom-hands.jpg',
  },
  {
    id: 2,
    numeral: '۰۲',
    kicker: 'الیاف طبیعی و رنگرزی سنتی',
    title: 'رنگ‌های ثابت از عصارهٔ روناس، نیل و پوست گردو',
    subtitle:
      'پشم دست‌ریس و ابریشم خالص بدون رنگ‌های شیمیایی، با لطافت و درخششی که با گذشت زمان پخته‌تر می‌شود.',
    caption: 'کلاف‌های ابریشم و پشم · رنگرزی گیاهی',
    image: '/images/botanical-silk-skeins.jpg',
  },
  {
    id: 3,
    numeral: '۰۳',
    kicker: 'مجموعهٔ کلکسیونی و تالاری',
    title: 'نقشه‌های اصیل لچک‌وترنج، افشان و شاه‌عباسی',
    subtitle:
      'تناسب دقیق رنگ و رج‌شمار بالا، انتخاب‌شده برای هماهنگی با فضاهای کلاسیک و معماری معاصر.',
    caption: 'فرش دستباف کلکسیونی · طرح لچک‌وترنج',
    image: '/images/15378-1-desktop.jpg',
  },
  {
    id: 4,
    numeral: '۰۴',
    kicker: 'فرش‌های امضادار و کارگاهی',
    title: 'کنترل کیفی کامل بافت، شیرازه و ریشه پیش از عرضه',
    subtitle:
      'هر تخته فرش از نظر یکنواختی پشت‌کار، سلامت گره‌ها و ثبات رنگ توسط کارشناسان گالری بررسی می‌شود.',
    caption: 'جزئیات کتیبه و ظرافت بافت کارگاهی',
    image: '/images/15378-5-desktop.jpg',
  },
  {
    id: 5,
    numeral: '۰۵',
    kicker: 'مشاورهٔ چیدمان و بازدید حضوری',
    title: 'انتخابی مطمئن با امکان بررسی رنگ و ابعاد در فضای خانه',
    subtitle:
      'مشاورهٔ تخصصی برای انتخاب فرش متناسب با نور، ابعاد مبلمان و رنگ‌بندی منزل یا پروژهٔ معماری شما.',
    caption: 'تالار نمایش آثار منتخب گالری MAH',
    image: '/images/gallery-hall-carpets.jpg',
  },
];

export const WEAVING_CHAPTERS: WeavingChapter[] = [
  {
    id: 'fibers',
    numeral: '۰۱',
    title: 'الیاف طبیعی و رنگرزی مطمئن',
    summary: 'استفاده از ابریشم طبیعی قم و پشم دست‌ریس با رنگ‌های گیاهی ثابت.',
    detail:
      'پیش از عرضهٔ هر فرش، اصالت ابریشم، لطافت پرز و ثبات رنگ‌ها بررسی می‌شود تا در برابر شست‌وشوی اصولی و نور طبیعی هیچ تغییر ناخواسته‌ای ایجاد نشود.',
    image: '/images/botanical-silk-skeins.jpg',
    figureCaption: 'کلاف‌های ابریشم و پشم طبیعی رنگرزی‌شده با عصاره‌های گیاهی.',
  },
  {
    id: 'knots',
    numeral: '۰۲',
    title: 'یکدستی گره و سلامت بافت',
    summary: 'کنترل دقیق رج‌شمار، توازن نقشه و استحکام شیرازه و ریشه‌ها.',
    detail:
      'یکنواختی پودکشی و تراکم گره در پشت فرش معیار اصلی کیفیت است. تمامی آثار گالری از نظر تقارن نقشه، کج‌نشدن بافت و سلامت لبه‌ها تایید شده‌اند.',
    image: '/images/weaving-loom-hands.jpg',
    figureCaption: 'بافت دستی بر دار چوبی با چله‌کشی منظم ابریشم.',
  },
  {
    id: 'patina',
    numeral: '۰۳',
    title: 'شناسنامهٔ فنی و مشاورهٔ چیدمان',
    summary: 'ارائهٔ مشخصات واقعی بافت همراه با راهنمای انتخاب ابعاد مناسب فضا.',
    detail:
      'هر اثر با شناسنامهٔ کامل مکتب، ابعاد دقیق، نوع گره و جنس الیاف معرفی می‌شود و کارشناسان ما برای تطبیق فرش با نور و مبلمان منزل در کنار شما هستند.',
    image: '/images/15378-6-primary.webp.jpeg',
    figureCaption: 'نمای نزدیک از بافت متراکم ۶۰ رج و ظرافت پرداخت نهایی.',
  },
];

export const CARPETS: Carpet[] = [
  {
    id: 6,
    slug: 'qom-pure-silk',
    name: 'تمام‌ابریشم قم — طرح محرابی باغ‌بهشت',
    englishName: 'QOM PURE SILK · 90 RAJ',
    region: 'قم',
    category: 'قم',
    description: 'فرش تمام‌ابریشم با بازی رنگ کرم، صدفی و طلایی؛ بافت ریز ۹۰ رج و درخشش ابریشم خالص.',
    poeticNote:
      'خواب لطیف ابریشم طبیعی در این اثر باعث می‌شود بسته به جهت نور روز و زاویهٔ دید، سایه‌روشن‌های کرم و طلایی به‌صورت زنده تغییر کنند.',
    image: '/images/gallery-hall-carpets.jpg',
    gallery: ['/images/gallery-hall-carpets.jpg'],
    dimensions: '۲۰۰ × ۳۰۰ سانتی‌متر (۶ متری)',
    materials: 'چله و پرز تمام‌ابریشم طبیعی',
    colors: 'کرم صدفی، طلایی شامپاینی، قهوه‌ای سوخته',
    knotDensity: '۹۰ رج · ابریشم دست‌بافت قم',
    featured: true,
    available: true,
  },
  {
    id: 1,
    slug: 'tabriz-khatibi-60',
    name: 'تبریز ۶۰ رج خطیبی — طرح سالاری',
    englishName: 'TABRIZ KHATIBI · 60 RAJ',
    region: 'تبریز',
    category: 'تبریز',
    description: 'فرش ۶۰ رج چله‌ابریشم با زمینهٔ روشن و گل‌ابریشم‌های برجسته، مناسب پذیرایی و فضاهای رسمی.',
    poeticNote:
      'بافت یکدست در تمامی بخش‌ها، پرداخت دقیق و ترکیب متعادل کرم، لاجوردی و طلایی، این کار را به گزینه‌ای ماندگار برای دکوراسیون کلاسیک و مدرن تبدیل کرده است.',
    image: '/images/15378-6-primary.webp.jpeg',
    gallery: ['/images/15378-6-primary.webp.jpeg'],
    dimensions: '۲۰۰ × ۳۰۰ سانتی‌متر (۶ متری)',
    materials: 'چله ابریشم، پرز کرک مرینوس و گل‌ابریشم',
    colors: 'کرم عاجی، لاجوردی، طلایی مات',
    knotDensity: '۶۰ رج تبریز · گره متقارن',
    featured: true,
    available: true,
  },
  {
    id: 2,
    slug: 'heriz-tajeri-wool',
    name: 'هریس تاجری — طرح ترنج کوهستانی',
    englishName: 'HERIZ TAJERI · WOOL',
    region: 'هریس',
    category: 'هریس',
    description: 'بافت پرگوشت و بسیار بادوام با پشم دست‌ریس و رنگ‌های گرم روناسی، مناسب نشیمن‌های پرتردد.',
    poeticNote:
      'فرش هریس به‌دلیل پشم مرغوب و گره‌های مستحکم، عمر طولانی دارد و خطوط هندسی آن با مبلمان چوبی، چرمی و فضاهای امروزی به‌راحتی هماهنگ می‌شود.',
    image: '/images/b-70-17c.jpeg',
    gallery: ['/images/b-70-17c.jpeg'],
    dimensions: '۲۵۰ × ۳۵۰ سانتی‌متر (۹ متری)',
    materials: 'پشم دست‌ریس آذربایجان و تار پنبه‌ای',
    colors: 'روناسی، کرم گرم، اُخرایی و سرمه‌ای',
    knotDensity: '۳۰ رج · بافت مستحکم و پاخور عالی',
    featured: true,
    available: true,
  },
  {
    id: 3,
    slug: 'ardabil-sheikh-safi',
    name: 'اردبیل — طرح تاریخی شیخ‌صفی',
    englishName: 'ARDABIL SHEIKH SAFI',
    region: 'اردبیل',
    category: 'اردبیل',
    description: 'بازآفرینی وفادارانهٔ طرح مشهور اردبیل با ترنج شانزده‌پر و زمینهٔ سرمه‌ای عمیق در قوارهٔ بزرگ.',
    poeticNote:
      'تعادل دقیق میان مرکز ترنج، قندیل‌ها و حاشیهٔ کتیبه‌دار باعث می‌شود در سالن‌های بزرگ، تمرکز بصری و وقار چشم‌گیری ایجاد کند.',
    image: '/images/15378-1-desktop.jpg',
    gallery: ['/images/15378-1-desktop.jpg'],
    dimensions: '۳۰۰ × ۴۰۰ سانتی‌متر (۱۲ متری)',
    materials: 'چله ابریشم و پرز پشم ظریف دست‌ریس',
    colors: 'سرمه‌ای لاجوردی، طلایی زعفرانی و کرم',
    knotDensity: '۵۰ رج · بافت ریز و متراکم',
    featured: true,
    available: true,
  },
  {
    id: 4,
    slug: 'sarab-natural-wool',
    name: 'قالیچهٔ سراب — طرح پشم خودرنگ',
    englishName: 'SARAB NATURAL WOOL',
    region: 'سراب',
    category: 'سراب',
    description: 'طراحی خلوت با رنگ‌های طبیعی شتری و کرم، ایده‌آل برای اتاق کار، راهرو و فضاهای مینیمال.',
    poeticNote:
      'استفاده از پشم بدون رنگ‌بری در طیف‌های عسلی و گردویی، گرمای طبیعی دلنشینی در کنار سنگ روشن و کف‌پوش چوبی ایجاد می‌کند.',
    image: '/images/download (4).jpg',
    gallery: ['/images/download (4).jpg'],
    dimensions: '۱۵۰ × ۲۵۰ سانتی‌متر (۴ متری)',
    materials: 'پشم طبیعی خودرنگ گوسفند و شتر',
    colors: 'کرم، عسلی، شتری و قهوه‌ای گردویی',
    knotDensity: '۳۵ رج · بافت سنتی متعادل',
    featured: true,
    available: true,
  },
  {
    id: 5,
    slug: 'azarbaijan-mahi',
    name: 'آذربایجان — نقشهٔ سراسری ریزه‌ماهی',
    englishName: 'AZERBAIJAN MAHI',
    region: 'آذربایجان',
    category: 'آذربایجان',
    description: 'طرح افشان و سراسری بدون ترنج مرکزی؛ گزینه‌ای کاربردی برای زیر میز ناهارخوری و مبلمان ال.',
    poeticNote:
      'نبود ترنج متمرکز در وسط این نقشه اجازه می‌دهد میز و صندلی‌ها را آزادانه بچینید، بی‌آن‌که تقارن طرح فرش برهم بخورد.',
    image: '/images/Flare Aspect Bordeaux Rug.jpg',
    gallery: ['/images/Flare Aspect Bordeaux Rug.jpg'],
    dimensions: '۲۰۰ × ۳۰۰ سانتی‌متر (۶ متری)',
    materials: 'پشم مرغوب با رنگرزی گیاهی',
    colors: 'عنابی پخته، کرم شامپاینی و خاکی',
    knotDensity: '۴۵ رج · گره متقارن ترکی',
    featured: false,
    available: true,
  },
];

export const CATEGORIES: WeavingSchool[] = [
  {
    name: 'قم',
    en: 'QOM SILK',
    image: '/images/gallery-hall-carpets.jpg',
    text: 'پایتخت بافت تمام‌ابریشم با رج‌شمار بالا و درخشش منحصربه‌فرد',
    character: 'تمام‌ابریشم · ۸۰ تا ۱۰۰ رج',
  },
  {
    name: 'تبریز',
    en: 'TABRIZ',
    image: '/images/15378-5-desktop.jpg',
    text: 'ظرافت قلم‌گیری، گل‌ابریشم برجسته و تعادل دقیق رنگ‌ها',
    character: 'کرک و ابریشم · ۵۰ تا ۷۰ رج',
  },
  {
    name: 'هریس',
    en: 'HERIZ',
    image: '/images/b-70-17c.jpeg',
    text: 'بافت مستحکم و بادوام با نقوش هندسی و پشم دست‌ریس',
    character: 'پشم دست‌ریس · دوام بالا',
  },
  {
    name: 'اردبیل',
    en: 'ARDABIL',
    image: '/images/download (3).jpg',
    text: 'طرح‌های تاریخی شیخ‌صفی با زمینهٔ عمیق و حاشیه‌های کتیبه‌دار',
    character: 'طرح‌های تالاری و کلکسیونی',
  },
  {
    name: 'سراب',
    en: 'SARAB',
    image: '/images/download (4).jpg',
    text: 'رنگ‌های خودرنگ پشم و شتر در طیف‌های گرم کرم و عسلی',
    character: 'خودرنگ طبیعی · مینیمال',
  },
  {
    name: 'آذربایجان',
    en: 'AZERBAIJAN',
    image: '/images/download (6).jpg',
    text: 'تنوع نقشه‌های ماهی و افشان با رنگرزی اصیل گیاهی',
    character: 'نقوش سراسری و کاربردی',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'چگونه ثبات رنگ و طبیعی‌بودن رنگرزی فرش را تشخیص دهیم؟',
    category: 'راهنمای خرید',
    readTime: '۴ دقیقه خواندن',
    date: 'پاییز ۱۴۰۵',
    excerpt:
      'سه نشانهٔ ساده و عملی برای تشخیص رنگ‌های گیاهی اصیل از رنگ‌های شیمیایی پیش از خرید فرش دستباف.',
    body: [
      'مهم‌ترین آزمایش پیش از خرید، کشیدن یک دستمال نخی سفید و کمی مرطوب روی چند بخش پررنگ فرش است؛ رنگ گیاهی اصیل پس از تثبیت نباید روی دستمال پس بدهد.',
      'نشانهٔ دوم، تغییر سایه‌روشن ملایم در یک رنگ واحد است که به آن «ابرش» می‌گویند. در رنگرزی گیاهی با پوست گردو، روناس یا نیل، کلاف‌ها تفاوت‌های جزئی و طبیعی دارند که سطح فرش را زنده نشان می‌دهد.',
      'همچنین با باز کردن پرزهای یک نقطه تا نزدیک ریشهٔ گره می‌توانید یکنواختی نفوذ رنگ را ببینید؛ رنگ‌های شیمیایی ارزان معمولاً فقط سرِ پرز را رنگ می‌کنند و در بن گره کمرنگ‌ترند.',
    ],
    image: '/images/botanical-silk-skeins.jpg',
  },
  {
    id: 2,
    title: 'ترنج مرکزی یا نقشهٔ افشان؛ کدام برای چیدمان خانه مناسب‌تر است؟',
    category: 'طراحی داخلی',
    readTime: '۵ دقیقه خواندن',
    date: 'مهر ۱۴۰۵',
    excerpt:
      'انتخاب میان فرش‌های لچک‌وترنج و طرح‌های سراسری بر اساس جای‌گذاری مبلمان، میز ناهارخوری و مساحت سالن.',
    body: [
      'اگر مبلمان شما به‌صورت دورتادور چیده شده و مرکز سالن باز می‌ماند، فرش‌های لچک‌وترنج مانند تبریز و اردبیل نقطهٔ کانونی بسیار زیبایی در میانهٔ فضا می‌سازند.',
      'اما در فضاهایی که میز ناهارخوری روی فرش قرار می‌گیرد یا از مبل ال استفاده می‌کنید، نقشه‌های سراسری و افشان بدون ترنج مرکزی (مانند طرح ماهی یا گل‌فرنگ) انتخاب منطقی‌تری هستند.',
      'در چیدمان مدرن، بهتر است حداقل پایه‌های جلویی مبل‌ها روی حاشیهٔ فرش قرار بگیرند تا فضای نشیمن یکپارچه و بزرگ‌تر دیده شود.',
    ],
    image: '/images/b-70-17c.jpeg',
  },
  {
    id: 3,
    title: 'اصول نگهداری صحیح از فرش تمام‌ابریشم و پشمی در منزل',
    category: 'نگهداری و مراقبت',
    readTime: '۳ دقیقه خواندن',
    date: 'آبان ۱۴۰۵',
    excerpt:
      'نکات کاربردی دربارهٔ جهت جاروکشی، نور خورشید، چرخاندن سالانه و شست‌وشوی تخصصی فرش‌های ارزشمند.',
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
    label: 'آدرس گالری و کارگاه',
    value: 'قم، خیابان صفائیه · نمایشگاه مرکزی گالری MAH',
    note: 'امکان بازدید حضوری در قم و تهران با هماهنگی قبلی',
    icon: 'location',
  },
  {
    id: 'phone',
    label: 'شماره تماس مستقیم',
    value: '+98 912 345 6789',
    note: 'پاسخ‌گویی و مشاوره همه‌روزه از ۱۰ تا ۲۰',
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
    name: 'واتساپ گالری',
    handle: '+98 912 345 6789',
    description: 'استعلام فوری قیمت، دریافت عکس‌های باکیفیت و مشاورهٔ چیدمان',
    href: 'https://wa.me/989123456789',
    icon: 'whatsapp',
    ltr: true,
  },
  {
    id: 'telegram',
    name: 'تلگرام گالری MAH',
    handle: '@mahcarpets',
    description: 'ارتباط مستقیم با کارشناس و مشاهدهٔ کاتالوگ کامل آثار',
    href: 'https://t.me/mahcarpets',
    icon: 'telegram',
    ltr: true,
  },
  {
    id: 'instagram',
    name: 'اینستاگرام',
    handle: '@mahcarpets',
    description: 'تماشای بافت‌های تازه، جزئیات ابریشم و نمونه‌های نصب‌شده در منازل',
    href: 'https://instagram.com/mahcarpets',
    icon: 'instagram',
    ltr: true,
  },
];