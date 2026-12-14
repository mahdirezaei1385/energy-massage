export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://energymassage.ir"
).replace(/\/$/, "");

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "989105968962";

export const SITE = {
  brandFa: "انرژی ماساژ",
  brandFullFa: "مرکز تخصصی انرژی ماساژ",
  brandEn: "ENERGY MASSAGE",
  tagline: "مرکز تخصصی ماساژ شرق تهران و فیشیال در تهرانپارس",
  defaultTitle:
    "ماساژ شرق تهران | مرکز تخصصی انرژی ماساژ و فیشیال در تهرانپارس",
  defaultDescription:
    "بهترین مرکز تخصصی ماساژ شرق تهران در تهرانپارس (فرجام شرقی)؛ ماساژ ریلکسی، سوئدی، درمانی، دیپ تیشو، تاکسن‌تراپی، سنگ داغ و فیشیال VIP با بخش‌های کاملاً مجزای آقایان و بانوان، روغن‌های ۱۰۰٪ طبیعی اختصاصی و رزرو آنلاین نوبت.",
  yearsExperience: 10,
  hoursText: "همه‌روزه از ۱۲:۰۰ تا ۲۴:۰۰",
  hoursSubtext: "حتی روزهای تعطیل",
  opens: "12:00",
  closes: "23:59",
  address: "تهران، تهرانپارس، فرجام شرقی، بین گلشنی و باغدارنیا، پلاک ۱۵۶",
  shortAddress: "شرق تهران، تهرانپارس، فرجام شرقی، پلاک ۱۵۶",
  neighborhood: "تهرانپارس، شرق تهران",
  city: "تهران",
  country: "IR",
  // پس از ثبت دقیق پین در گوگل‌مپ، مختصات دقیق را اینجا جایگزین کنید
  geo: {
    latitude: 35.7364,
    longitude: 51.5295,
  },
  mapUrls: {
    google:
      "https://www.google.com/maps/search/?api=1&query=35.7364,51.5295",
    neshan:
      "https://neshan.org/maps/places/search/%D8%AA%D9%87%D8%B1%D8%A7%D9%86%D9%BE%D8%A7%D8%B1%D8%B3+%D9%81%D8%B1%D8%AC%D8%A7%D9%85+%D8%B4%D8%B1%D9%82%DB%8C+%D8%A8%DB%8C%D9%86+%DA%AF%D9%84%D8%B4%D9%86%DB%8C+%D9%88+%D8%A8%D8%A7%D8%BA%D8%AF%D8%A7%D8%B1%D9%86%DB%8C%D8%A7",
    balad:
      "https://balad.ir/search?q=%D8%AA%D9%87%D8%B1%D8%A7%D9%86%D9%BE%D8%A7%D8%B1%D8%B3%20%D9%81%D8%B1%D8%AC%D8%A7%D9%85%20%D8%B4%D8%B1%D9%82%DB%8C",
    waze: "https://waze.com/ul?ll=35.7364,51.5295&navigate=yes",
  },
} as const;

/**
 * مسیر تصاویر سایت — تصاویر واقعی سالن، پذیرش، روغن‌ها و تجهیزات بهینه‌سازی و جایگذاری شده‌اند.
 */
export const SITE_IMAGES = {
  logoCustom: "/images/logo.webp" as string | null,
  salonReal: "/images/salon-real.jpg",
  salonReal2: "/images/salon-real-2.jpg",
  heroSanctuary: "/images/relax-room-real.jpg",
  signatureOils: "/images/signature-oils.jpg",
  hotStones: "/images/hot-stones-real.jpg",
  facialCare: "/images/facial-care.jpg",
  tokSen: "/images/tok-sen-real.jpg",
  spaLounge: "/images/reception-real.jpg",
  cuppingReal: "/images/cupping-real.jpg",
  swedishReal: "/images/swedish-massage-editorial.jpg",
  naturalOilsArticle: "/images/natural-oils-article.jpg",
} as const;

export const SALON_GALLERY = [
  {
    src: SITE_IMAGES.spaLounge,
    title: "پذیرش و لابی آرام",
    sub: "تهرانپارس، فرجام شرقی",
    alt: "پذیرش و لابی واقعی مرکز تخصصی انرژی ماساژ در تهرانپارس شرق تهران",
  },
  {
    src: SITE_IMAGES.tokSen,
    title: "اتاق آرامش و تاکسن‌تراپی",
    sub: "نورپردازی شمع و ابزار چوبی اصیل",
    alt: "فضای واقعی اتاق شمع‌کاری شده و ابزار چوبی تاکسن‌تراپی در مرکز انرژی ماساژ",
  },
  {
    src: SITE_IMAGES.heroSanctuary,
    title: "اتاق ریلکسی و تجهیزات",
    sub: "حوله ضدعفونی و روغن طبیعی",
    alt: "اتاق واقعی ماساژ ریلکسی با حوله‌های تمیز و تجهیزات تخصصی در انرژی ماساژ شرق تهران",
  },
  {
    src: SITE_IMAGES.cuppingReal,
    title: "بادکش درمانی گرم و سرد",
    sub: "با لیوان‌های شیشه‌ای استاندارد",
    alt: "اجرای واقعی بادکش گرم شیشه‌ای در اتاق شمع‌کاری شده مرکز انرژی ماساژ",
  },
] as const;

