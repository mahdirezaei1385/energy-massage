import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flower2,
  Leaf,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  EAST_TEHRAN_AREAS,
  MAP_APPS,
  PHONES,
  SALON_GALLERY,
  SITE,
  SITE_IMAGES,
} from "@/data/site";
import { CATEGORIES, SERVICES } from "@/data/services";
import { FAQS } from "@/data/faqs";
import { ARTICLES } from "@/data/articles";
import { faNum, toman } from "@/lib/format";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "ماساژ شرق تهران | بهترین مرکز ماساژ تهرانپارس (بانوان و آقایان)",
  description:
    "به دنبال بهترین مرکز ماساژ شرق تهران هستید؟ مرکز تخصصی انرژی ماساژ در تهرانپارس (فرجام شرقی) با ۱۰ سال سابقه، بخش‌های کاملاً مجزای بانوان و آقایان، ۲۲ خدمت تخصصی و روغن‌های ۱۰۰٪ طبیعی.",
  alternates: { canonical: "/massage-east-tehran" },
  openGraph: {
    title: "ماساژ شرق تهران | مرکز تخصصی انرژی ماساژ در تهرانپارس",
    description:
      "ماساژ ریلکسی، سوئدی، درمانی، دیپ تیشو، تاکسن تراپی، سنگ داغ و فیشیال VIP در شرق تهران با رزرو آنلاین بدون پیش‌پرداخت.",
    images: [{ url: SITE_IMAGES.salonReal2 }],
  },
};

