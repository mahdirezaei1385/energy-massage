import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Droplets,
  Info,
  Plus,
  Sparkles,
} from "lucide-react";
import { CATEGORIES, SERVICES } from "@/data/services";
import { OILS } from "@/data/oils";
import { SITE, SITE_IMAGES } from "@/data/site";
import { faNum, toman } from "@/lib/format";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "لیست خدمات و تعرفه ماساژ و فیشیال در شرق تهران (تهرانپارس)",
  description:
    "مشاهده کامل تعرفه ۲۲ خدمت تخصصی مرکز انرژی ماساژ در شرق تهران (تهرانپارس)؛ قیمت ماساژ ریلکسی، سوئدی، ترکیبی، درمانی، دیپ تیشو، تاکسن تراپی، سنگ داغ، فیشیال تخصصی، VIP و کربوکسی تراپی.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "خدمات و تعرفه‌های انرژی ماساژ در شرق تهران",
    description:
      "تعرفه شفاف تمامی خدمات ماساژ، فیشیال، خدمات تکمیلی و روغن‌های طبیعی اختصاصی در تهرانپارس.",
    images: [{ url: SITE_IMAGES.heroSanctuary }],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "صفحه اصلی", url: "/" },
          { name: "خدمات و تعرفه‌ها", url: "/services" },
        ])}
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
            <span className="text-[#A9885C]">خدمات و تعرفه‌ها</span>
          </nav>

          <div className="mt-5 rounded-[1.75rem] border border-[#E2DDD2] bg-white p-6 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE4] px-3.5 py-1 text-[11px] font-extrabold text-[#1F3825]">
              <Sparkles size={13} className="text-[#A9885C]" />
              تعرفه شفاف سال ۱۴۰۵ — شرق تهران (تهرانپارس)
            </span>
            <h1 className="mt-3 text-[22px] font-black leading-[1.6] text-[#162419] sm:text-[32px]">
              لیست کامل خدمات و تعرفه‌های{" "}
              <span className="text-[#A9885C]">{SITE.brandFa}</span>
            </h1>
            <p className="mt-2 max-w-3xl text-[13px] leading-8 text-[#526155] sm:text-[15px]">
              تمام ۲۲ خدمت ماساژ، فیشیال و خدمات تکمیلی در هر دو بخش کاملاً
              مجزای بانوان (ماسور خانم) و آقایان (ماسور آقا) با پک بهداشتی
              یک‌بارمصرف و روغن‌های گیاهی ارائه می‌شوند.
            </p>

            {/* پرش سریع به دسته‌بندی‌ها */}
            <div className="mt-5 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="rounded-full border border-[#E2DDD2] bg-[#F8F6F1] px-4 py-2 text-[12px] font-bold text-[#1F3825] transition hover:border-[#1F3825] hover:bg-[#1F3825] hover:text-[#F8F6F1]"
                >
                  {c.label}
                </a>
              ))}
              <a
                href="#signature-oils"
                className="rounded-full border border-[#C2A477]/60 bg-[#FBF9F3] px-4 py-2 text-[12px] font-bold text-[#A9885C] transition hover:bg-[#C2A477] hover:text-[#142618]"
              >
                روغن‌های اختصاصی
              </a>
            </div>
          </div>

          <div className="mt-10 space-y-12">
            {CATEGORIES.map((cat) => {
              const items = SERVICES.filter((s) => s.cat === cat.id);
              return (
                <section
                  key={cat.id}
                  id={cat.id}
                  className="scroll-mt-24"
                >
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E2DDD2] pb-3">
                    <div>
                      <h2 className="text-[19px] font-black text-[#162419] sm:text-[24px]">
                        {cat.label}
                      </h2>
                      <p className="mt-1 text-[12px] text-[#526155] sm:text-[13px]">
                        {cat.shortDesc}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#EFECE4] px-3 py-1 text-[11px] font-bold text-[#1F3825]">
                      {faNum(items.length)} خدمت
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-4 lg:grid-cols-3">
                    {items.map((s) => (
                      <article
                        key={s.id}
                        className="flex h-full flex-col rounded-2xl border border-[#E2DDD2] bg-white p-3 transition hover:-translate-y-0.5 hover:border-[#C2A477] hover:shadow-md sm:p-5"
                      >
                        <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFECE4] text-[#1F3825] sm:h-11 sm:w-11 sm:rounded-2xl">
                            <ServiceIcon
                              name={s.icon}
                              className="h-[16px] w-[16px] sm:h-[20px] sm:w-[20px]"
                            />
                          </span>
                          <div className="flex flex-col items-end gap-1 sm:flex-row sm:flex-wrap sm:justify-end sm:gap-1.5">
                            {s.tag && (
                              <span className="rounded-full bg-[#C2A477]/15 px-2 py-0.5 text-[8.5px] font-extrabold text-[#A9885C] sm:px-2.5 sm:text-[10px]">
                                {s.tag}
                              </span>
                            )}
                            {s.cat !== "facial" && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EFECE4] px-2 py-0.5 text-[9px] font-bold text-[#526155] sm:gap-1 sm:px-2.5 sm:text-[10.5px]">
                                {s.cat === "extra" ? (
                                  <Plus size={10} />
                                ) : (
                                  <Clock size={10} />
                                )}
                                {s.duration}
                              </span>
                            )}
                          </div>
                        </div>

                        <h3 className="mt-2.5 text-[12.5px] font-extrabold leading-5 text-[#162419] sm:mt-3.5 sm:text-[16px] sm:leading-7">
                          <Link
                            href={`/services/${s.slug}`}
                            className="hover:text-[#60755C]"
                          >
                            {s.name}
                          </Link>
                        </h3>
                        <p className="mt-1 line-clamp-3 flex-1 text-[10px] leading-[1.75] text-[#526155] sm:mt-1.5 sm:line-clamp-none sm:text-[12.5px] sm:leading-7">
                          {s.desc}
                        </p>

                        <div className="mt-3 flex flex-col gap-2 border-t border-[#EFECE4] pt-2.5 sm:mt-4 sm:flex-row sm:items-end sm:justify-between sm:pt-3.5">
                          <div>
                            <div className="text-[8.5px] text-[#526155] sm:text-[10px]">
                              تعرفه جلسه
                            </div>
                            <div className="text-[13.5px] font-black text-[#1F3825] sm:text-[18px]">
                              {faNum(s.price)}{" "}
                              <span className="text-[9px] font-bold text-[#526155] sm:text-[11px]">
                                تومان
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
                            <Link
                              href={
                                s.cat === "extra"
                                  ? `/?extra=${s.id}#booking`
                                  : `/?service=${s.id}#booking`
                              }
                              className="inline-flex min-h-[34px] w-full items-center justify-center gap-1 rounded-full bg-[#1F3825] px-2.5 py-1.5 text-[10.5px] font-extrabold text-[#F8F6F1] hover:bg-[#142618] sm:order-2 sm:min-h-[38px] sm:w-auto sm:px-4 sm:py-2 sm:text-[11.5px]"
                            >
                              رزرو
                              <ArrowLeft size={11} />
                            </Link>
                            <Link
                              href={`/services/${s.slug}`}
                              className="inline-flex min-h-[30px] w-full items-center justify-center gap-1 rounded-full border border-[#E2DDD2] px-2.5 py-1 text-[10px] font-bold text-[#526155] hover:border-[#1F3825] hover:text-[#162419] sm:order-1 sm:min-h-[38px] sm:w-auto sm:px-3.5 sm:py-2 sm:text-[11.5px]"
                            >
                              <Info size={11} />
                              جزئیات
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}

            {/* OILS */}
            <section id="signature-oils" className="scroll-mt-24">
              <div className="border-b border-[#E2DDD2] pb-3">
                <h2 className="flex items-center gap-2 text-[19px] font-black text-[#162419] sm:text-[24px]">
                  <Droplets size={20} className="text-[#A9885C]" />
                  روغن‌های ۱۰۰٪ طبیعی اختصاصی انرژی ماساژ
                </h2>
                <p className="mt-1 text-[12.5px] text-[#526155]">
                  تولید اختصاصی به روش پرس سرد، فاقد پارابن و اسانس‌های شیمیایی
                  (قابل افزودن هنگام رزرو آنلاین).
                </p>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {OILS.map((oil) => (
                  <div
                    key={oil.id}
                    className="flex flex-col rounded-2xl border border-[#E2DDD2] bg-white p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[16px] font-extrabold text-[#162419]">
                        {oil.card}
                      </h3>
                      <span className="rounded-full bg-[#C2A477]/15 px-3 py-1 text-[12px] font-black text-[#A9885C]">
                        {toman(oil.price)}
                      </span>
                    </div>
                    <p className="mt-2 text-[11.5px] font-bold text-[#60755C]">
                      {oil.method} • مناسب برای: {oil.bestFor}
                    </p>
                    <ul className="mt-3 flex-1 space-y-1.5 text-[12px] leading-6 text-[#526155]">
                      {oil.benefits.map((b) => (
                        <li key={b}>• {b}</li>
                      ))}
                    </ul>
                    <Link
                      href={`/?oil=${oil.id}#booking`}
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EFECE4] py-2.5 text-[12px] font-extrabold text-[#1F3825] transition hover:bg-[#1F3825] hover:text-[#F8F6F1]"
                    >
                      <CalendarDays size={14} />
                      افزودن به رزرو آنلاین
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
