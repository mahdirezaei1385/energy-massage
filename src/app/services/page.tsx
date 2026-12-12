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

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((s) => (
                      <article
                        key={s.id}
                        className="flex h-full flex-col rounded-2xl border border-[#E2DDD2] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C2A477] hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFECE4] text-[#1F3825]">
                            <ServiceIcon name={s.icon} size={20} />
                          </span>
                          <div className="flex flex-wrap justify-end gap-1.5">
                            {s.tag && (
                              <span className="rounded-full bg-[#C2A477]/15 px-2.5 py-0.5 text-[10px] font-extrabold text-[#A9885C]">
                                {s.tag}
                              </span>
                            )}
                            {s.cat !== "facial" && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-[10.5px] font-bold text-[#526155]">
                                {s.cat === "extra" ? (
                                  <Plus size={11} />
                                ) : (
                                  <Clock size={11} />
                                )}
                                {s.duration}
                              </span>
                            )}
                          </div>
                        </div>

                        <h3 className="mt-3.5 text-[16px] font-extrabold text-[#162419]">
                          <Link
                            href={`/services/${s.slug}`}
                            className="hover:text-[#60755C]"
                          >
                            {s.name}
                          </Link>
                        </h3>
                        <p className="mt-1.5 flex-1 text-[12.5px] leading-7 text-[#526155]">
                          {s.desc}
                        </p>

                        <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#EFECE4] pt-3.5">
                          <div>
                            <div className="text-[10px] text-[#526155]">
                              تعرفه جلسه
                            </div>
                            <div className="text-[18px] font-black text-[#1F3825]">
                              {faNum(s.price)}{" "}
                              <span className="text-[11px] font-bold text-[#526155]">
                                تومان
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Link
                              href={`/services/${s.slug}`}
                              className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#E2DDD2] px-3.5 py-2 text-[11.5px] font-bold text-[#526155] hover:border-[#1F3825] hover:text-[#162419]"
                            >
                              <Info size={12} />
                              جزئیات
                            </Link>
                            <Link
                              href={
                                s.cat === "extra"
                                  ? `/?extra=${s.id}#booking`
                                  : `/?service=${s.id}#booking`
                              }
                              className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#1F3825] px-4 py-2 text-[11.5px] font-extrabold text-[#F8F6F1] hover:bg-[#142618]"
                            >
                              رزرو
                              <ArrowLeft size={12} />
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