export default function EastTehranPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "صفحه اصلی", url: "/" },
            { name: "ماساژ شرق تهران", url: "/massage-east-tehran" },
          ]),
          buildFaqSchema(FAQS),
        ]}
      />
      <SiteHeader />

      <main className="pt-20 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
          <nav
            aria-label="مسیر صفحه"
            className="flex items-center gap-2 text-[11.5px] font-bold text-[#526155]"
          >
            <Link href="/" className="hover:text-[#1F3825]">
              صفحه اصلی
            </Link>
            <span>/</span>
            <span className="text-[#A9885C]">ماساژ شرق تهران</span>
          </nav>

          {/* HERO CARD */}
          <section className="mt-5 grid gap-7 rounded-[1.75rem] border border-[#E2DDD2] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:items-stretch lg:gap-10 lg:p-9">
            <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE4] px-3.5 py-1.5 text-[11px] font-extrabold text-[#1F3825]">
                  <MapPin size={13} className="text-[#A9885C]" />
                  شرق تهران • تهرانپارس، فرجام شرقی، پلاک ۱۵۶
                </span>
                <h1 className="mt-4 text-[22px] font-black leading-[1.6] text-[#162419] sm:text-[30px] sm:leading-[1.45] lg:text-[32px]">
                  بهترین مرکز{" "}
                  <span className="text-[#A9885C]">ماساژ شرق تهران</span>؛ تجربه
                  تخصصی در انرژی ماساژ تهرانپارس
                </h1>
                <p className="mt-3 text-[13px] leading-[2] text-[#526155] sm:text-[14.5px] sm:leading-8">
                  اگر در محدوده <strong>شرق تهران</strong> (تهرانپارس، فرجام،
                  نارمک، رسالت، حکیمیه، هروی یا پیروزی) به دنبال یک مرکز ماساژ
                  معتبر، آرام، کاملاً بهداشتی و دارای بخش‌های مجزای بانوان و
                  آقایان هستید، مرکز تخصصی <strong>انرژی ماساژ</strong> با ۱۰ سال
                  سابقه درخشان و ۲۲ خدمت تخصصی در خدمت شماست.
                </p>

                {/* باکس پاسخ سریع ویژه سئوی هوش مصنوعی (GEO) */}
                <div className="mt-5 rounded-2xl border border-[#C2A477]/45 bg-[#FBF9F3] p-4 sm:p-5">
                  <div className="flex items-center gap-1.5 text-[12px] font-extrabold text-[#1F3825]">
                    <Sparkles size={14} className="text-[#A9885C]" />
                    اطلاعات سریع مرکز تخصصی انرژی ماساژ شرق تهران
                  </div>
                  <ul className="mt-3 grid gap-2 text-[11.5px] leading-6 text-[#526155] sm:grid-cols-2 sm:text-[12.5px]">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-[#60755C]"
                      />
                      <span>ساعت کاری: همه‌روزه ۱۲:۰۰ تا ۲۴:۰۰</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-[#60755C]"
                      />
                      <span>شروع تعرفه ماساژ: از ۸۰۰ هزار تومان</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-[#60755C]"
                      />
                      <span>بخش بانوان (ماسور خانم) و آقایان (ماسور آقا)</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-[#60755C]"
                      />
                      <span>رزرو آنلاین بدون پیش‌پرداخت + تسویه در سالن</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/#booking"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F3825] px-6 py-3 text-[13px] font-extrabold text-[#F8F6F1] transition hover:bg-[#142618]"
                  >
                    <CalendarDays size={15} />
                    رزرو آنلاین نوبت در انرژی ماساژ
                  </Link>
                  <a
                    href={`tel:${PHONES[0].tel}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D8D2C2] bg-white px-5 py-3 text-[13px] font-extrabold text-[#1F3825] transition hover:border-[#1F3825]"
                  >
                    <Phone size={15} />
                    <span dir="ltr" className="ltr-num">
                      {PHONES[0].label}
                    </span>
                  </a>
                </div>
              </div>

              {/* نوار ساعات کاری و مسیریاب‌ها هم‌تراز با پایین تصویر */}
              <div className="mt-6 flex flex-col gap-2.5 rounded-2xl border border-[#E2DDD2] bg-[#F8F6F1] px-4 py-3.5 text-[11.5px] font-bold text-[#1F3825] sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  <Clock size={14} className="shrink-0 text-[#60755C]" />
                  {SITE.hoursText} ({SITE.hoursSubtext})
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {MAP_APPS.map((m, idx) => (
                    <a
                      key={m.id}
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] transition ${
                        idx === 0
                          ? "bg-[#1F3825] text-[#F8F6F1] hover:bg-[#142618]"
                          : "border border-[#D8D2C2] bg-white text-[#526155] hover:border-[#1F3825] hover:text-[#1F3825]"
                      }`}
                    >
                      {idx === 0 && <Navigation size={11} />}
                      {m.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-[360px] lg:col-span-5 lg:max-w-none">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-[#142618] shadow-[0_24px_54px_-24px_rgba(20,38,24,0.38)] ring-1 ring-[#E2DDD2] lg:aspect-auto lg:min-h-[470px] lg:h-full">
                <Image
                  src={SITE_IMAGES.salonReal2}
                  alt="فضای واقعی اتاق ماساژ و دستگاه‌های تخصصی مرکز انرژی ماساژ در شرق تهران (تهرانپارس)"
                  fill
                  priority
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 360px, 460px"
                  className="object-cover object-bottom"
                />
              </div>
            </div>
          </section>

          {/* WOMEN & MEN SEPARATE SECTIONS */}
          <section className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E2DDD2] bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFECE4] text-[#1F3825]">
                  <Flower2 size={20} />
                </span>
                <h2 className="text-[17px] font-black text-[#162419]">
                  ماساژ بانوان شرق تهران (ماسور خانم)
                </h2>
              </div>
              <p className="mt-3 text-[13px] leading-8 text-[#526155]">
                بخش بانوان انرژی ماساژ در شرق تهران دارای فضای کاملاً مجزا،
                آرام و امن است. تمامی جلسات ماساژ ریلکسی، سوئدی، سنگ داغ،
                تاکسن‌تراپی و فیشیال صورت بانوان صرفاً توسط ماسورها و متخصصان
                مجرب خانم با رعایت حداکثری بهداشت و پک یک‌بارمصرف انجام می‌شود.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2DDD2] bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFECE4] text-[#1F3825]">
                  <Leaf size={20} />
                </span>
                <h2 className="text-[17px] font-black text-[#162419]">
                  ماساژ آقایان شرق تهران (ماسور آقا)
                </h2>
              </div>
              <p className="mt-3 text-[13px] leading-8 text-[#526155]">
                در بخش تخصصی آقایان در تهرانپارس، ماسورهای حرفه‌ای آقا با
                مدارک رسمی فدراسیون جهانی و فنی‌وحرفه‌ای آماده ارائه خدمات
                ماساژ دیپ‌تیشو، درمانی، ریکاوری ورزشی، گان ماساژ، گراستون،
                بادکش گرم و سرد و فیشیال پوست آقایان هستند.
              </p>
            </div>
          </section>

          {/* REAL SALON GALLERY */}
          <section className="mt-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] font-black text-[#162419] sm:text-[22px]">
                فضای واقعی پذیرش و اتاق‌های انرژی ماساژ در تهرانپارس
              </h2>
              <span className="text-[11px] font-bold text-[#60755C]">
                محیط آرام، بهداشتی و کاملاً مجزا
              </span>
            </div>
            <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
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
          </section>

          {/* NEIGHBORHOOD COVERAGE */}
          <section className="mt-10">
            <h2 className="text-[20px] font-black text-[#162419] sm:text-[26px]">
              پوشش و دسترسی سریع از محله‌های شرق تهران
            </h2>
            <p className="mt-2 text-[13px] leading-7 text-[#526155] sm:text-sm">
              به دلیل موقعیت مرکزی سالن در خیابان فرجام شرقی (بین گلشنی و
              باغدارنیا)، مراجعه‌کنندگان از سراسر شرق و شمال‌شرق تهران به‌راحتی
              به مرکز انرژی ماساژ دسترسی دارند:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {EAST_TEHRAN_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="rounded-2xl border border-[#E2DDD2] bg-white p-4"
                >
                  <h3 className="text-[14px] font-extrabold text-[#1F3825]">
                    ماساژ نزدیک {area.name}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-6 text-[#526155]">
                    {area.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* FULL PRICE TABLE FOR SEO & AI CITATIONS */}
          <section className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-[20px] font-black text-[#162419] sm:text-[26px]">
                  جدول شفاف قیمت ماساژ در شرق تهران (انرژی ماساژ)
                </h2>
                <p className="mt-1 text-[12.5px] text-[#526155] sm:text-sm">
                  همه قیمت‌ها شفاف و بدون هزینه پنهان هستند؛ روی هر خدمت کلیک
                  کنید تا جزئیات کامل آن را ببینید.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#1F3825] hover:text-[#A9885C]"
              >
                صفحه کامل خدمات
                <ArrowLeft size={14} />
              </Link>
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E2DDD2] bg-white shadow-sm">
              <table className="w-full min-w-[600px] text-right text-[12.5px] sm:text-[13.5px]">
                <thead className="bg-[#142618] text-[#F8F6F1]">
                  <tr>
                    <th className="px-4 py-3.5 font-extrabold">نام خدمت</th>
                    <th className="px-4 py-3.5 font-extrabold">دسته‌بندی</th>
                    <th className="px-4 py-3.5 font-extrabold">مدت / نوع</th>
                    <th className="px-4 py-3.5 font-extrabold">تعرفه (تومان)</th>
                    <th className="px-4 py-3.5 font-extrabold">اقدام</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE4]">
                  {SERVICES.map((s) => {
                    const cat = CATEGORIES.find((c) => c.id === s.cat);
                    return (
                      <tr key={s.id} className="hover:bg-[#FBF9F3]">
                        <td className="px-4 py-3 font-extrabold text-[#162419]">
                          <Link
                            href={`/services/${s.slug}`}
                            className="hover:text-[#A9885C]"
                          >
                            {s.name}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-[#526155]">
                          {cat?.label}
                        </td>
                        <td className="px-4 py-3 text-[#526155]">
                          {s.duration}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-black text-[#1F3825]">
                          {toman(s.price)}
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href={
                              s.cat === "extra"
                                ? `/?extra=${s.id}#booking`
                                : `/?service=${s.id}#booking`
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-[#EFECE4] px-3 py-1 text-[11px] font-extrabold text-[#1F3825] transition hover:bg-[#1F3825] hover:text-[#F8F6F1]"
                          >
                            رزرو نوبت
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* RELATED ARTICLES */}
          <section className="mt-12">
            <h2 className="text-[20px] font-black text-[#162419] sm:text-[24px]">
              مطالب پیشنهادی پیش از مراجعه به مرکز ماساژ شرق تهران
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {ARTICLES.slice(0, 3).map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="rounded-2xl border border-[#E2DDD2] bg-white p-5 transition hover:border-[#C2A477] hover:shadow-md"
                >
                  <span className="text-[10.5px] font-extrabold text-[#A9885C]">
                    {a.category} • {a.readTime}
                  </span>
                  <h3 className="mt-2 text-[14.5px] font-extrabold leading-7 text-[#162419]">
                    {a.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-6 text-[#526155]">
                    {a.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="mt-12">
            <h2 className="text-[20px] font-black text-[#162419] sm:text-[24px]">
              سوالات متداول درباره ماساژ در شرق تهران
            </h2>
            <div className="mt-4">
              <FaqAccordion items={FAQS} defaultOpen={0} />
            </div>
          </section>

          {/* BOTTOM CTA */}
          <section className="grain mt-12 overflow-hidden rounded-[1.75rem] bg-[#142618] p-6 text-center text-[#F8F6F1] sm:p-10">
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-bold text-[#C2A477]">
                <ShieldCheck size={13} />
                رزرو آنلاین بدون پیش‌پرداخت — {faNum(10)} سال تجربه
              </span>
              <h2 className="mt-3 text-[20px] font-black sm:text-[28px]">
                آماده تجربه بهترین ماساژ در شرق تهران هستید؟
              </h2>
              <p className="mt-2 text-[12.5px] leading-7 text-[#F8F6F1]/75 sm:text-sm">
                همین حالا خدمت دلخواه خود را آنلاین رزرو کنید یا برای مشاوره
                رایگان تلفنی تماس بگیرید.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/#booking"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] to-[#D9BE93] px-7 py-3 text-[13px] font-black text-[#142618]"
                >
                  <CalendarDays size={16} />
                  رزرو آنلاین نوبت
                </Link>
                <a
                  href={`tel:${PHONES[0].tel}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[13px] font-bold text-white hover:bg-white/10"
                >
                  <Phone size={15} />
                  <span>تماس:</span>
                  <span dir="ltr" className="ltr-num">
                    {PHONES[0].label}
                  </span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
