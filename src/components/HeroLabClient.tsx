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
    summary: "چیدمان فعلی با پاراگراف ۳ خطی و لایه تیره بیشتر روی عکس پس‌زمینه.",
    photoNote: "مبنا برای مقایسه با ۹ نسخه دیگر",
  },
  {
    id: 2,
    badge: "بهبود نسخه فعلی",
    title: "۲. همین نسخه ولی شفاف‌تر + بدون پاراگراف تکراری",
    summary:
      "پاراگراف ۳ خطی تکراری حذف شده و پنجره نورانی وسط باز شده تا هم عکس سالن واضح باشد و هم متن‌ها خوانا.",
    photoNote: "شفافیت بالاتر عکس + خوانایی کامل متن",
  },
  {
    id: 3,
    badge: "پیشنهاد لوکس",
    title: "۳. نیمه بالا عکس شفاف + نیمه پایین سبز زمردی یکدست",
    summary:
      "سبک Aman و Four Seasons: بالای صفحه تمام‌عرض عکس کاملاً واضح سالن (بدون هیچ متنی روی تخت و شمع‌ها) که با محو نرم وارد بخش تیره تیتر و دکمه‌ها می‌شود.",
    photoNote: "تضاد صفر بین عکس و نوشته (۱۰۰٪ واضح + ۱۰۰٪ خوانا)",
  },
  {
    id: 4,
    badge: "مدرن شیشه‌ای",
    title: "۴. عکس تمام‌صفحه شفاف + کارت شیشه‌ای شناور پایین",
    summary:
      "نیمه بالای صفحه کاملاً باز و واضح روی فضای شمع‌کاری‌شده، و تمام تیتر و دکمه‌ها داخل یک کارت شیشه‌ای تیره و لوکس در نیمه پایین.",
    photoNote: "حس اپلیکیشن لوکس + خوانایی بی‌نقص داخل کارت",
  },
  {
    id: 5,
    badge: "پنجره تنفس باز",
    title: "۵. تیتر بالا + فضای کاملاً خالی وسط روی عکس + دکمه‌ها پایین",
    summary:
      "دقیقاً همان ایده خالی گذاشتن وسط صفحه: تیتر بالا، وسط صفحه کاملاً خالی تا تخت و دیوار شمع‌کاری واضح دیده شود، و دکمه رزرو پایین در دسترس شست.",
    photoNote: "نمای باز تخت و شمع‌ها در مرکز صفحه",
  },
  {
    id: 6,
    badge: "پنجره میانی تخت",
    title: "۶. تیتر بالا + پنجره عریض تخت وسط + دکمه‌ها پایین",
    summary:
      "پس‌زمینه سبز زمردی یکدست؛ دقیقاً جای همان پاراگراف ۳ خطی، یک قاب عریض ۱۶:۹ شفاف از فضای واقعی سالن قرار می‌گیرد و هیچ متنی روی عکس نمی‌افتد.",
    photoNote: "ایده گذاشتن تخت وسط صفحه بدون نصفه افتادن",
  },
  {
    id: 7,
    badge: "کرم روشن و قوسی",
    title: "۷. سبک روشن کرم مینیمال + پنجره قوسی لوکس وسط",
    summary:
      "الهام‌گرفته از Aesop و Kinfolk: پس‌زمینه کرم روشن هماهنگ با کل سایت، تیتر سبز تیره بسیار خوانا و پنجره قوسی شیک از فضای شمع‌کاری‌شده در وسط.",
    photoNote: "متمایز، بسیار خوانا و کاملاً یکدست با بدنه سایت",
  },
  {
    id: 8,
    badge: "کلاژ دوتایی سالن",
    title: "۸. تایپوگرافی راست‌چین + نوار دوتایی عکس‌های واقعی",
    summary:
      "تیتر راست‌چین و مرتب بالا، دو قاب واقعی کنار هم (اتاق تاکسن + سنگ داغ) در وسط بدون متن مزاحم، و دکمه رزرو و نشان‌های اعتبار پایین.",
    photoNote: "نمایش هم‌زمان دو زاویه واقعی و شیک سالن",
  },
  {
    id: 9,
    badge: "روشن بالا + عکس پایین",
    title: "۹. بالا مینیمال کرم فوق‌خوانا + پایین نمای کامل سالن",
    summary:
      "تیتر و دکمه رزرو روی پس‌زمینه کرم با حداکثر خوانایی، و یک قاب عریض کامل از اتاق سنگ داغ در پایین صفحه اول (طوری که کامل جا بگیرد و نصفه نیفتد).",
    photoNote: "سریع‌ترین خوانش + قاب کامل بدون بریدگی",
  },
  {
    id: 10,
    badge: "فوق‌مینیمال",
    title: "۱۰. فوق‌مینیمال لوکس (بدون باکس‌های شلوغ پایین)",
    summary:
      "سبک Six Senses: حذف کامل جدول ۲×۲ شلوغ پایین؛ بیش از نیمی از صفحه عکس تمام‌صفحه شفاف سالن، و در پایین فقط تیتر، دکمه طلایی و یک خط کوتاه اعتبار.",
    photoNote: "خلوت‌ترین، آرام‌ترین و لوکس‌ترین حس ممکن",
  },
];

