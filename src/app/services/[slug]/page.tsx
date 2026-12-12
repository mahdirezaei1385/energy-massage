import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Droplets,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  CATEGORIES,
  SERVICES,
  getServiceBySlug,
} from "@/data/services";
import { getArticlesBySlugs } from "@/data/articles";
import { PHONES, SITE } from "@/data/site";
import { toman } from "@/lib/format";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{ url: service.image }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const category = CATEGORIES.find((c) => c.id === service.cat);
  const relatedServices = SERVICES.filter(
    (s) => s.cat === service.cat && s.id !== service.id
  ).slice(0, 3);
  const relatedArticles = getArticlesBySlugs(service.relatedArticleSlugs);

  const bookHref =
    service.cat === "extra"
      ? `/?extra=${service.id}#booking`
      : `/?service=${service.id}#booking`;

  const schemas: unknown[] = [
    buildServiceSchema(service),
    buildBreadcrumbSchema([
      { name: "صفحه اصلی", url: "/" },
      { name: "خدمات و تعرفه‌ها", url: "/services" },
      { name: `${service.name} (${service.duration})`, url: `/services/${service.slug}` },
    ]),
  ];
  if (service.faqs.length) {
    schemas.push(buildFaqSchema(service.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="pt-20 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 text-[11.5px] font-bold text-[#526155]"
          >
            <Link href="/" className="hover:text-[#1F3825]">
              صفحه اصلی
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#1F3825]">
              خدمات و تعرفه‌ها
            </Link>
            <span>/</span>
            <span className="text-[#A9885C]">
              {service.name} ({service.duration})
            </span>
          </nav>

          {/* HERO */}
          <div className="mt-5 grid items-start gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <span className="rounded-full bg-[#EFECE4] px-3 py-1 text-[11px] font-extrabold text-[#1F3825]">
                    {category.label}
                  </span>
                )}
                {service.cat !== "facial" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E2DDD2] bg-white px-3 py-1 text-[11px] font-bold text-[#526155]">
                    <Clock size={12} className="text-[#A9885C]" />
                    {service.duration}
                  </span>
                )}
                {service.tag && (
                  <span className="rounded-full bg-[#C2A477]/20 px-3 py-1 text-[11px] font-extrabold text-[#A9885C]">
                    {service.tag}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-[23px] font-black leading-[1.55] text-[#162419] sm:text-[34px]">
                {service.name} ({service.duration}) در شرق تهران
              </h1>

              <p className="mt-3 text-[13.5px] font-bold leading-8 text-[#60755C] sm:text-[15.5px]">
                {service.desc}
              </p>

              <div className="mt-4 space-y-3 text-[13px] leading-[2] text-[#526155] sm:text-[14.5px] sm:leading-8">
                {service.fullDesc.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {/* BENEFITS */}
              <div className="mt-6 rounded-2xl border border-[#E2DDD2] bg-white p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-[16px] font-black text-[#162419] sm:text-lg">
                  <Sparkles size={17} className="text-[#A9885C]" />
                  مزایا و فواید {service.name}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {service.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-[13px] leading-7 text-[#526155]"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#60755C]"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* IDEAL FOR & OIL */}
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E2DDD2] bg-white p-5">
                  <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-[#162419]">
                    <Users size={16} className="text-[#60755C]" />
                    مناسب چه کسانی است؟
                  </h2>
                  <ul className="mt-3 space-y-2 text-[12.5px] leading-6 text-[#526155]">
                    {service.idealFor.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E2DDD2] bg-[#FBF9F3] p-5">
                  <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-[#162419]">
                    <Droplets size={16} className="text-[#A9885C]" />
                    روغن و مکمل پیشنهادی
                  </h2>
                  <p className="mt-3 text-[12.5px] leading-7 text-[#526155]">
                    {service.recommendedOil}
                  </p>
                  <p className="mt-2 text-[11.5px] leading-6 text-[#60755C]">
                    ارائه در هر دو بخش مجزای بانوان (ماسور خانم) و آقایان
                    (ماسور آقا) در تهرانپارس.
                  </p>
                </div>
              </div>

              {service.note && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#C2A477]/50 bg-[#EFECE4]/70 p-4 text-[12.5px] leading-7 text-[#1F3825]">
                  <AlertCircle
                    size={17}
                    className="mt-0.5 shrink-0 text-[#A9885C]"
                  />
                  <span>
                    <strong>نکته تخصصی: </strong>
                    {service.note}
                  </span>
                </div>
              )}
            </div>

            {/* SIDEBAR BOOKING CARD */}
            <aside className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="overflow-hidden rounded-[1.75rem] border border-[#E2DDD2] bg-white shadow-sm">
                <div className="relative aspect-[16/10] w-full bg-[#142618]">
                  <Image
                    src={service.image}
                    alt={`${service.name} در مرکز تخصصی انرژی ماساژ شرق تهران`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between border-b border-[#EFECE4] pb-4">
                    <div>
                      <div className="text-[11px] text-[#526155]">
                        تعرفه شفاف جلسه
                      </div>
                      <div className="mt-1 text-[24px] font-black text-[#1F3825]">
                        {toman(service.price)}
                      </div>
                    </div>
                    {service.cat !== "facial" && (
                      <span className="rounded-full bg-[#EFECE4] px-3.5 py-1.5 text-[12px] font-bold text-[#1F3825]">
                        {service.duration}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 space-y-2 text-[12px] text-[#526155]">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={15} className="text-[#60755C]" />
                      رزرو آنلاین بدون پیش‌پرداخت (تسویه در سالن)
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={15} className="text-[#60755C]" />
                      {SITE.shortAddress}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={15} className="text-[#60755C]" />
                      {SITE.hoursText} ({SITE.hoursSubtext})
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <Link
                      href={bookHref}
                      className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] to-[#D9BE93] py-3.5 text-[14px] font-black text-[#142618] shadow-md transition hover:-translate-y-0.5"
                    >
                      <CalendarDays size={17} />
                      رزرو آنلاین {service.name}
                    </Link>
                    <a
                      href={`tel:${PHONES[0].tel}`}
                      className="flex items-center justify-center gap-2 rounded-full border border-[#E2DDD2] py-3 text-[13px] font-extrabold text-[#1F3825] transition hover:border-[#1F3825]"
                    >
                      <Phone size={15} />
                      <span>مشاوره رایگان تلفنی —</span>
                      <span dir="ltr" className="ltr-num">
                        {PHONES[0].label}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* SERVICE FAQS */}
          {service.faqs.length > 0 && (
            <section className="mt-12 max-w-3xl">
              <h2 className="text-[19px] font-black text-[#162419] sm:text-[24px]">
                سوالات متداول درباره {service.name}
              </h2>
              <div className="mt-4">
                <FaqAccordion items={service.faqs} defaultOpen={0} />
              </div>
            </section>
          )}

          {/* RELATED ARTICLES */}
          {relatedArticles.length > 0 && (
            <section className="mt-12">
              <h2 className="text-[19px] font-black text-[#162419] sm:text-[22px]">
                مقالات مرتبط از مجله انرژی ماساژ
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {relatedArticles.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/blog/${a.slug}`}
                    className="rounded-2xl border border-[#E2DDD2] bg-white p-5 transition hover:border-[#C2A477]"
                  >
                    <span className="text-[11px] font-extrabold text-[#A9885C]">
                      {a.category} • {a.readTime}
                    </span>
                    <h3 className="mt-1.5 text-[15px] font-extrabold leading-7 text-[#162419]">
                      {a.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-6 text-[#526155]">
                      {a.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* OTHER SERVICES IN CATEGORY */}
          {relatedServices.length > 0 && (
            <section className="mt-12">
              <div className="flex items-center justify-between">
                <h2 className="text-[19px] font-black text-[#162419] sm:text-[22px]">
                  سایر خدمات در دسته {category?.label}
                </h2>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-[12px] font-extrabold text-[#60755C] hover:text-[#1F3825]"
                >
                  همه خدمات
                  <ArrowLeft size={13} />
                </Link>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {relatedServices.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${s.slug}`}
                    className="rounded-2xl border border-[#E2DDD2] bg-white p-5 transition hover:border-[#C2A477]"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-[15px] font-extrabold text-[#162419]">
                        {s.name}
                      </h3>
                      <span className="text-[11px] font-bold text-[#60755C]">
                        {s.duration}
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] leading-6 text-[#526155]">
                      {s.desc}
                    </p>
                    <div className="mt-3 text-[15px] font-black text-[#1F3825]">
                      {toman(s.price)}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