export interface PhoneItem {
  tel: string;
  label: string;
  primary?: boolean;
}

export const PHONES: PhoneItem[] = [
  { tel: "+989127043157", label: "۰۹۱۲ ۷۰۴ ۳۱۵۷", primary: true },
  { tel: "+989105968961", label: "۰۹۱۰ ۵۹۶ ۸۹۶۱" },
  { tel: "+989105968962", label: "۰۹۱۰ ۵۹۶ ۸۹۶۲" },
];

export interface SocialItem {
  id: "instagram" | "whatsapp" | "telegram" | "bale";
  label: string;
  href: string;
  enabled: boolean;
}

export const SOCIALS: SocialItem[] = [
  {
    id: "instagram",
    label: "اینستاگرام",
    href: "https://www.instagram.com/energymasage",
    enabled: true,
  },
  {
    id: "whatsapp",
    label: "واتساپ",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    enabled: true,
  },
  {
    id: "telegram",
    label: "تلگرام",
    href: "https://t.me/arman_njaf_i",
    enabled: true,
  },
  {
    id: "bale",
    label: "بله",
    href: "https://ble.ir/arman_njaf_i",
    enabled: true,
  },
];

export const ACTIVE_SOCIALS = SOCIALS.filter((s) => s.enabled && s.href);

export const MAP_APPS = [
  { id: "google", label: "گوگل‌مپ", href: SITE.mapUrls.google, primary: true },
  { id: "neshan", label: "نشان", href: SITE.mapUrls.neshan, primary: false },
  { id: "balad", label: "بلد", href: SITE.mapUrls.balad, primary: false },
  { id: "waze", label: "ویز (Waze)", href: SITE.mapUrls.waze, primary: false },
] as const;

export const NAV_LINKS = [
  { href: "/#services", id: "services", label: "خدمات و تعرفه‌ها" },
  { href: "/services#facial", id: "facial", label: "فیشیال" },
  { href: "/#oils", id: "oils", label: "روغن‌های اختصاصی" },
  { href: "/massage-east-tehran", id: "east-tehran", label: "ماساژ شرق تهران" },
  { href: "/#about", id: "about", label: "درباره ما" },
  { href: "/blog", id: "articles", label: "مجله و مقالات" },
  { href: "/#faq", id: "faq", label: "سوالات متداول" },
] as const;

export const SECTIONS = [
  {
    id: "women" as const,
    title: "بخش بانوان",
    sub: "ماسور خانم",
    description: "ورودی، اتاق‌ها و تیم کاملاً مجزا با ماسورهای مجرب خانم",
  },
  {
    id: "men" as const,
    title: "بخش آقایان",
    sub: "ماسور آقا",
    description:
      "فضای اختصاصی و آرام با ماسورهای حرفه‌ای و دارای مدرک رسمی آقا",
  },
];

export type SectionId = (typeof SECTIONS)[number]["id"];

export const TIME_SLOTS = [
  "۱۲:۰۰",
  "۱۴:۰۰",
  "۱۶:۰۰",
  "۱۸:۰۰",
  "۲۰:۰۰",
  "۲۲:۰۰",
] as const;

export const STEP_LABELS = [
  "بخش سالن",
  "انتخاب خدمت",
  "روز و ساعت",
  "اطلاعات شما",
] as const;

export const TRUST_BADGES = [
  { icon: "clock", label: "۱۰ سال تجربه تخصصی" },
  { icon: "award", label: "مدرک فدراسیون جهانی" },
  { icon: "globe", label: "مدارک بین‌المللی معتبر" },
  { icon: "badge", label: "گواهی رسمی فنی و حرفه‌ای" },
] as const;

export const CREDENTIALS = [
  {
    icon: "award",
    title: "فدراسیون جهانی ماساژ",
    sub: "مدرک رسمی فدراسیون",
  },
  {
    icon: "globe",
    title: "مدارک بین‌المللی",
    sub: "گواهی‌های معتبر جهانی",
  },
  {
    icon: "badge",
    title: "فنی و حرفه‌ای",
    sub: "گواهی رسمی دولتی",
  },
] as const;

export const EAST_TEHRAN_AREAS = [
  {
    name: "تهرانپارس (غربی و شرقی)",
    detail: "دسترسی پیاده و ۵ دقیقه‌ای از فلکه اول، دوم و سوم تهرانپارس",
  },
  {
    name: "فرجام و رسالت",
    detail:
      "واقع در خیابان فرجام شرقی؛ دسترسی مستقیم از بزرگراه رسالت و مترو سرسبز",
  },
  {
    name: "نارمک و هفت‌حوض",
    detail: "تنها ۱۰ دقیقه فاصله از میدان نبوت (هفت‌حوض) و خیابان گلبرگ",
  },
  {
    name: "حکیمیه و قنات‌کوثر",
    detail: "دسترسی سریع از بلوار بهار، بزرگراه بابایی و بلوار پروین",
  },
  {
    name: "هروی و شمس‌آباد",
    detail: "دسترسی راحت از بزرگراه صیاد شیرازی و زین‌الدین به شرق تهران",
  },
  {
    name: "تهران‌نو، پیروزی و دردشت",
    detail: "دسترسی آسان از بزرگراه باقری و دماوند به فرجام شرقی",
  },
] as const;
