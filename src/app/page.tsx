import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CalendarDays,
  ChevronLeft,
  Clock,
  Droplets,
  Flower2,
  Leaf,
  Lock,
  MapPin,
  Navigation,
  Newspaper,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import {
  ACTIVE_SOCIALS,
  CREDENTIALS,
  EAST_TEHRAN_AREAS,
  MAP_APPS,
  PHONES,
  SALON_GALLERY,
  SITE,
  SITE_IMAGES,
  TRUST_BADGES,
} from "@/data/site";
import { OIL_POINTS } from "@/data/oils";
import { INITIAL_REVIEWS, computeReviewStats } from "@/data/reviews";
import { ARTICLES } from "@/data/articles";
import { FAQS } from "@/data/faqs";
import { buildFaqSchema } from "@/lib/schema";
import { faNum } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  Fern,
  OilPointIcon,
  SocialIcon,
  TrustIcon,
} from "@/components/Icons";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { OilQuickCards } from "@/components/OilQuickCards";
import { BookingSection } from "@/components/BookingSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";

function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  sub,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DDD2] bg-white px-3 py-1 text-[10.5px] font-bold text-[#60755C] shadow-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs">
        <Icon size={13} className="text-[#C2A477]" />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-[20px] font-black leading-[1.6] text-[#162419] sm:mt-4 sm:text-[28px] sm:leading-[1.45] lg:text-[34px]">
        {title}
      </h2>
      {sub && (
        <p className="mx-auto mt-2 max-w-2xl text-[12px] leading-[1.95] text-[#526155] sm:mt-3 sm:text-sm sm:leading-8 lg:text-[15px]">
          {sub}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const reviewStats = computeReviewStats(INITIAL_REVIEWS);
  const featuredArticles = ARTICLES.slice(0, 3);

  return (
    <>
      <JsonLd data={buildFaqSchema(FAQS)} />
      <SiteHeader darkHero />

      <main>
        {/* HERO */}
        <section
          id="home"
          className="grain relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#142618] pb-14 pt-[86px] sm:pb-20 sm:pt-[112px] lg:block lg:min-h-0 lg:pb-24 lg:pt-[132px]"
        >
          {/* پس‌زمینه شفاف و گرم واقعی سالن در موبایل با کنتراست سینمایی بالا برای خوانایی کامل متن */}
          <div
            className="pointer-events-none absolute inset-0 lg:hidden"
            aria-hidden="true"
          >
            <Image
              src={SITE_IMAGES.salonReal2}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_24%] brightness-[0.66] contrast-[1.08] saturate-[1.06]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(12,24,15,0.78) 0%, rgba(14,28,17,0.42) 22%, rgba(16,32,20,0.70) 48%, rgba(20,38,24,0.95) 72%, #142618 90%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 92% 44% at 50% 42%, rgba(12,24,15,0.62) 0%, transparent 100%)",
              }}
            />
          </div>

          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "radial-gradient(60rem 40rem at 85% -10%, rgba(96,117,92,0.35), transparent 60%), radial-gradient(50rem 36rem at -10% 110%, rgba(194,164,119,0.18), transparent 55%), linear-gradient(180deg,#142618 0%,#16291B 55%,#142618 100%)",
            }}
          />
          <Fern className="pointer-events-none absolute -left-12 top-14 hidden h-[260px] w-auto rotate-[22deg] text-[#60755C]/15 sm:h-[430px] lg:block" />
          <Fern className="pointer-events-none absolute -right-16 bottom-10 hidden h-[230px] w-auto -rotate-[18deg] text-[#C2A477]/10 sm:h-[380px] lg:block" />
          <div className="orb pointer-events-none absolute right-[6%] top-[5%] hidden h-44 w-44 rounded-full bg-[#60755C]/25 blur-3xl sm:h-72 sm:w-72 lg:block" />
          <div
            className="orb pointer-events-none absolute bottom-[10%] left-[2%] hidden h-52 w-52 rounded-full bg-[#C2A477]/15 blur-3xl sm:h-80 sm:w-80 lg:block"
            style={{ animationDelay: "4s" }}
          />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
              <div className="text-center lg:col-span-7 lg:text-right">
                {/* نشان موقعیت و امتیاز رضایت یکپارچه بالای عنوان */}
                <div className="hero-in flex flex-col items-center gap-2.5 lg:items-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2A477]/35 bg-[#142618]/65 px-3.5 py-1.5 text-[10.5px] font-bold text-[#EFECE4] shadow-sm backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs lg:border-white/15 lg:bg-white/[0.06]">
                    <Sparkles size={12} className="shrink-0 text-[#C2A477]" />
                    تهرانپارس (فرجام شرقی) • بخش‌های کاملاً مجزای آقایان و بانوان
                  </span>

                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#142618]/65 px-3.5 py-1 text-[10.5px] font-bold text-[#F8F6F1] backdrop-blur-md lg:hidden">
                    <span className="inline-flex items-center gap-1">
                      <Star
                        size={11}
                        className="fill-[#C2A477] text-[#C2A477]"
                      />
                      <span dir="ltr" className="ltr-num text-[#F8F6F1]">
                        {reviewStats.formatted}
                      </span>
                      <span>از ۵</span>
                    </span>
                    <span className="h-3 w-[1px] bg-white/25" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} className="text-[#C2A477]" />
                      همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰
                    </span>
                  </div>
                </div>

                <h1
                  className="hero-in mt-5 text-[20px] font-black leading-[1.68] text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.8)] min-[390px]:text-[22px] sm:mt-6 sm:text-[31px] sm:leading-[1.52] lg:text-[31px] lg:text-[#F8F6F1] lg:drop-shadow-none xl:text-[39px]"
                  style={{ animationDelay: "0.08s" }}
                >
                  <span className="block">
                    مرکز تخصصی{" "}
                    <span className="bg-gradient-to-l from-[#D4B788] via-[#F2E0BC] to-[#D4B788] bg-clip-text text-transparent">
                      ماساژ شرق تهران
                    </span>
                    ؛
                  </span>
                  <span className="mt-1 block whitespace-nowrap">
                    بازگشت به آرامش عمیق و تعادل بدن
                  </span>
                </h1>

                <p
                  className="hero-in mx-auto mt-3.5 max-w-[350px] text-[12.5px] font-medium leading-[2] text-[#F8F6F1] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:mt-4 sm:max-w-xl sm:text-[15px] sm:leading-9 lg:mx-0 lg:font-normal lg:text-[#F8F6F1]/82 lg:drop-shadow-none"
                  style={{ animationDelay: "0.16s" }}
                >
                  <strong>انرژی ماساژ</strong> در تهرانپارس؛ ۱۰ سال تجربه تخصصی
                  با مدارک بین‌المللی و روغن‌های ۱۰۰٪ طبیعی اختصاصی برای ماساژ
                  درمانی، ریلکسی، سوئدی، تاکسن‌تراپی، سنگ داغ و فیشیال.
                </p>

                <div
                  className="hero-in mx-auto mt-6 flex max-w-[340px] flex-col gap-2.5 sm:mt-7 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3 lg:mx-0 lg:justify-start"
                  style={{ animationDelay: "0.24s" }}
                >
                  <a
                    id="hero-booking-cta"
                    href="#booking"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] via-[#DFC69B] to-[#D9BE93] px-7 py-3.5 text-[13.5px] font-black text-[#142618] shadow-[0_16px_38px_-10px_rgba(194,164,119,0.75)] ring-1 ring-[#F8F6F1]/30 transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-14px_rgba(194,164,119,0.85)] active:scale-[0.98] sm:px-8 sm:py-4 sm:text-[15px]"
                  >
                    <CalendarDays size={16} />
                    رزرو آنلاین نوبت
                  </a>
                  <a
                    href="#services"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#C2A477]/40 bg-[#142618]/75 px-7 py-3 text-[12.5px] font-bold text-[#F8F6F1] backdrop-blur-md transition-all hover:border-[#C2A477]/70 hover:bg-[#1F3825]/85 active:scale-[0.98] sm:px-8 sm:py-4 sm:text-[15px] lg:border-[#F8F6F1]/25 lg:bg-white/[0.06]"
                  >
                    مشاهده لیست خدمات و قیمت‌ها
                    <ChevronLeft size={15} />
                  </a>
                </div>

                <p
                  className="hero-in mt-3.5 flex items-center justify-center gap-1.5 px-2 text-[9.5px] leading-5 text-[#F8F6F1]/72 min-[390px]:text-[10.5px] sm:mt-5 sm:gap-2 sm:px-0 sm:text-xs lg:justify-start"
                  style={{ animationDelay: "0.32s" }}
                >
                  <ShieldCheck size={13} className="shrink-0 text-[#C2A477]" />
                  رزرو بدون پیش‌پرداخت؛ تسویه کامل پس از جلسه در سالن انجام
                  می‌شود.
                </p>
              </div>

              {/* تصویر تمام‌قد عمودی سالن در دسکتاپ */}
              <div
                className="hero-in relative mx-auto hidden w-full max-w-[390px] lg:col-span-5 lg:block"
                style={{ animationDelay: "0.28s" }}
              >
                <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2.2rem] border border-[#C2A477]/30" />
                <div className="relative aspect-[2/3] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.78)] ring-1 ring-white/15">
                  <Image
                    src={SITE_IMAGES.salonReal}
                    alt="فضای واقعی، آرام و بهداشتی اتاق ماساژ مرکز انرژی ماساژ در شرق تهران (تهرانپارس)"
                    fill
                    priority
                    sizes="390px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142618]/45 via-transparent to-transparent" />
                </div>
                <div className="float-slower absolute -right-4 bottom-12 rounded-2xl border border-white/15 bg-[#142618]/88 px-4 py-3 shadow-xl backdrop-blur-md">
                  <span className="flex gap-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        size={12}
                        className="fill-[#C2A477] text-[#C2A477]"
                      />
                    ))}
                  </span>
                  <span className="mt-1 block text-[13px] font-extrabold text-[#F8F6F1]">
                    <span dir="ltr" className="ltr-num">
                      {reviewStats.formatted}
                    </span>{" "}
                    از ۵
                  </span>
                  <span className="block text-[10px] text-[#F8F6F1]/65">
                    رضایت مراجعه‌کنندگان
                  </span>
                </div>
              </div>
            </div>

            <div
              className="hero-in mt-7 grid grid-cols-2 gap-2 rounded-2xl border border-white/12 bg-[#142618]/55 p-2.5 backdrop-blur-md sm:mt-9 sm:gap-3 sm:p-4 lg:mt-14 lg:grid-cols-4 lg:gap-4 lg:bg-white/[0.06] lg:p-5"
              style={{ animationDelay: "0.4s" }}
            >
              {TRUST_BADGES.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-2 py-2 sm:gap-3 sm:bg-transparent sm:px-2 sm:py-2"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C2A477]/15 text-[#C2A477] ring-1 ring-[#C2A477]/30 sm:h-10 sm:w-10">
                    <TrustIcon name={t.icon} size={15} />
                  </span>
                  <span className="text-right text-[10.5px] font-bold leading-4 text-[#F8F6F1]/92 sm:text-[13px] sm:leading-5">
                    {t.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-[-1px] left-0 h-[26px] w-full text-[#F8F6F1] sm:h-[50px]"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0 70 L0 38 C 220 66 470 8 720 24 C 970 40 1220 62 1440 26 L1440 70 Z"
            />
          </svg>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="relative scroll-mt-20 py-10 sm:scroll-mt-24 sm:py-16 lg:py-20"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-96"
            style={{
              background:
                "radial-gradient(46rem 24rem at 90% 0%, rgba(96,117,92,0.09), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              icon={Sparkles}
              eyebrow="منوی شفاف خدمات و تعرفه‌ها"
              title={
                <>
                  خدمات و تعرفه‌های{" "}
                  <span className="text-[#A9885C]">انرژی ماساژ شرق تهران</span>
                </>
              }
              sub="۲۲ خدمت تخصصی ماساژ، فیشیال و خدمات تکمیلی در تهرانپارس؛ همه با روغن‌های طبیعی اختصاصی، حوله ضدعفونی‌شده، پک یک‌بارمصرف و مشاوره رایگان پیش از جلسه."
            />
            <ServicesShowcase />
          </div>
        </section>

        {/* SIGNATURE OILS */}
        <section
          id="oils"
          className="relative scroll-mt-20 overflow-hidden bg-[#EFECE4] py-10 sm:scroll-mt-24 sm:py-16 lg:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(50rem 32rem at 10% 100%, rgba(194,164,119,0.22), transparent 60%), radial-gradient(40rem 26rem at 95% 0%, rgba(96,117,92,0.14), transparent 55%)",
            }}
          />
          <Fern className="pointer-events-none absolute -left-12 top-10 h-56 w-auto rotate-[26deg] text-[#60755C]/15 sm:h-80" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D2C2] bg-white/85 px-3 py-1 text-[10.5px] font-bold text-[#60755C] shadow-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs">
                  <Droplets size={13} className="text-[#C2A477]" />
                  امضای اختصاصی انرژی ماساژ
                </span>
                <h2 className="mt-3 text-[20px] font-black leading-[1.6] text-[#162419] sm:mt-4 sm:text-[28px] sm:leading-[1.45] lg:text-[34px]">
                  روغن‌های طبیعی با{" "}
                  <span className="text-[#A9885C]">برند اختصاصی</span> انرژی
                  ماساژ
                </h2>
                <p className="mt-2.5 text-[12.5px] leading-[2] text-[#526155] sm:mt-4 sm:text-[15px] sm:leading-8">
                  در انرژی ماساژ، روغن فقط یک ابزار نیست؛ بخشی از درمان است.
                  روغن‌های ما به‌صورت اختصاصی، در دسته‌های کوچک و با روش پرس سرد
                  تهیه می‌شوند تا عطر، لطافت و خواص گیاه دست‌نخورده باقی بماند و
                  هر جلسه با روغن گرم و متناسب با پوست شما آغاز شود.
                </p>

                <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
                  {OIL_POINTS.map((p) => (
                    <div
                      key={p.title}
                      className="flex items-start gap-3 sm:gap-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2DDD2] bg-white text-[#60755C] shadow-sm sm:h-12 sm:w-12 sm:rounded-2xl">
                        <OilPointIcon name={p.icon} size={18} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-extrabold leading-6 text-[#162419] sm:text-[15px] sm:leading-7">
                          {p.title}
                        </div>
                        <div className="mt-0.5 text-[11.5px] leading-6 text-[#526155] sm:mt-1 sm:text-[13px]">
                          {p.sub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 sm:mt-7">
                  <div className="text-[12.5px] font-extrabold text-[#162419] sm:text-sm">
                    انتخاب روغن اختصاصی برای جلسه شما:
                  </div>
                  <OilQuickCards />
                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[10.5px] leading-5 text-[#526155] sm:text-xs">
                    <Wallet size={13} className="shrink-0 text-[#60755C]" />
                    با کلیک روی هر روغن، مستقیماً به رزرو آنلاین شما اضافه
                    می‌شود.
                  </p>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[420px]">
                <div className="absolute -inset-3 hidden -translate-x-4 translate-y-4 rounded-b-[2.6rem] rounded-t-full border border-[#60755C]/30 lg:block" />
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] shadow-[0_30px_70px_-28px_rgba(96,117,92,0.5)] ring-1 ring-[#E2DDD2] lg:rounded-b-[2.4rem] lg:rounded-t-full">
                  <Image
                    src={SITE_IMAGES.signatureOils}
                    alt="روغن‌های ماساژ ۱۰۰٪ طبیعی پرس سرد سیاه‌دانه، لوندر و بادام شیرین اختصاصی انرژی ماساژ"
                    fill
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 420px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full border border-[#E2DDD2] bg-white/90 px-2.5 py-1 text-[9px] font-extrabold text-[#1F3825] backdrop-blur-sm lg:hidden">
                    <ShieldCheck size={10} className="text-[#60755C]" />
                    ۱۰۰٪ طبیعی • فاقد پارابن
                  </span>
                </div>
                <div className="float-slower absolute -right-4 bottom-16 hidden items-center gap-3 rounded-2xl border border-[#E2DDD2] bg-white/95 px-4 py-3 shadow-xl backdrop-blur lg:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F3825] text-[#C2A477]">
                    <ShieldCheck size={17} />
                  </span>
                  <span>
                    <span className="block text-[13px] font-extrabold text-[#162419]">
                      ۱۰۰٪ طبیعی و خالص
                    </span>
                    <span className="block text-[10px] text-[#526155]">
                      فاقد پارابن و اسانس شیمیایی
                    </span>
                  </span>
                </div>
                <div className="absolute -left-3 top-10 hidden h-20 w-20 -rotate-6 items-center justify-center rounded-full border border-[#C2A477]/50 bg-[#142618] text-center shadow-xl lg:flex">
                  <span className="text-[9px] font-bold leading-4 text-[#C2A477]">
                    تولید اختصاصی
                    <br />
                    انرژی ماساژ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & EAST TEHRAN LOCAL SEO */}
        <section
          id="about"
          className="relative scroll-mt-20 py-10 sm:scroll-mt-24 sm:py-16 lg:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(44rem 28rem at 88% 8%, rgba(96,117,92,0.1), transparent 60%), radial-gradient(40rem 26rem at 0% 100%, rgba(194,164,119,0.12), transparent 55%)",
            }}
          />
          <Fern className="pointer-events-none absolute -right-14 top-4 h-64 w-auto -rotate-[24deg] text-[#60755C]/15 sm:h-80" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DDD2] bg-white px-3 py-1 text-[10.5px] font-bold text-[#60755C] shadow-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs">
                  <Leaf size={13} className="text-[#C2A477]" />
                  درباره انرژی ماساژ در شرق تهران
                </span>
                <h2 className="mt-3 text-[20px] font-black leading-[1.6] text-[#162419] sm:mt-4 sm:text-[28px] sm:leading-[1.45] lg:text-[32px]">
                  پناهگاه آرامش و{" "}
                  <span className="text-[#A9885C]">ماساژ تخصصی شرق تهران</span>
                </h2>
                <p className="mt-3 text-[12.5px] leading-[2] text-[#526155] sm:text-[15px] sm:leading-8">
                  مرکز تخصصی انرژی ماساژ با یک دهه تجربه در قلب تهرانپارس
                  (خیابان فرجام شرقی)، جایی است که تخصص آناتومی، آرامش محیطی و
                  طبیعت کنار هم قرار گرفته‌اند تا خستگی و گرفتگی را از تن شما
                  بیرون کنند.
                </p>
                <p className="mt-2.5 text-[12.5px] leading-[2] text-[#526155] sm:text-[15px] sm:leading-8">
                  باور ما این است که یک جلسه ماساژ استاندارد، فقط فشار دست نیست؛
                  ترکیبی از ماسور حرفه‌ای، فضای کاملاً بهداشتی و مجزا برای
                  آقایان و بانوان، روغن ۱۰۰٪ طبیعی و احترام به حریم شخصی شماست.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { title: "۱۰ سال", sub: "سابقه تخصصی" },
                    { title: "پک بهداشتی", sub: "یک‌بارمصرف" },
                    { title: "رزرو آنلاین", sub: "بدون پیش‌پرداخت" },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex flex-col items-center justify-center rounded-2xl border border-[#E2DDD2] bg-white px-2 py-3 text-center shadow-sm sm:px-3 sm:py-3.5"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EFECE4] text-[#A9885C] sm:h-8 sm:w-8">
                        <ShieldCheck size={14} />
                      </span>
                      <span className="mt-1.5 text-[11px] font-black leading-4 text-[#1F3825] sm:text-xs">
                        {item.title}
                      </span>
                      <span className="mt-0.5 text-[9.5px] font-bold leading-4 text-[#526155] sm:text-[10.5px]">
                        {item.sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grain relative overflow-hidden rounded-[1.5rem] bg-[#142618] p-5 text-[#F8F6F1] shadow-[0_30px_80px_-30px_rgba(20,38,24,0.6)] sm:rounded-[1.75rem] sm:p-7">
                <Fern className="pointer-events-none absolute -bottom-14 -left-10 h-56 w-auto rotate-12 text-[#60755C]/25 sm:h-64" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#60755C]/20 blur-3xl" />
                <div className="relative">
                  <h3 className="flex items-center gap-2 text-[15px] font-extrabold sm:text-lg">
                    <Phone size={16} className="text-[#C2A477]" />
                    راه‌های ارتباطی و پذیرش
                  </h3>
                  <div className="mt-4 space-y-1.5">
                    {PHONES.map((p) => (
                      <a
                        key={p.tel}
                        href={`tel:${p.tel}`}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-4 py-2.5 transition hover:bg-white/[0.12] active:scale-[0.98]"
                      >
                        <span className="flex items-center gap-2 text-[13px] font-bold sm:text-[13.5px]">
                          <Phone size={13} className="text-[#C2A477]" />
                          <span dir="ltr" className="ltr-num">
                            {p.label}
                          </span>
                        </span>
                        <ChevronLeft size={13} className="text-[#F8F6F1]/45" />
                      </a>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-4">
                    <div className="text-[11px] font-bold text-[#F8F6F1]/65 sm:text-xs">
                      ما را در شبکه‌های اجتماعی و پیام‌رسان‌ها دنبال کنید:
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {ACTIVE_SOCIALS.map((s) => (
                        <a
                          key={s.id}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-2 py-3 transition hover:border-[#C2A477]/60 hover:bg-white/[0.1] active:scale-[0.96]"
                        >
                          <SocialIcon
                            id={s.id}
                            size={18}
                            className="text-[#C2A477]"
                          />
                          <span className="text-[11px] font-bold text-[#F8F6F1]/90">
                            {s.label}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-4">
                    <div className="flex items-start gap-2">
                      <MapPin
                        size={15}
                        className="mt-1 shrink-0 text-[#C2A477]"
                      />
                      <p className="text-[12px] leading-[1.9] text-[#F8F6F1]/85 sm:text-[13px] sm:leading-7">
                        {SITE.address}
                      </p>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {MAP_APPS.map((m) => (
                        <a
                          key={m.id}
                          href={m.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11.5px] transition active:scale-[0.98] ${
                            m.primary
                              ? "bg-gradient-to-l from-[#C2A477] to-[#D9BE93] font-black text-[#142618] hover:-translate-y-0.5"
                              : "border border-white/20 bg-white/[0.06] font-bold text-[#F8F6F1] hover:border-[#C2A477]/60 hover:bg-white/[0.12]"
                          }`}
                        >
                          {m.primary && <Navigation size={13} />}
                          {m.label}
                        </a>
                      ))}
                    </div>
                    <p className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-white/[0.06] py-2 text-[10.5px] font-bold text-[#F8F6F1]/75 sm:text-xs">
                      <Clock size={12} className="shrink-0 text-[#C2A477]" />
                      {SITE.hoursText} ({SITE.hoursSubtext})
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* بلوک فشرده، متقارن و سئومحور دسترسی محله‌های شرق تهران */}
            <div className="mt-6 rounded-[1.4rem] border border-[#E2DDD2] bg-white p-3.5 shadow-sm sm:mt-9 sm:rounded-[1.75rem] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-[13px] font-extrabold text-[#162419] sm:gap-2 sm:text-lg">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFECE4] text-[#1F3825] sm:h-9 sm:w-9 sm:rounded-xl">
                    <MapPin size={14} className="text-[#A9885C]" />
                  </span>
                  دسترسی آسان از شرق تهران
                </h3>
                <Link
                  href="/massage-east-tehran"
                  className="inline-flex items-center gap-1 rounded-full bg-[#EFECE4] px-3 py-1 text-[10px] font-extrabold text-[#1F3825] transition hover:bg-[#1F3825] hover:text-[#F8F6F1] sm:px-3.5 sm:py-1.5 sm:text-xs"
                >
                  راهنمای شرق تهران
                  <ArrowLeft size={12} />
                </Link>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 lg:grid-cols-3 lg:gap-3">
                {EAST_TEHRAN_AREAS.map((area) => (
                  <div
                    key={area.name}
                    className="rounded-xl border border-[#EFECE4] bg-[#F8F6F1] px-2.5 py-2 transition hover:border-[#C2A477]/60 sm:px-3.5 sm:py-2.5"
                  >
                    <div className="text-[11px] font-extrabold leading-4 text-[#1F3825] sm:text-[12.5px]">
                      {area.name}
                    </div>
                    <div className="mt-0.5 text-[9.5px] leading-[1.6] text-[#526155] sm:mt-1 sm:text-[11px] sm:leading-5">
                      {area.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BENTO TRUST GRID */}
            <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex h-full flex-col rounded-[1.5rem] border border-[#E2DDD2] bg-white p-5 sm:rounded-[1.75rem] sm:p-7 md:col-span-2 lg:col-span-1 lg:row-span-2">
                <span className="text-[10.5px] font-bold text-[#A9885C] sm:text-xs">
                  تجربه درخشان در شرق تهران
                </span>
                <div className="mt-2.5 flex items-end gap-2.5 sm:mt-3 sm:gap-3">
                  <span className="text-[44px] font-black leading-none text-[#C2A477] sm:text-6xl">
                    ۱۰
                  </span>
                  <span className="pb-1 text-[14px] font-extrabold leading-6 text-[#162419] sm:pb-1.5 sm:text-lg sm:leading-7">
                    سال تجربه تخصصی
                  </span>
                </div>
                <p className="mt-3 text-[12px] leading-[1.95] text-[#526155] sm:mt-4 sm:text-[13px] sm:leading-7">
                  یک دهه میزبانی از آرامش شما در تهرانپارس؛ هزاران جلسه ماساژ و
                  فیشیال تخصصی با تکنیک‌های استاندارد و رضایت پایدار
                  مراجعه‌کنندگان.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#EFECE4] pt-4 text-center sm:mt-5 sm:pt-5">
                  {[
                    ["۲۲", "خدمت تخصصی"],
                    ["۲", "بخش کاملاً مجزا"],
                    ["۷", "روز فعالیت در هفته"],
                  ].map(([n, l]) => (
                    <div key={l}>
                      <div className="text-lg font-black text-[#1F3825] sm:text-xl">
                        {n}
                      </div>
                      <div className="mt-0.5 text-[9.5px] leading-4 text-[#526155] sm:mt-1 sm:text-[10.5px]">
                        {l}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl ring-1 ring-[#E2DDD2] sm:mt-6 sm:rounded-2xl lg:mt-6 lg:aspect-auto lg:min-h-[190px] lg:flex-1">
                  <Image
                    src={SITE_IMAGES.hotStones}
                    alt="اجرای واقعی ماساژ سنگ داغ بازالت در فضای شمع‌کاری شده مرکز انرژی ماساژ شرق تهران"
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="h-full rounded-[1.5rem] border border-[#E2DDD2] bg-white p-5 sm:rounded-[1.75rem] sm:p-7 md:col-span-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFECE4] text-[#1F3825] sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Award size={18} />
                  </span>
                  <h3 className="text-[15px] font-extrabold text-[#162419] sm:text-lg">
                    تیم مجرب با مدارک رسمی و بین‌المللی
                  </h3>
                </div>
                <p className="mt-2.5 text-[12px] leading-[1.95] text-[#526155] sm:mt-3 sm:text-[13px] sm:leading-7">
                  ماسورهای انرژی ماساژ آموزش‌دیده، دارای مدارک رسمی معتبر و
                  آشنا به آناتومی عضلات هستند و تکنیک‌های استاندارد روز دنیا را
                  با دقت اجرا می‌کنند.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
                  {CREDENTIALS.map((c) => (
                    <div
                      key={c.title}
                      className="rounded-xl border border-[#EFECE4] bg-[#FDFCF9] p-2.5 text-center transition hover:border-[#C2A477]/60 sm:rounded-2xl sm:p-4"
                    >
                      <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#C2A477]/15 text-[#A9885C] sm:h-10 sm:w-10">
                        <TrustIcon name={c.icon} size={16} />
                      </span>
                      <div className="mt-2 text-[10.5px] font-extrabold leading-4 text-[#162419] sm:text-[13px] sm:leading-5">
                        {c.title}
                      </div>
                      <div className="mt-1 hidden text-[10.5px] leading-4 text-[#526155] sm:block">
                        {c.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-full rounded-[1.5rem] border border-[#E2DDD2] bg-[#EFECE4] p-5 sm:rounded-[1.75rem] sm:p-7 md:col-span-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1F3825] shadow-sm sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Users size={18} />
                  </span>
                  <h3 className="text-[15px] font-extrabold text-[#162419] sm:text-lg">
                    بخش‌های کاملاً مجزای آقایان و بانوان
                  </h3>
                </div>
                <p className="mt-2.5 text-[12px] leading-[1.95] text-[#526155] sm:mt-3 sm:text-[13px] sm:leading-7">
                  سالن در فضایی ثابت و مشخص در تهرانپارس فعالیت می‌کند؛ اتاق‌ها،
                  ورودی و تیم هر بخش کاملاً جدا، امن و بهداشتی است.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#1F3825] sm:px-4 sm:py-2 sm:text-xs">
                    <Flower2 size={13} className="text-[#A9885C]" />
                    بانوان — ماسور خانم
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#1F3825] sm:px-4 sm:py-2 sm:text-xs">
                    <Leaf size={13} className="text-[#A9885C]" />
                    آقایان — ماسور آقا
                  </span>
                  <span className="flex items-center gap-1.5 text-[10.5px] text-[#526155] sm:mr-2 sm:text-xs">
                    <Lock size={12} className="text-[#60755C]" />
                    حفظ کامل حریم خصوصی و پک بهداشتی یک‌بارمصرف
                  </span>
                </div>
              </div>
            </div>

            {/* نوار فشرده و متقارن تصاویر واقعی سالن (Lazy-loaded بدون تاثیر روی سرعت اولیه) */}
            <div className="mt-6 sm:mt-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#162419] sm:text-base">
                  <Sparkles size={14} className="text-[#A9885C]" />
                  نگاهی به فضای واقعی انرژی ماساژ
                </h3>
                <span className="text-[10.5px] font-bold text-[#60755C] sm:text-xs">
                  عکس‌های واقعی از پذیرش و اتاق‌های سالن تهرانپارس
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
                {SALON_GALLERY.map((item) => (
                  <figure
                    key={item.src}
                    className="group relative overflow-hidden rounded-2xl border border-[#E2DDD2] bg-[#142618] shadow-sm"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 1024px) 48vw, 24vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#142618]/85 via-[#142618]/15 to-transparent" />
                      <figcaption className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3">
                        <div className="text-[11px] font-extrabold leading-4 text-[#F8F6F1] sm:text-[12.5px]">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-[9.5px] text-[#E9E4D8]/80 sm:text-[10.5px]">
                          {item.sub}
                        </div>
                      </figcaption>
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section
          id="reviews"
          className="relative scroll-mt-20 overflow-hidden bg-[#EFECE4] py-10 sm:scroll-mt-24 sm:py-16 lg:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(46rem 30rem at 12% 0%, rgba(194,164,119,0.18), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              icon={Star}
              eyebrow="نظرات مراجعه‌کنندگان"
              title={
                <>
                  تجربه مراجعه‌کنندگان{" "}
                  <span className="text-[#A9885C]">انرژی ماساژ</span>
                </>
              }
            />
            <ReviewsSection initialReviews={INITIAL_REVIEWS} />
          </div>
        </section>

        {/* ARTICLES HUB PREVIEW */}
        <section
          id="articles"
          className="scroll-mt-20 py-10 sm:scroll-mt-24 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              icon={Newspaper}
              eyebrow="مجله سلامت و زیبایی انرژی ماساژ"
              title={
                <>
                  مقالات آموزشی{" "}
                  <span className="text-[#A9885C]">ماساژ و مراقبت پوست</span>
                </>
              }
              sub="مطالب تخصصی، کاربردی و شفاف برای انتخاب بهترین سبک ماساژ، شناخت روغن‌های طبیعی و مراقبت اصولی پوست در شرق تهران."
            />

            <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 lg:grid-cols-3">
              {featuredArticles.map((a) => (
                <article
                  key={a.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2DDD2] bg-white transition-all hover:-translate-y-1 hover:border-[#C2A477]/70 hover:shadow-[0_20px_48px_-22px_rgba(20,38,24,0.28)]"
                >
                  <Link
                    href={`/blog/${a.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#142618]"
                  >
                    <Image
                      src={a.image}
                      alt={a.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#C2A477]/15 px-3 py-1 text-[10px] font-extrabold text-[#A9885C]">
                        {a.category}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-[#526155]">
                        <Clock size={11} />
                        {a.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[14.5px] font-extrabold leading-7 text-[#162419] sm:text-[15.5px]">
                      <Link
                        href={`/blog/${a.slug}`}
                        className="transition group-hover:text-[#60755C]"
                      >
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-[12px] leading-[1.95] text-[#526155] sm:text-[13px] sm:leading-7">
                      {a.excerpt}
                    </p>
                    <div className="mt-4 pt-2">
                      <Link
                        href={`/blog/${a.slug}`}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#E2DDD2] py-2.5 text-[12px] font-extrabold text-[#1F3825] transition hover:border-[#1F3825] hover:bg-[#1F3825] hover:text-[#F8F6F1]"
                      >
                        مطالعه مقاله کامل
                        <ArrowLeft size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 text-center sm:mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F3825] px-6 py-3 text-[12.5px] font-extrabold text-[#F8F6F1] transition hover:bg-[#142618]"
              >
                مشاهده همه {faNum(ARTICLES.length)} مقاله تخصصی مجله انرژی ماساژ
                <ArrowLeft size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* BOOKING */}
        <section
          id="booking"
          className="relative scroll-mt-20 bg-gradient-to-b from-[#F8F6F1] via-[#EFECE4]/70 to-[#F8F6F1] py-10 sm:scroll-mt-24 sm:py-16 lg:py-20"
        >
          <div className="orb pointer-events-none absolute left-[6%] top-[10%] h-48 w-48 rounded-full bg-[#60755C]/10 blur-3xl sm:h-64 sm:w-64" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              icon={CalendarDays}
              eyebrow="رزرو سریع، واقعی و بدون پیش‌پرداخت"
              title={
                <>
                  رزرو <span className="text-[#A9885C]">آنلاین نوبت</span> در
                  انرژی ماساژ
                </>
              }
              sub="چهار قدم ساده تا آرامش؛ نوبت خود را برای فردا و روزهای آینده آنلاین ثبت کنید و مبلغ را پس از جلسه در سالن بپردازید."
            />
            <BookingSection />
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-20 py-10 sm:scroll-mt-24 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              icon={Leaf}
              eyebrow="پاسخ به پرسش‌های شما"
              title={
                <>
                  سوالات <span className="text-[#A9885C]">متداول</span>
                </>
              }
              sub="پیش از رزرو، پاسخ پرسش‌های پرتکرار درباره ماساژ در شرق تهران، بخش‌های مجزا و تعرفه‌ها را بخوانید."
            />
            <div className="mx-auto mt-6 max-w-3xl sm:mt-8">
              <FaqAccordion items={FAQS} defaultOpen={0} />
            </div>
            <div className="mx-auto mt-6 max-w-3xl sm:mt-8">
              <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E2DDD2] bg-[#EFECE4] px-5 py-4 text-center sm:flex-row sm:gap-4 sm:px-6 sm:py-5 sm:text-right">
                <p className="text-[12.5px] font-bold text-[#162419] sm:text-sm">
                  پاسخ پرسش خود را پیدا نکردید یا برای امروز نوبت فوری می‌خواهید؟
                </p>
                <a
                  href={`tel:${PHONES[0].tel}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#1F3825] px-5 py-2.5 text-[11.5px] font-extrabold text-[#F8F6F1] transition hover:bg-[#142618] active:scale-[0.97] sm:px-6 sm:text-xs"
                >
                  <Phone size={13} />
                  <span>تماس با سالن —</span>
                  <span dir="ltr" className="ltr-num">
                    {PHONES[0].label}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
