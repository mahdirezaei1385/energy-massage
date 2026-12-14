"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  LayoutGrid,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { SITE, SITE_IMAGES, TRUST_BADGES } from "@/data/site";
import { BrandLogo, TrustIcon } from "./Icons";

interface VariantMeta {
  id: number;
  badge: string;
  title: string;
  summary: string;
  photoNote: string;
}

const VARIANTS: VariantMeta[] = [
  {
    id: 1,
    badge: "نسخه فعلی",
    title: "۱. نسخه فعلی سایت (مبنای مقایسه)",
    summary:
      "دقیقاً همان وضعیت فعلی روی سایت (با پاراگراف ۳ خطی و لایه تیره فعلی) برای مقایسه مستقیم.",
    photoNote: "مبنا برای سنجش میزان وضوح ۹ نسخه دیگر",
  },
  {
    id: 2,
    badge: "درخواستی شما",
    title: "۲. همان نسخه ۱ ولی با عکس پس‌زمینه واضح‌تر و متن خوانا",
    summary:
      "دقیقاً چیدمان نسخه فعلی (با حفظ پاراگراف ۳ خطی)، اما تاریکی اضافی پس‌زمینه برداشته شده تا تخت و شمع‌ها مشخص باشند و پشت متن‌ها سایه و کنتراست تمیز حفظ شده.",
    photoNote: "حفظ کامل ساختار فعلی + وضوح بسیار بهتر عکس پشت",
  },
  {
    id: 3,
    badge: "خلوت + شفاف",
    title: "۳. مثل نسخه فعلی ولی بدون پاراگراف ۳ خطی + عکس شفاف",
    summary:
      "پاراگراف ۳ خطی تکراری حذف شده تا وسط صفحه باز شود، عکس سالن کاملاً واضح باشد و فقط پشت تیتر یک هاله نرم تیره برای خوانایی کامل بنشیند.",
    photoNote: "تعادل عالی بین وضوح عکس و ساختار فعلی",
  },
  {
    id: 4,
    badge: "شیشه‌ای شناور",
    title: "۴. عکس تمام‌صفحه شفاف + کارت شیشه‌ای شناور پایین",
    summary:
      "نیمه بالای صفحه کاملاً باز و واضح روی فضای شمع‌کاری‌شده و تخت؛ تمام تیتر، دکمه‌ها و نشان‌های اعتبار داخل یک کارت شیشه‌ای تیره شناور در نیمه پایین.",
    photoNote: "حس اپلیکیشن لوکس + خوانایی ۱۰۰٪ داخل کارت",
  },
  {
    id: 5,
    badge: "پنجره تنفس باز",
    title: "۵. تیتر بالا + وسط کاملاً خالی روی تخت و شمع + دکمه‌ها پایین",
    summary:
      "تیتر کاملاً خوانا در بالا، وسط صفحه کاملاً خالی تا تخت ماساژ و دیوار شمع‌کاری بدون هیچ مانعی دیده شود، و دکمه‌های رزرو در پایین در دسترس انگشت شست.",
    photoNote: "نمایش بی‌واسطه تخت و شمع‌ها در مرکز صفحه",
  },
  {
    id: 6,
    badge: "فوق‌مینیمال",
    title: "۶. فوق‌مینیمال لوکس (سبک Six Senses)",
    summary:
      "حذف کامل باکس‌های ۲×۲ شلوغ پایین؛ بیش از نیمی از صفحه کاملاً آزاد روی عکس شفاف سالن، و در پایین فقط تیتر، دکمه طلایی و یک خط کوتاه اعتبار.",
    photoNote: "آرام‌ترین، خلوت‌ترین و لوکس‌ترین فضای ممکن",
  },
  {
    id: 7,
    badge: "ادیتوریال راست‌چین",
    title: "۷. ادیتوریال راست‌چین با خط طلایی عمودی و سایه جانبی",
    summary:
      "سبک مجلات لوکس و Aman: سایه هوشمند بیشتر سمت راست (پشت تیتر) می‌نشیند و سمت چپ و پایین عکس بازتر می‌ماند؛ همراه با نوار عمودی طلایی کنار تیتر.",
    photoNote: "چیدمان مدرن راست‌به‌چپ فارسی + نور گرم دیوار شمع",
  },
  {
    id: 8,
    badge: "قاب طلایی بوتیک",
    title: "۸. قاب خط‌طلایی بوتیک روی عکس تمام‌صفحه (سبک هتل ۵ ستاره)",
    summary:
      "عکس تمام‌صفحه شفاف داخل یک کادر بسیار ظریف خط‌طلایی؛ تیتر در بالا، نمای کاملاً باز تخت و دیوار شمع در وسط، و دکمه‌ها با چیدمان فشرده در پایین قاب.",
    photoNote: "وقار بوتیک لوکس + وضوح کامل مرکز تصویر",
  },
  {
    id: 9,
    badge: "نمای حداکثری عکس",
    title: "۹. پنجره باز حداکثری با دکمه‌های فشرده و تک‌نوار اعتبار",
    summary:
      "بخش پایین تا حد ممکن فشرده شده (دکمه طلایی + نوار دوتایی خدمات و ساعت کاری) تا حدود ۶۰٪ از کل ارتفاع گوشی به نمایش واضح تخت و شمع‌ها اختصاص یابد.",
    photoNote: "بیشترین فضای دید از عکس واقعی + دسترسی سریع",
  },
  {
    id: 10,
    badge: "شیت مخملی iOS",
    title: "۱۰. نیمه بالای کاملاً باز + شیت مخملی خمیده iOS در پایین",
    summary:
      "نیمه بالا کاملاً شفاف روی دیوار شمع‌کاری و تخت؛ از پایین صفحه یک شیت تیره مخملی با لبه خمیده و حاشیه طلایی (سبک نیتیو iOS) بالا می‌آید و تمام متن‌ها را فوق‌خوانا نگه می‌دارد.",
    photoNote: "جداسازی طبیعی و فوق‌لوکس بدون تداخل متن روی عکس",
  },
];