function MockHeader({
  light = false,
  transparent = true,
}: {
  light?: boolean;
  transparent?: boolean;
}) {
  return (
    <div
      className={`relative z-20 flex h-14 items-center justify-between px-4 ${
        light
          ? "border-b border-[#E2DDD2]/80 bg-[#F8F6F1]/90 backdrop-blur-md"
          : transparent
            ? "bg-gradient-to-b from-[#0E1C11]/75 to-transparent"
            : "border-b border-white/[0.08] bg-[#142618]/55 backdrop-blur-md"
      }`}
    >
      <div className="flex items-center gap-2">
        <BrandLogo size="h-8 w-8" />
        <div className="text-right">
          <span
            className={`block text-[13px] font-black leading-4 ${
              light ? "text-[#162419]" : "text-[#F8F6F1]"
            }`}
          >
            {SITE.brandFa}
          </span>
          <span
            dir="ltr"
            className={`block text-[6.5px] font-bold tracking-[0.26em] ${
              light ? "text-[#60755C]" : "text-[#C2A477]"
            }`}
          >
            {SITE.brandEn}
          </span>
        </div>
      </div>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full border ${
          light
            ? "border-[#E2DDD2] bg-white text-[#162419]"
            : "border-white/25 bg-[#142618]/45 text-[#F8F6F1] backdrop-blur-sm"
        }`}
      >
        <Menu size={15} />
      </span>
    </div>
  );
}

function TrustGrid2x2({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 gap-1.5 rounded-2xl border border-white/12 bg-[#142618]/65 backdrop-blur-md ${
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

function WaveBottom({ fill = "#F8F6F1" }: { fill?: string }) {
  return (
    <svg
      viewBox="0 0 1440 70"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-[-1px] left-0 z-20 h-[20px] w-full"
      style={{ color: fill }}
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

  // 2) همین نسخه فعلی ولی عکس واضح‌تر + بدون پاراگراف ۳ خطی تکراری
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
            className="object-cover object-[50%_30%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.68) 0%, rgba(14,28,17,0.22) 24%, rgba(14,28,17,0.34) 48%, rgba(18,35,22,0.88) 70%, #142618 90%)",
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

          {/* تیتر با هاله تیره موضعی دقیقاً پشت خودش تا عکس اطراف کاملاً واضح بماند */}
          <div className="my-auto py-6">
            <div className="mx-auto inline-block rounded-3xl bg-[#102014]/50 px-4 py-3 backdrop-blur-[3px]">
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

  // 3) نیمه بالا عکس کاملاً واضح + نیمه پایین سبز زمردی یکدست (Split Fade Luxury)
  if (variantId === 3) {
    return (
      <div
        className={`relative flex w-full flex-col overflow-hidden bg-[#142618] ${containerH}`}
      >
        {/* نیمه بالای صفحه: عکس کاملاً شفاف و بدون هیچ متن مزاحمی روی آن */}
        <div
          className={`relative w-full shrink-0 overflow-hidden bg-[#142618] ${
            fullScreen ? "h-[40svh] min-h-[290px]" : "h-[320px]"
          }`}
        >
          <Image
            src={SITE_IMAGES.hotStones}
            alt="فضای واقعی شمع‌کاری‌شده و ماساژ سنگ داغ انرژی ماساژ"
            fill
            sizes="420px"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,24,15,0.62) 0%, rgba(12,24,15,0.06) 28%, rgba(20,38,24,0.08) 65%, #142618 100%)",
            }}
          />
          <MockHeader transparent />
          <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#142618]/75 px-2.5 py-1 text-[9.5px] font-bold text-[#F8F6F1] backdrop-blur-md">
              <Sparkles size={10} className="text-[#C2A477]" />
              تهرانپارس • بخش‌های مجزای آقایان و بانوان
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#C2A477]/45 bg-[#142618]/80 px-2.5 py-1 text-[9.5px] font-bold text-[#F8F6F1] backdrop-blur-md">
              <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
              <span dir="ltr" className="ltr-num">
                {rating}
              </span>
            </span>
          </div>
        </div>

        {/* نیمه پایین: پس‌زمینه کاملاً یکدست سبز زمردی با حداکثر خوانایی */}
        <div className="relative z-10 flex flex-1 flex-col justify-between bg-[#142618] px-4 pb-8 pt-2 text-center">
          <div>
            <h1 className="text-[20.5px] font-black leading-[1.65] text-[#F8F6F1]">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#DFC495]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>
            <p className="mt-2 inline-flex items-center gap-1.5 text-[10.5px] font-bold text-[#C2A477]/90">
              <Clock size={11} />
              همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰ • رزرو بدون پیش‌پرداخت
            </p>
          </div>

          <div className="mx-auto mt-3 flex w-full max-w-[330px] flex-col gap-2">
            <span className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13.5px] font-black text-[#142618] shadow-lg">
              <CalendarDays size={16} />
              رزرو آنلاین نوبت
            </span>
            <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] text-[12px] font-bold text-[#F8F6F1]">
              مشاهده لیست خدمات و قیمت‌ها
              <ChevronLeft size={14} />
            </span>
          </div>

          <div className="mt-4">
            <TrustGrid2x2 compact />
          </div>
        </div>
        <WaveBottom />
      </div>
    );
  }

  // 4) عکس تمام‌صفحه شفاف + کارت شیشه‌ای شناور در پایین (Floating Glass Sanctuary Sheet)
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
                "linear-gradient(180deg, rgba(12,24,15,0.62) 0%, rgba(12,24,15,0.05) 26%, rgba(12,24,15,0.12) 52%, rgba(20,38,24,0.85) 85%, #142618 100%)",
            }}
          />
        </div>
        <MockHeader transparent />

        {/* فضای باز بالای صفحه برای نمایش واضح فضای شمع‌کاری و تخت */}
        <div className="relative z-10 flex justify-center px-4 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#142618]/65 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
            <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
            <span dir="ltr" className="ltr-num">
              {rating}
            </span>{" "}
            از ۵ • تهرانپارس (فرجام شرقی)
          </span>
        </div>

        {/* کارت شیشه‌ای شناور در نیمه پایین با خوانایی ۱۰۰٪ */}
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

  // 5) تیتر بالا + فضای کاملاً خالی وسط روی عکس واضح + دکمه‌ها پایین (Open Breathing Window)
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

        {/* بالای صفحه: فقط تیتر کاملاً خوانا */}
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

        {/* وسط صفحه: عمداً کاملاً خالی تا تخت و شمع‌های عکس پس‌زمینه با وضوح ۱۰۰٪ بدرخشد! */}
        <div className="relative z-10 flex-1" aria-hidden="true" />

        {/* پایین صفحه: دکمه‌های در دسترس انگشت شست + نوار کوتاه اعتماد */}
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

  // 6) تیتر بالا روی سبز تیره یکدست + پنجره عریض تخت ماساژ وسط (جای پاراگراف حذفی) + دکمه‌ها پایین
  if (variantId === 6) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(28rem 18rem at 85% 0%, rgba(96,117,92,0.32), transparent 65%), linear-gradient(180deg, #142618 0%, #172B1C 55%, #142618 100%)",
          }}
        />
        <MockHeader transparent={false} />
        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-8 pt-3 text-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10px] font-bold text-[#E9E4D8]">
              <Sparkles size={11} className="text-[#C2A477]" />
              تهرانپارس (فرجام شرقی) • بخش‌های مجزای آقایان و بانوان
            </span>
            <h1 className="mt-3 text-[20px] font-black leading-[1.65] text-[#F8F6F1]">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#E5CCA0]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>
          </div>

          {/* پنجره عریض وسط صفحه دقیقاً جای پاراگراف حذفی — هیچ متنی روی عکس نیست */}
          <div className="relative my-3 aspect-[16/10] w-full overflow-hidden rounded-[1.35rem] shadow-[0_22px_50px_-18px_rgba(0,0,0,0.85)] ring-1 ring-[#C2A477]/40">
            <Image
              src={SITE_IMAGES.tokSen}
              alt="اتاق واقعی شمع‌کاری‌شده و تخت ماساژ انرژی ماساژ"
              fill
              sizes="380px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#142618]/80 to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[9.5px] font-bold text-[#F8F6F1]">
              <span className="inline-flex items-center gap-1">
                <Clock size={10} className="text-[#C2A477]" />
                همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#142618]/75 px-2 py-0.5 backdrop-blur-sm">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>{" "}
                از ۵
              </span>
            </div>
          </div>

          <div>
            <div className="mx-auto flex w-full max-w-[330px] flex-col gap-2">
              <span className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13px] font-black text-[#142618] shadow-lg">
                <CalendarDays size={15} />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] text-[11.5px] font-bold text-[#F8F6F1]">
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

  // 7) سبک روشن کرم مینیمال + پنجره قوسی لوکس وسط (Aesop / Kinfolk Editorial)
  if (variantId === 7) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#F8F6F1] ${containerH}`}
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(28rem 20rem at 90% 10%, rgba(194,164,119,0.18), transparent 65%), radial-gradient(26rem 18rem at 10% 90%, rgba(96,117,92,0.12), transparent 65%)",
          }}
        />
        <MockHeader light />
        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-6 pt-3 text-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DDD2] bg-white px-3 py-1 text-[10px] font-bold text-[#60755C] shadow-sm">
              <Sparkles size={11} className="text-[#A9885C]" />
              تهرانپارس (فرجام شرقی) • بخش‌های مجزا
            </span>
            <h1 className="mt-2.5 text-[20px] font-black leading-[1.62] text-[#162419]">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#A9885C]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>
          </div>

          {/* قاب قوسی لوکس هماهنگ با بخش روغن‌ها */}
          <div className="relative mx-auto my-2.5 w-[215px]">
            <div className="absolute -inset-2 translate-x-2 translate-y-2 rounded-b-[1.8rem] rounded-t-full border border-[#C2A477]/45" />
            <div className="relative aspect-[3/3.4] w-full overflow-hidden rounded-b-[1.6rem] rounded-t-full shadow-[0_24px_50px_-20px_rgba(20,38,24,0.45)] ring-1 ring-[#E2DDD2]">
              <Image
                src={SITE_IMAGES.tokSen}
                alt="فضای شمع‌کاری‌شده انرژی ماساژ تهرانپارس"
                fill
                sizes="240px"
                className="object-cover object-center"
              />
              <span className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#142618]/85 px-2.5 py-1 text-[9.5px] font-bold text-[#F8F6F1] backdrop-blur-sm">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>{" "}
                از ۵ • ۱۰ سال سابقه
              </span>
            </div>
          </div>

          <div>
            <div className="mx-auto flex w-full max-w-[330px] flex-col gap-2">
              <span className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1F3825] text-[13px] font-black text-[#F8F6F1] shadow-[0_14px_30px_-12px_rgba(20,38,24,0.65)]">
                <CalendarDays size={15} className="text-[#C2A477]" />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#D8D2C2] bg-white text-[11.5px] font-extrabold text-[#1F3825]">
                مشاهده لیست خدمات و قیمت‌ها
                <ChevronLeft size={14} className="text-[#A9885C]" />
              </span>
            </div>
            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] font-bold text-[#526155]">
              <ShieldCheck size={12} className="text-[#60755C]" />
              مدارک بین‌المللی • بدون پیش‌پرداخت • ۱۲:۰۰ تا ۲۴:۰۰
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 8) تایپوگرافی لوکس راست‌چین + نوار دوتایی عکس‌های واقعی سالن (Dual-Room Strip)
  if (variantId === 8) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#142618] ${containerH}`}
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(28rem 20rem at 10% 10%, rgba(194,164,119,0.16), transparent 65%), linear-gradient(180deg, #142618 0%, #172B1C 60%, #142618 100%)",
          }}
        />
        <MockHeader transparent={false} />
        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-8 pt-3 text-right">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[9.5px] font-bold text-[#E9E4D8]">
                <Sparkles size={10} className="text-[#C2A477]" />
                تهرانپارس • بخش‌های مجزا
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#C2A477]">
                <Star size={10} className="fill-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>{" "}
                از ۵
              </span>
            </div>
            <h1 className="mt-3.5 text-[20px] font-black leading-[1.65] text-[#F8F6F1]">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#E5CCA0]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>
          </div>

          {/* کلاژ دوتایی از دو اتاق واقعی سالن */}
          <div className="my-3 grid grid-cols-2 gap-2.5">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl ring-1 ring-[#C2A477]/35">
              <Image
                src={SITE_IMAGES.tokSen}
                alt="اتاق شمع‌کاری و تاکسن"
                fill
                sizes="190px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142618]/90 to-transparent p-2 text-[9.5px] font-bold text-[#F8F6F1]">
                اتاق آرامش و تاکسن
              </div>
            </div>
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl ring-1 ring-[#C2A477]/35">
              <Image
                src={SITE_IMAGES.hotStones}
                alt="اتاق ماساژ سنگ داغ"
                fill
                sizes="190px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142618]/90 to-transparent p-2 text-[9.5px] font-bold text-[#F8F6F1]">
                ماساژ سنگ داغ بازالت
              </div>
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-2">
              <span className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] text-[13px] font-black text-[#142618] shadow-lg">
                <CalendarDays size={15} />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] text-[11.5px] font-bold text-[#F8F6F1]">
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

  // 9) بالا کرم مینیمال فوق‌خوانا + پایین قاب عریض کامل سالن (Grounded Sanctuary Base)
  if (variantId === 9) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#F8F6F1] ${containerH}`}
      >
        <MockHeader light />
        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-5 pt-4 text-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DDD2] bg-white px-3 py-1 text-[10px] font-bold text-[#526155] shadow-sm">
              <span className="inline-flex items-center gap-1 text-[#1F3825]">
                <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
                <span dir="ltr" className="ltr-num">
                  {rating}
                </span>
              </span>
              <span className="h-3 w-[1px] bg-[#E2DDD2]" />
              <span>تهرانپارس (فرجام شرقی) • بخش‌های مجزا</span>
            </div>
            <h1 className="mt-3.5 text-[20.5px] font-black leading-[1.65] text-[#162419]">
              <span className="block">
                مرکز تخصصی{" "}
                <span className="text-[#A9885C]">ماساژ شرق تهران</span>؛
              </span>
              <span className="mt-0.5 block whitespace-nowrap">
                بازگشت به آرامش عمیق و تعادل بدن
              </span>
            </h1>

            <div className="mx-auto mt-4 flex w-full max-w-[330px] flex-col gap-2">
              <span className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#1F3825] to-[#142618] text-[13.5px] font-black text-[#F8F6F1] shadow-[0_14px_30px_-10px_rgba(20,38,24,0.55)]">
                <CalendarDays size={15} className="text-[#C2A477]" />
                رزرو آنلاین نوبت
              </span>
              <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#D8D2C2] bg-white text-[11.5px] font-extrabold text-[#1F3825]">
                مشاهده لیست خدمات و قیمت‌ها
                <ChevronLeft size={14} className="text-[#A9885C]" />
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] font-bold text-[#60755C]">
              <span>✓ ۱۰ سال سابقه</span>
              <span>✓ مدارک بین‌المللی</span>
              <span>✓ بدون پیش‌پرداخت</span>
            </div>
          </div>

          {/* قاب کامل و یکپارچه سالن در پایین که کاملاً داخل صفحه اول جا می‌گیرد */}
          <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] shadow-[0_20px_48px_-18px_rgba(20,38,24,0.4)] ring-1 ring-[#E2DDD2]">
            <Image
              src={SITE_IMAGES.hotStones}
              alt="فضای واقعی سالن انرژی ماساژ"
              fill
              sizes="380px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#142618]/80 to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[9.5px] font-bold text-[#F8F6F1]">
              <span>فضای واقعی اتاق‌های انرژی ماساژ</span>
              <span className="inline-flex items-center gap-1 text-[#E5CCA0]">
                <Clock size={10} />
                ۱۲:۰۰ تا ۲۴:۰۰
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 10) فوق‌مینیمال لوکس (Six Senses / Aire — حذف کامل جدول شلوغ پایین + بیشترین نمایش عکس شفاف)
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
              "linear-gradient(180deg, rgba(12,24,15,0.68) 0%, rgba(12,24,15,0.06) 24%, rgba(12,24,15,0.08) 46%, rgba(16,32,20,0.82) 66%, #142618 88%)",
          }}
        />
      </div>
      <MockHeader transparent />

      {/* بالای عکس کاملاً باز و آرام، فقط یک خط خیلی ظریف */}
      <div className="relative z-10 flex justify-center pt-1">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#142618]/60 px-3 py-1 text-[10px] font-bold text-[#F8F6F1] backdrop-blur-md">
          <Star size={10} className="fill-[#C2A477] text-[#C2A477]" />
          <span dir="ltr" className="ltr-num">
            {rating}
          </span>
          <span>• تهرانپارس • ۱۲:۰۰ تا ۲۴:۰۰</span>
        </span>
      </div>

      {/* بیش از نیمی از صفحه کاملاً باز روی عکس شفاف و گرم سالن */}
      <div className="relative z-10 flex-1" aria-hidden="true" />

      {/* پایین صفحه: تایپوگرافی فوق‌مینیمال + تک‌خط اعتبار */}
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

export function HeroLabClient({
  ratingFormatted,
}: {
  ratingFormatted: string;
}) {
  // در موبایل پیش‌فرض حالت تمام‌صفحه واقعی برای تست مستقیم روی گوشی است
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

            {/* نوار شناور سبک و فشرده تعویض آنی بین نسخه‌های ۱ تا ۱۰ روی گوشی واقعی */}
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
          /* نمای فهرست ۱۰ طرح در موبایل */
          <div className="px-4 pb-10 pt-5">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h1 className="text-[16px] font-black text-white">
                  مقایسه ۱۰ چیدمان لندینگ موبایل
                </h1>
                <p className="mt-1 text-[11px] text-[#E9E4D8]/70">
                  روی هر طرح بزن تا تمام‌صفحه روی گوشی ببینی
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
                آزمایشگاه خصوصی UI/UX انرژی ماساژ (غیرقابل ایندکس در گوگل)
              </span>
              <h1 className="text-xl font-black text-white">
                مقایسه ۱۰ چیدمان لندینگ موبایل (نسخه فعلی + نسخه شفاف‌تر + ۸ طرح
                جدید)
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

                {/* قاب واقعی گوشی 375px */}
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