function MockHeader({
  transparent = true,
}: {
  transparent?: boolean;
}) {
  return (
    <div
      className={`relative z-20 flex h-14 items-center justify-between px-4 ${
        transparent
          ? "bg-gradient-to-b from-[#0E1C11]/75 to-transparent"
          : "border-b border-white/[0.08] bg-[#142618]/50 backdrop-blur-md"
      }`}
    >
      <div className="flex items-center gap-2">
        <BrandLogo size="h-8 w-8" />
        <div className="text-right">
          <span className="block text-[13px] font-black leading-4 text-[#F8F6F1]">
            {SITE.brandFa}
          </span>
          <span
            dir="ltr"
            className="block text-[6.5px] font-bold tracking-[0.26em] text-[#C2A477]"
          >
            {SITE.brandEn}
          </span>
        </div>
      </div>
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#142618]/45 text-[#F8F6F1] backdrop-blur-sm">
        <Menu size={15} />
      </span>
    </div>
  );
}

function TrustGrid2x2({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 gap-1.5 rounded-2xl border border-white/12 bg-[#122316]/72 backdrop-blur-md ${
        compact ? "p-2" : "p-2.5"
      }`}
    >
      {TRUST_BADGES.map((t) => (
        <div
          key={t.label}
          className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-2 py-1.5"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C2A477]/15 text-[#C2A477] ring-1 ring-[#C2A477]/30">
            <TrustIcon name={t.icon} size={13} />
          </span>
          <span className="text-right text-[10px] font-bold leading-3.5 text-[#F8F6F1]/92">
            {t.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function WaveBottom() {
  return (
    <svg
      viewBox="0 0 1440 70"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-[-1px] left-0 z-20 h-[20px] w-full text-[#F8F6F1]"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M0 70 L0 38 C 220 66 470 8 720 24 C 970 40 1220 62 1440 26 L1440 70 Z"
      />
    </svg>
  );
}

function HeroVariantScreen({
  variantId,
  rating,
  fullScreen = false,
}: {
  variantId: number;
  rating: string;
  fullScreen?: boolean;
}) {
  const containerH = fullScreen ? "min-h-[100svh] pb-24" : "h-[780px]";

  // 1) نسخه فعلی (مبنای مقایسه)
  if (variantId === 1) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای سالن انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_24%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 92% 46% at 50% 42%, rgba(12,24,15,0.68) 0%, rgba(12,24,15,0.18) 100%), linear-gradient(180deg, rgba(12,24,15,0.82) 0%, rgba(14,28,17,0.52) 22%, rgba(16,32,20,0.78) 48%, rgba(20,38,24,0.96) 72%, #142618 90%)",
            }}
          />
        </div>
        <MockHeader transparent={false} />
        <div className="relative z-10 flex flex-1 flex-col justify-center px-4 pb-8 pt-2 text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2A477]/35 bg-[#142618]/65 px-3 py-1 text-[10px] font-bold text-[#EFECE4] backdrop-blur-md">
              <Sparkles size={11} className="text-[#C2A477]" />
              تهرانپارس (فرجام شرقی) • بخش‌های کاملاً مجزای آقایان و بانوان
            </span>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#142618]/65 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
              <span className="inline-flex items-center gap-1">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>{" "}
                از ۵
              </span>
              <span className="h-3 w-[1px] bg-white/25" />
              <span className="inline-flex items-center gap-1">
                <Clock size={10} className="text-[#C2A477]" />
                همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰
              </span>
            </div>
          </div>

          <h1 className="mt-4 text-[20px] font-black leading-[1.68] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
            <span className="block">
              مرکز تخصصی{" "}
              <span className="text-[#E5CCA0]">ماساژ شرق تهران</span>؛
            </span>
            <span className="mt-0.5 block whitespace-nowrap">
              بازگشت به آرامش عمیق و تعادل بدن
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-[330px] text-[12px] font-medium leading-[1.95] text-[#F8F6F1] [text-shadow:0_1px_10px_rgba(0,0,0,0.8)]">
            <strong>انرژی ماساژ</strong> در تهرانپارس؛ ۱۰ سال تجربه تخصصی با
            مدارک بین‌المللی و روغن‌های ۱۰۰٪ طبیعی اختصاصی برای ماساژ درمانی،
            ریلکسی، سوئدی، تاکسن‌تراپی، سنگ داغ و فیشیال.
          </p>

          <div className="mx-auto mt-5 flex w-full max-w-[330px] flex-col gap-2">
            <span className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13px] font-black text-[#142618] shadow-lg">
              <CalendarDays size={15} />
              رزرو آنلاین نوبت
            </span>
            <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#C2A477]/40 bg-[#142618]/75 text-[12px] font-bold text-[#F8F6F1] backdrop-blur-md">
              مشاهده لیست خدمات و قیمت‌ها
              <ChevronLeft size={14} />
            </span>
          </div>

          <p className="mt-3 flex items-center justify-center gap-1 text-[9.5px] text-[#F8F6F1]/75">
            <ShieldCheck size={12} className="text-[#C2A477]" />
            رزرو بدون پیش‌پرداخت؛ تسویه کامل پس از جلسه در سالن انجام می‌شود.
          </p>

          <div className="mt-5">
            <TrustGrid2x2 compact />
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 2) درخواستی کاربر: دقیقاً همان نسخه ۱ با پاراگراف ۳ خطی ولی تصویر زمینه واضح‌تر و خوانایی بالا
  if (variantId === 2) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای سالن انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_26%]"
          />
          {/* گرادینت سبک‌تر روی بالا و میانه تا تخت و شمع‌ها واضح دیده شوند، همراه با هاله نرم پشت متن */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 90% 34% at 50% 42%, rgba(10,20,12,0.56) 0%, rgba(10,20,12,0.06) 100%), linear-gradient(180deg, rgba(12,24,15,0.62) 0%, rgba(14,28,17,0.18) 20%, rgba(14,28,17,0.38) 46%, rgba(18,35,22,0.82) 74%, #142618 94%)",
            }}
          />
        </div>
        <MockHeader transparent />
        <div className="relative z-10 flex flex-1 flex-col justify-center px-4 pb-8 pt-2 text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2A477]/45 bg-[#122416]/78 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] shadow-sm backdrop-blur-md">
              <Sparkles size={11} className="text-[#C2A477]" />
              تهرانپارس (فرجام شرقی) • بخش‌های کاملاً مجزای آقایان و بانوان
            </span>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#122416]/75 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
              <span className="inline-flex items-center gap-1">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>{" "}
                از ۵
              </span>
              <span className="h-3 w-[1px] bg-white/25" />
              <span className="inline-flex items-center gap-1">
                <Clock size={10} className="text-[#C2A477]" />
                همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰
              </span>
            </div>
          </div>

          <h1 className="mt-4 text-[20.5px] font-black leading-[1.68] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,0.9)]">
            <span className="block">
              مرکز تخصصی{" "}
              <span className="text-[#EED6AB]">ماساژ شرق تهران</span>؛
            </span>
            <span className="mt-0.5 block whitespace-nowrap">
              بازگشت به آرامش عمیق و تعادل بدن
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-[332px] rounded-2xl bg-[#102014]/45 px-3 py-2 text-[12px] font-semibold leading-[1.95] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.95)] backdrop-blur-[2px]">
            <strong>انرژی ماساژ</strong> در تهرانپارس؛ ۱۰ سال تجربه تخصصی با
            مدارک بین‌المللی و روغن‌های ۱۰۰٪ طبیعی اختصاصی برای ماساژ درمانی،
            ریلکسی، سوئدی، تاکسن‌تراپی، سنگ داغ و فیشیال.
          </p>

          <div className="mx-auto mt-4 flex w-full max-w-[330px] flex-col gap-2">
            <span className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13px] font-black text-[#142618] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.7)]">
              <CalendarDays size={15} />
              رزرو آنلاین نوبت
            </span>
            <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#C2A477]/45 bg-[#122416]/82 text-[12px] font-bold text-[#F8F6F1] backdrop-blur-md">
              مشاهده لیست خدمات و قیمت‌ها
              <ChevronLeft size={14} />
            </span>
          </div>

          <p className="mt-2.5 flex items-center justify-center gap-1 text-[9.5px] font-medium text-[#F8F6F1]/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
            <ShieldCheck size={12} className="text-[#C2A477]" />
            رزرو بدون پیش‌پرداخت؛ تسویه کامل پس از جلسه در سالن انجام می‌شود.
          </p>

          <div className="mt-4">
            <TrustGrid2x2 compact />
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 3) نسخه فعلی بدون پاراگراف ۳ خطی تکراری + عکس شفاف‌تر + هاله نرم پشت تیتر
  if (variantId === 3) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای سالن انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_30%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.68) 0%, rgba(14,28,17,0.18) 24%, rgba(14,28,17,0.28) 48%, rgba(18,35,22,0.88) 72%, #142618 92%)",
            }}
          />
        </div>
        <MockHeader transparent />
        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-8 pt-3 text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2A477]/45 bg-[#142618]/75 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] shadow-md backdrop-blur-md">
              <Sparkles size={11} className="text-[#C2A477]" />
              تهرانپارس (فرجام شرقی) • بخش‌های کاملاً مجزا
            </span>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#142618]/70 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
              <span className="inline-flex items-center gap-1">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>{" "}
                از ۵
              </span>
              <span className="h-3 w-[1px] bg-white/25" />
              <span className="inline-flex items-center gap-1">
                <Clock size={10} className="text-[#C2A477]" />
                همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰
              </span>
            </div>
          </div>

          <div className="my-auto py-6">
            <div className="mx-auto inline-block rounded-3xl bg-[#102014]/52 px-4 py-3 backdrop-blur-[3px]">
              <h1 className="text-[21px] font-black leading-[1.68] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.85)]">
                <span className="block">
                  مرکز تخصصی{" "}
                  <span className="text-[#E8D0A4]">ماساژ شرق تهران</span>؛
                </span>
                <span className="mt-0.5 block whitespace-nowrap">
                  بازگشت به آرامش عمیق و تعادل بدن
                </span>
              </h1>
            </div>
          </div>

          <div>
            <div className="mx-auto flex w-full max-w-[330px] flex-col gap-2">
              <span className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13.5px] font-black text-[#142618] shadow-[0_14px_32px_-8px_rgba(194,164,119,0.75)]">
                <CalendarDays size={16} />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[43px] items-center justify-center gap-1.5 rounded-full border border-[#C2A477]/40 bg-[#142618]/80 text-[12px] font-bold text-[#F8F6F1] backdrop-blur-md">
                مشاهده لیست خدمات و قیمت‌ها
                <ChevronLeft size={14} />
              </span>
            </div>

            <p className="mt-2.5 flex items-center justify-center gap-1 text-[9.5px] text-[#F8F6F1]/80">
              <ShieldCheck size={12} className="text-[#C2A477]" />
              رزرو بدون پیش‌پرداخت؛ تسویه کامل پس از جلسه در سالن.
            </p>

            <div className="mt-4">
              <TrustGrid2x2 compact />
            </div>
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 4) عکس تمام‌صفحه شفاف + کارت شیشه‌ای شناور در پایین
  if (variantId === 4) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای واقعی سالن انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_22%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.62) 0%, rgba(12,24,15,0.04) 26%, rgba(12,24,15,0.12) 52%, rgba(20,38,24,0.85) 85%, #142618 100%)",
            }}
          />
        </div>
        <MockHeader transparent />

        <div className="relative z-10 flex justify-center px-4 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#142618]/65 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
            <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
            <span dir="ltr" className="ltr-num">
              {rating}
            </span>{" "}
            از ۵ • تهرانپارس (فرجام شرقی)
          </span>
        </div>

        <div className="relative z-10 mt-auto px-3.5 pb-8">
          <div className="rounded-[1.75rem] border border-[#C2A477]/35 bg-[#122416]/88 p-4 text-center shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#C2A477]">
              <Sparkles size={11} />
              بخش‌های کاملاً مجزای آقایان و بانوان • ۱۲:۰۰ تا ۲۴:۰۰
            </span>
            <h1 className="mt-2 text-[19.5px] font-black leading-[1.65] text-white">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#E5CCA0]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>

            <div className="mt-4 flex flex-col gap-2">
              <span className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13px] font-black text-[#142618] shadow-md">
                <CalendarDays size={15} />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] text-[11.5px] font-bold text-[#F8F6F1]">
                مشاهده لیست خدمات و قیمت‌ها
                <ChevronLeft size={14} />
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-1.5 border-t border-white/10 pt-3 text-right">
              {TRUST_BADGES.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-1.5 text-[9.5px] font-bold text-[#EFECE4]/90"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C2A477]/20 text-[#C2A477]">
                    <TrustIcon name={t.icon} size={11} />
                  </span>
                  <span className="truncate">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 5) پنجره تنفس باز: تیتر بالا + وسط کاملاً خالی روی تخت و شمع + دکمه‌ها پایین
  if (variantId === 5) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای آرام تخت ماساژ و دیوار شمع‌کاری انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_52%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.88) 0%, rgba(14,28,17,0.72) 28%, rgba(14,28,17,0.06) 46%, rgba(14,28,17,0.08) 64%, rgba(18,35,22,0.92) 82%, #142618 96%)",
            }}
          />
        </div>
        <MockHeader transparent />

        <div className="relative z-10 px-4 pt-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2A477]/35 bg-[#142618]/65 px-3 py-1 text-[10px] font-bold text-[#EFECE4] backdrop-blur-md">
            <Sparkles size={11} className="text-[#C2A477]" />
            تهرانپارس • بخش‌های مجزای بانوان و آقایان •{" "}
            <span dir="ltr" className="ltr-num text-[#E5CCA0]">
              ★ {rating}
            </span>
          </span>
          <h1 className="mt-3 text-[20.5px] font-black leading-[1.65] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
            <span className="block">
              مرکز تخصصی{" "}
              <span className="text-[#E8D0A4]">ماساژ شرق تهران</span>؛
            </span>
            <span className="mt-0.5 block whitespace-nowrap">
              بازگشت به آرامش عمیق و تعادل بدن
            </span>
          </h1>
        </div>

        <div className="relative z-10 flex-1" aria-hidden="true" />

        <div className="relative z-10 px-4 pb-8 text-center">
          <div className="mx-auto flex w-full max-w-[330px] flex-col gap-2">
            <span className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13.5px] font-black text-[#142618] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.8)]">
              <CalendarDays size={16} />
              رزرو آنلاین نوبت
            </span>
            <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-[#142618]/80 text-[12px] font-bold text-[#F8F6F1] backdrop-blur-md">
              مشاهده لیست خدمات و قیمت‌ها
              <ChevronLeft size={14} />
            </span>
          </div>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] font-bold text-[#E9E4D8]/90">
            <ShieldCheck size={12} className="text-[#C2A477]" />
            ۱۰ سال سابقه • مدارک بین‌المللی • بدون پیش‌پرداخت
          </p>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 6) فوق‌مینیمال لوکس (سبک Six Senses — بیشترین فضای عکس شفاف + پایین فوق‌خلوت)
  if (variantId === 6) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای لوکس شمع‌کاری‌شده انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_26%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.68) 0%, rgba(12,24,15,0.05) 24%, rgba(12,24,15,0.08) 46%, rgba(16,32,20,0.82) 66%, #142618 88%)",
            }}
          />
        </div>
        <MockHeader transparent />

        <div className="relative z-10 flex justify-center pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#142618]/60 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
            <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
            <span dir="ltr" className="ltr-num">
              {rating}
            </span>
            <span>• تهرانپارس • ۱۲:۰۰ تا ۲۴:۰۰</span>
          </span>
        </div>

        <div className="relative z-10 flex-1" aria-hidden="true" />

        <div className="relative z-10 px-4 pb-9 text-center">
          <span className="text-[10.5px] font-bold tracking-wide text-[#DFC495]">
            بخش‌های کاملاً مجزای آقایان و بانوان
          </span>
          <h1 className="mt-1.5 text-[21.5px] font-black leading-[1.65] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.7)]">
            <span className="block">
              مرکز تخصصی{" "}
              <span className="text-[#E8D0A4]">ماساژ شرق تهران</span>؛
            </span>
            <span className="mt-0.5 block whitespace-nowrap">
              بازگشت به آرامش عمیق و تعادل بدن
            </span>
          </h1>

          <div className="mx-auto mt-5 flex w-full max-w-[330px] flex-col gap-2.5">
            <span className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[14px] font-black text-[#142618] shadow-[0_16px_38px_-10px_rgba(194,164,119,0.8)]">
              <CalendarDays size={16} />
              رزرو آنلاین نوبت
            </span>
            <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/[0.06] text-[12px] font-bold text-[#F8F6F1] backdrop-blur-sm">
              مشاهده لیست خدمات و قیمت‌ها
              <ChevronLeft size={14} />
            </span>
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] font-bold text-[#E9E4D8]/80">
            <ShieldCheck size={12} className="text-[#C2A477]" />
            ۱۰ سال سابقه • مدارک بین‌المللی • بدون پیش‌پرداخت
          </p>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 7) جدید: ادیتوریال راست‌چین با خط طلایی عمودی و سایه جانبی هوشمند
  if (variantId === 7) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای شمع‌کاری‌شده انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_38%]"
          />
          {/* گرادینت جانبی از راست + پایین تا سمت چپ و تخت شفاف و گرم بماند */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(255deg, rgba(12,24,15,0.82) 0%, rgba(14,28,17,0.45) 48%, rgba(14,28,17,0.08) 100%), linear-gradient(180deg, rgba(12,24,15,0.65) 0%, rgba(12,24,15,0.08) 28%, rgba(16,32,20,0.86) 72%, #142618 94%)",
            }}
          />
        </div>
        <MockHeader transparent />

        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-8 pt-4 text-right">
          {/* بلوک ادیتوریال راست‌چین با خط طلایی عمودی */}
          <div className="border-r-2 border-[#C2A477] pr-3.5">
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#DFC495]">
              <span>تهرانپارس، فرجام شرقی</span>
              <span className="h-2.5 w-[1px] bg-[#C2A477]/50" />
              <span className="inline-flex items-center gap-0.5 text-[#F8F6F1]">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>
              </span>
            </div>
            <h1 className="mt-2 text-[20px] font-black leading-[1.68] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.85)]">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#E8D0A4]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>
            <p className="mt-1.5 text-[10.5px] font-bold text-[#EFECE4]/85">
              بخش‌های کاملاً مجزای آقایان و بانوان • همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰
            </p>
          </div>

          <div className="flex-1" aria-hidden="true" />

          <div>
            <div className="flex flex-col gap-2">
              <span className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13.5px] font-black text-[#142618] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.75)]">
                <CalendarDays size={16} />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-[#142618]/75 text-[12px] font-bold text-[#F8F6F1] backdrop-blur-md">
                مشاهده لیست خدمات و قیمت‌ها
                <ChevronLeft size={14} />
              </span>
            </div>
            <div className="mt-3.5">
              <TrustGrid2x2 compact />
            </div>
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 8) جدید: قاب خط‌طلایی بوتیک روی عکس تمام‌صفحه (سبک هتل ۵ ستاره)
  if (variantId === 8) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="فضای بوتیک انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_46%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.84) 0%, rgba(14,28,17,0.58) 25%, rgba(14,28,17,0.06) 44%, rgba(14,28,17,0.10) 62%, rgba(16,32,20,0.92) 82%, #142618 96%)",
            }}
          />
        </div>
        <MockHeader transparent />

        {/* کادر خط‌طلایی داخلی بسیار ظریف و لوکس */}
        <div className="relative z-10 mx-3 mb-7 mt-1 flex flex-1 flex-col justify-between rounded-[1.75rem] border border-[#C2A477]/35 px-3.5 py-4 text-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[#E5CCA0]">
              <Sparkles size={11} />
              تهرانپارس (فرجام شرقی) • بخش‌های کاملاً مجزا
            </span>
            <h1 className="mt-2 text-[19.5px] font-black leading-[1.68] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.8)]">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#E8D0A4]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>
          </div>

          {/* وسط قاب کاملاً باز و روشن روی تخت و شمع‌ها */}
          <div className="flex-1" aria-hidden="true" />

          <div>
            <div className="mb-3 flex items-center justify-center gap-3 text-[10px] font-bold text-[#F8F6F1]/90">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#142618]/75 px-2.5 py-1 backdrop-blur-sm">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>{" "}
                از ۵
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#142618]/75 px-2.5 py-1 backdrop-blur-sm">
                <Clock size={10} className="text-[#C2A477]" />
                ۱۲:۰۰ تا ۲۴:۰۰
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13px] font-black text-[#142618] shadow-lg">
                <CalendarDays size={15} />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#C2A477]/35 bg-[#142618]/75 text-[11.5px] font-bold text-[#F8F6F1] backdrop-blur-md">
                مشاهده لیست خدمات و قیمت‌ها
                <ChevronLeft size={14} />
              </span>
            </div>
            <p className="mt-2.5 text-[9.5px] font-bold text-[#E9E4D8]/85">
              ۱۰ سال سابقه • مدارک بین‌المللی • بدون پیش‌پرداخت
            </p>
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 9) جدید: پنجره باز حداکثری با دکمه‌های فشرده و تک‌نوار اعتماد
  if (variantId === 9) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
          <Image
            src={SITE_IMAGES.salonReal2}
            alt="نمای باز فضای آرام انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-[50%_46%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.85) 0%, rgba(14,28,17,0.62) 22%, rgba(14,28,17,0.03) 38%, rgba(14,28,17,0.06) 68%, rgba(16,32,20,0.92) 85%, #142618 97%)",
            }}
          />
        </div>
        <MockHeader transparent />

        <div className="relative z-10 px-4 pt-1 text-center">
          <h1 className="text-[20.5px] font-black leading-[1.65] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.85)]">
            <span className="block">
              مرکز تخصصی{" "}
              <span className="text-[#E8D0A4]">ماساژ شرق تهران</span>؛
            </span>
            <span className="mt-0.5 block whitespace-nowrap">
              بازگشت به آرامش عمیق و تعادل بدن
            </span>
          </h1>
          <p className="mt-1 text-[10px] font-bold text-[#DFC495]">
            تهرانپارس (فرجام شرقی) • بخش‌های کاملاً مجزای آقایان و بانوان
          </p>
        </div>

        {/* حدود ۶۰٪ ارتفاع صفحه کاملاً باز و شفاف روی عکس تخت و شمع‌ها */}
        <div className="relative z-10 flex-1" aria-hidden="true" />

        {/* نوار اقدام فوق‌فشرده در پایین */}
        <div className="relative z-10 px-4 pb-8 text-center">
          <span className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[14px] font-black text-[#142618] shadow-[0_16px_36px_-8px_rgba(0,0,0,0.85)]">
            <CalendarDays size={16} />
            رزرو آنلاین نوبت (بدون پیش‌پرداخت)
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <span className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full border border-white/25 bg-[#142618]/80 text-[11px] font-bold text-[#F8F6F1] backdrop-blur-md">
              خدمات و قیمت‌ها
              <ChevronLeft size={13} />
            </span>
            <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#142618]/75 text-[10.5px] font-bold text-[#E9E4D8] backdrop-blur-md">
              <Star size={11} className="fill-[#C2A477] text-[#C2A477]" />
              <span dir="ltr" className="ltr-num text-white">
                {rating}
              </span>
              <span>• ۱۲ تا ۲۴</span>
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-center gap-3 text-[9.5px] font-bold text-[#E9E4D8]/80">
            <span>۱۰ سال سابقه</span>
            <span className="h-2.5 w-[1px] bg-white/25" />
            <span>مدرک فدراسیون جهانی</span>
            <span className="h-2.5 w-[1px] bg-white/25" />
            <span>فنی و حرفه‌ای</span>
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 10) جدید: نیمه بالای کاملاً باز + شیت مخملی خمیده iOS در پایین (Native Luxury Bottom Sheet)
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-[#142618]">
        <Image
          src={SITE_IMAGES.salonReal2}
          alt="فضای لوکس شمع‌کاری‌شده انرژی ماساژ"
          fill
          sizes="420px"
          className="object-cover object-[50%_18%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,24,15,0.65) 0%, rgba(12,24,15,0.03) 26%, rgba(12,24,15,0.08) 54%, rgba(16,32,20,0.85) 80%, #142618 100%)",
          }}
        />
      </div>
      <MockHeader transparent />

      <div className="relative z-10 flex justify-center pt-1">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#142618]/65 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
          <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
          <span dir="ltr" className="ltr-num">
            {rating}
          </span>{" "}
          از ۵ • همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰
        </span>
      </div>

      {/* نیمه بالای صفحه کاملاً شفاف و باز روی شمع‌ها و تخت */}
      <div className="relative z-10 flex-1" aria-hidden="true" />

      {/* شیت مخملی خمیده متصل به پایین صفحه (لبه تا لبه سبک نیتیو iOS) */}
      <div className="relative z-10 rounded-t-[2.2rem] border-t border-[#C2A477]/45 bg-[#122416]/92 px-4 pb-8 pt-4 text-center shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <div
          className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#C2A477]/45"
          aria-hidden="true"
        />
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#C2A477]">
          <Sparkles size={11} />
          تهرانپارس (فرجام شرقی) • بخش‌های کاملاً مجزای آقایان و بانوان
        </span>
        <h1 className="mt-1.5 text-[20px] font-black leading-[1.65] text-white">
          <span className="block">
            مرکز تخصصی{" "}
            <span className="text-[#E8D0A4]">ماساژ شرق تهران</span>؛
          </span>
          <span className="mt-0.5 block whitespace-nowrap">
            بازگشت به آرامش عمیق و تعادل بدن
          </span>
        </h1>

        <div className="mt-4 flex flex-col gap-2">
          <span className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13.5px] font-black text-[#142618] shadow-lg">
            <CalendarDays size={16} />
            رزرو آنلاین نوبت
          </span>
          <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] text-[12px] font-bold text-[#F8F6F1]">
            مشاهده ۲۲ خدمت و تعرفه‌ها
            <ChevronLeft size={14} />
          </span>
        </div>

        <div className="mt-3.5">
          <TrustGrid2x2 compact />
        </div>
      </div>
      <WaveBottom />
    </div>
  );
}

export function HeroLabClient({
  ratingFormatted,
}: {
  ratingFormatted: string;
}) {
  const [activeId, setActiveId] = useState<number>(2);
  const [mobileMode, setMobileMode] = useState<"fullscreen" | "grid">(
    "fullscreen"
  );
  const [desktopFocus, setDesktopFocus] = useState<number | null>(null);

  const activeVariant =
    VARIANTS.find((v) => v.id === activeId) || VARIANTS[0];

  const prev = () => setActiveId((v) => (v <= 1 ? 10 : v - 1));
  const next = () => setActiveId((v) => (v >= 10 ? 1 : v + 1));

  return (
    <div className="min-h-screen bg-[#0F1B12] text-[#F8F6F1]">
      {/* ================= MOBILE FULL-SCREEN LIVE TEST MODE (< lg) ================= */}
      <div className="lg:hidden">
        {mobileMode === "fullscreen" ? (
          <div className="relative">
            <HeroVariantScreen
              variantId={activeId}
              rating={ratingFormatted}
              fullScreen
            />

            <div className="fixed inset-x-2.5 bottom-2.5 z-50 rounded-2xl border border-[#C2A477]/45 bg-[#0F1D13]/95 p-2.5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1 text-right">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-[#C2A477]/20 px-2 py-0.5 text-[9px] font-black text-[#E5CCA0]">
                      {activeVariant.badge}
                    </span>
                    <span className="truncate text-[11px] font-extrabold text-white">
                      {activeVariant.title}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMode("grid")}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#F8F6F1]"
                >
                  <LayoutGrid size={12} />
                  لیست ۱۰ طرح
                </button>
              </div>

              <div className="mt-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="نسخه قبلی"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white active:scale-95"
                >
                  <ChevronRight size={15} />
                </button>
                <div className="tabs-scroll flex flex-1 items-center gap-1 overflow-x-auto py-0.5">
                  {VARIANTS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveId(v.id)}
                      className={`flex h-7 min-w-[28px] shrink-0 items-center justify-center rounded-full text-[11px] font-black transition ${
                        activeId === v.id
                          ? "bg-[#C2A477] text-[#142618]"
                          : "bg-white/10 text-[#F8F6F1]/80"
                      }`}
                    >
                      {v.id}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={next}
                  aria-label="نسخه بعدی"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white active:scale-95"
                >
                  <ChevronLeft size={15} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-4 pb-10 pt-5">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h1 className="text-[16px] font-black text-white">
                  مقایسه ۱۰ چیدمان تیره و تمام‌صفحه
                </h1>
                <p className="mt-1 text-[11px] text-[#E9E4D8]/70">
                  همه ۱۰ طرح فقط با عکس اصلی سالن — روی هر طرح بزن
                </p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-bold text-[#F8F6F1]"
              >
                <ArrowRight size={13} />
                سایت اصلی
              </Link>
            </div>

            <div className="mt-4 space-y-3">
              {VARIANTS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setActiveId(v.id);
                    setMobileMode("fullscreen");
                  }}
                  className={`flex w-full flex-col rounded-2xl border p-4 text-right transition ${
                    activeId === v.id
                      ? "border-[#C2A477] bg-[#192F1E]"
                      : "border-white/10 bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C2A477]/20 px-2.5 py-0.5 text-[10px] font-black text-[#E5CCA0]">
                      {v.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#C2A477]">
                      <Eye size={12} />
                      مشاهده تمام‌صفحه
                    </span>
                  </div>
                  <div className="mt-2 text-[14px] font-extrabold text-white">
                    {v.title}
                  </div>
                  <p className="mt-1 text-[11.5px] leading-6 text-[#E9E4D8]/75">
                    {v.summary}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ================= DESKTOP SIDE-BY-SIDE STUDIO (>= lg) ================= */}
      <div className="hidden lg:block">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F1B12]/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-4">
            <div>
              <span className="text-[11px] font-bold text-[#C2A477]">
                آزمایشگاه خصوصی UI/UX انرژی ماساژ (همه ۱۰ طرح فقط با عکس اصلی
                سالن)
              </span>
              <h1 className="text-xl font-black text-white">
                مقایسه ۱۰ چیدمان تیره و تمام‌صفحه لندینگ موبایل
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {desktopFocus !== null && (
                <button
                  type="button"
                  onClick={() => setDesktopFocus(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C2A477] px-4 py-2 text-xs font-black text-[#142618]"
                >
                  <LayoutGrid size={14} />
                  بازگشت به نمای کنار هم
                </button>
              )}
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-[#F8F6F1] hover:bg-white/10"
              >
                <ArrowRight size={14} />
                بازگشت به سایت اصلی
              </Link>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-8 py-8">
          <div
            className={
              desktopFocus !== null
                ? "mx-auto max-w-[430px]"
                : "grid grid-cols-2 gap-8 xl:grid-cols-3"
            }
          >
            {VARIANTS.filter((v) =>
              desktopFocus !== null ? v.id === desktopFocus : true
            ).map((v) => (
              <div
                key={v.id}
                className="flex flex-col items-center rounded-[2rem] border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="mb-3 flex w-full items-start justify-between gap-2">
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-[#C2A477]/20 px-2.5 py-0.5 text-[10px] font-black text-[#E5CCA0]">
                      {v.badge}
                    </span>
                    <h2 className="mt-1.5 text-[15px] font-extrabold text-white">
                      {v.title}
                    </h2>
                    <p className="mt-1 text-[11.5px] leading-6 text-[#E9E4D8]/70">
                      {v.summary}
                    </p>
                  </div>
                  {desktopFocus === null && (
                    <button
                      type="button"
                      onClick={() => setDesktopFocus(v.id)}
                      className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10.5px] font-bold text-[#E5CCA0] hover:bg-white/15"
                    >
                      تمرکز
                    </button>
                  )}
                </div>

                <div className="w-[375px] overflow-hidden rounded-[2.6rem] border-[7px] border-[#253328] bg-[#142618] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)]">
                  <HeroVariantScreen variantId={v.id} rating={ratingFormatted} />
                </div>

                <div className="mt-3 text-[11px] font-bold text-[#C2A477]">
                  نقطه قوت: {v.photoNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
