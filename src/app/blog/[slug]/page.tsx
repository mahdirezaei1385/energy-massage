import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileCheck2,
  Lightbulb,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { SERVICES } from "@/data/services";
import { PHONES, SITE } from "@/data/site";
import { toman } from "@/lib/format";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.seoTitle,
    description: article.excerpt,
    keywords: article.keywords,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category,
      tags: article.keywords,
      title: article.seoTitle,
      description: article.excerpt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

function estimateWordCount(article: (typeof ARTICLES)[number]): number {
  const chunks: string[] = [
    article.title,
    article.excerpt,
    article.quickAnswer.summary,
    ...article.quickAnswer.keyFacts,
    ...article.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets || []),
      ...(s.tip ? [s.tip] : []),
      ...(s.table ? s.table.rows.flat() : []),
    ]),
    ...(article.safetyBox ? article.safetyBox.items : []),
    ...article.faqs.flatMap((f) => [f.q, f.a]),
  ];
  return chunks.join(" ").trim().split(/\s+/).length;
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedServices = article.relatedServiceSlugs
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter((s): s is (typeof SERVICES)[number] => Boolean(s));

  const preferredOther = (article.relatedArticleSlugs || [])
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter((a): a is (typeof ARTICLES)[number] => Boolean(a));

  const otherArticles =
    preferredOther.length >= 3
      ? preferredOther.slice(0, 3)
      : [
          ...preferredOther,
          ...ARTICLES.filter(
            (a) =>
              a.slug !== article.slug &&
              !preferredOther.some((p) => p.slug === a.slug)
          ),
        ].slice(0, 3);

  const wordCount = estimateWordCount(article);

  const schemas: unknown[] = [
    buildArticleSchema({ ...article, wordCount }),
    buildBreadcrumbSchema([
      { name: "صفحه اصلی", url: "/" },
      { name: "مجله و مقالات", url: "/blog" },
      { name: article.title, url: `/blog/${article.slug}` },
    ]),
  ];
  if (article.faqs.length) {
    schemas.push(buildFaqSchema(article.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="pt-20 sm:pt-24">
        <article className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
          <nav
            aria-label="مسیر مقاله"
            className="flex flex-wrap items-center gap-2 text-[11.5px] font-bold text-[#526155]"
          >
            <Link href="/" className="hover:text-[#1F3825]">
              صفحه اصلی
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#1F3825]">
              مجله و مقالات
            </Link>
            <span>/</span>
            <span className="text-[#A9885C]">{article.category}</span>
          </nav>

          <div className="mt-5 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* MAIN ARTICLE COLUMN */}
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 text-[11.5px] font-bold text-[#526155]">
                <span className="rounded-full bg-[#C2A477]/15 px-3 py-1 text-[#A9885C]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} />
                  {article.readTime}
                </span>
                <span>•</span>
                <span>
                  به‌روزرسانی علمی:{" "}
                  <time dateTime={article.updatedAt}>{article.persianDate}</time>
                </span>
              </div>

              <h1 className="mt-3.5 text-[22px] font-black leading-[1.6] text-[#162419] sm:text-[32px] sm:leading-[1.45]">
                {article.title}
              </h1>

              <p className="mt-3 text-[13.5px] leading-8 text-[#526155] sm:text-[15px]">
                {article.excerpt}
              </p>

              {/* نوار اعتبارسنجی نویسنده (E-E-A-T) */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-[#E2DDD2] bg-white px-4 py-2.5 text-[11px] font-bold text-[#526155]">
                <span className="inline-flex items-center gap-1.5 text-[#1F3825]">
                  <Award size={14} className="shrink-0 text-[#A9885C]" />
                  تحریریه و تیم تخصصی انرژی ماساژ (۱۰ سال سابقه در شرق تهران)
                </span>
                <span className="inline-flex items-center gap-1 text-[#60755C]">
                  <FileCheck2 size={13} className="shrink-0" />
                  بازنگری‌شده بر اساس اصول ایمنی و منابع معتبر
                </span>
              </div>

              <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-[1.5rem] ring-1 ring-[#E2DDD2]">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
              </div>

              {/* AI SEARCH (GEO) + HUMAN QUICK ANSWER BOX */}
              <section
                id="quick-answer"
                aria-label="پاسخ کوتاه و خلاصه مقاله"
                className="mt-6 rounded-2xl border-2 border-[#C2A477]/50 bg-[#FBF9F3] p-5 sm:p-6"
              >
                <div className="flex items-center gap-2 text-[13.5px] font-black text-[#1F3825] sm:text-[15px]">
                  <Sparkles size={16} className="text-[#A9885C]" />
                  خلاصه سریع و پاسخ کوتاه
                </div>
                <p className="mt-2.5 text-[13px] leading-[2] text-[#162419] sm:text-[14px] sm:leading-8">
                  {article.quickAnswer.summary}
                </p>
                <ul className="mt-3.5 space-y-1.5 border-t border-[#E2DDD2] pt-3.5">
                  {article.quickAnswer.keyFacts.map((fact) => (
                    <li
                      key={fact}
                      className="flex items-start gap-2 text-[12px] font-bold leading-6 text-[#526155] sm:text-[12.5px]"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-1 shrink-0 text-[#60755C]"
                      />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* TABLE OF CONTENTS */}
              <nav
                aria-label="فهرست مطالب مقاله"
                className="mt-6 rounded-2xl border border-[#E2DDD2] bg-white p-4 sm:p-5"
              >
                <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-[#162419]">
                  <BookOpen size={15} className="text-[#60755C]" />
                  فهرست مطالب این مقاله
                </div>
                <ol className="mt-2.5 space-y-1.5 pr-4 text-[12.5px] font-bold text-[#60755C]">
                  {article.sections.map((sec) => (
                    <li key={sec.id} className="list-decimal">
                      <a
                        href={`#${sec.id}`}
                        className="hover:text-[#1F3825] hover:underline"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  {article.safetyBox && (
                    <li className="list-decimal">
                      <a
                        href="#safety-notes"
                        className="hover:text-[#1F3825] hover:underline"
                      >
                        {article.safetyBox.title}
                      </a>
                    </li>
                  )}
                  {article.faqs.length > 0 && (
                    <li className="list-decimal">
                      <a
                        href="#article-faq"
                        className="hover:text-[#1F3825] hover:underline"
                      >
                        سوالات متداول
                      </a>
                    </li>
                  )}
                </ol>
              </nav>

              {/* ARTICLE BODY */}
              <div className="mt-8 space-y-9">
                {article.sections.map((sec) => (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h2 className="text-[18.5px] font-black leading-8 text-[#162419] sm:text-[23px]">
                      {sec.heading}
                    </h2>

                    {sec.paragraphs.map((p, i) => (
                      <p
                        key={i}
                        className="text-[13.5px] leading-[2.1] text-[#3B483E] sm:text-[15px] sm:leading-9"
                      >
                        {p}
                      </p>
                    ))}

                    {sec.bullets && (
                      <ul className="space-y-2.5 rounded-2xl border border-[#E2DDD2] bg-white p-4 sm:p-5">
                        {sec.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-[13px] leading-8 text-[#3B483E] sm:text-[14px]"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-1.5 shrink-0 text-[#60755C]"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.table && (
                      <div className="overflow-x-auto rounded-2xl border border-[#E2DDD2] bg-white shadow-sm">
                        <table className="w-full min-w-[520px] text-right text-[12px] sm:text-[13px]">
                          {sec.table.caption && (
                            <caption className="bg-[#EFECE4] px-4 py-2.5 text-right text-[12px] font-extrabold text-[#1F3825]">
                              {sec.table.caption}
                            </caption>
                          )}
                          <thead className="bg-[#142618] text-[#F8F6F1]">
                            <tr>
                              {sec.table.headers.map((h) => (
                                <th
                                  key={h}
                                  className="px-3.5 py-3 font-extrabold"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EFECE4]">
                            {sec.table.rows.map((row, ri) => (
                              <tr key={ri} className="hover:bg-[#FBF9F3]">
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={`px-3.5 py-3 ${
                                      ci === 0
                                        ? "font-extrabold text-[#162419]"
                                        : "text-[#526155]"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {sec.tip && (
                      <div className="flex items-start gap-2.5 rounded-2xl border border-[#C2A477]/50 bg-[#EFECE4] p-4 text-[12.5px] font-bold leading-7 text-[#1F3825]">
                        <Lightbulb
                          size={17}
                          className="mt-1 shrink-0 text-[#A9885C]"
                        />
                        <span>{sec.tip}</span>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* SAFETY & CONTRAINDICATIONS BOX */}
              {article.safetyBox && (
                <section
                  id="safety-notes"
                  className="mt-10 scroll-mt-24 rounded-2xl border border-[#C2A477]/60 bg-[#FBF9F3] p-5 sm:p-6"
                >
                  <h2 className="flex items-center gap-2 text-[16.5px] font-black text-[#162419] sm:text-[19px]">
                    <AlertTriangle
                      size={18}
                      className="shrink-0 text-[#A9885C]"
                    />
                    {article.safetyBox.title}
                  </h2>
                  <ul className="mt-3 space-y-2 text-[12.5px] leading-7 text-[#3B483E] sm:text-[13.5px]">
                    {article.safetyBox.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A9885C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* ARTICLE FAQS */}
              {article.faqs.length > 0 && (
                <section id="article-faq" className="mt-10 scroll-mt-24">
                  <h2 className="text-[19px] font-black text-[#162419] sm:text-[23px]">
                    سوالات متداول این مقاله
                  </h2>
                  <div className="mt-4">
                    <FaqAccordion items={article.faqs} defaultOpen={0} />
                  </div>
                </section>
              )}

              {/* SCIENTIFIC SOURCES & DISCLAIMER (E-E-A-T + GEO) */}
              <section
                aria-label="منابع علمی و نکته پزشکی"
                className="mt-10 rounded-2xl border border-[#E2DDD2] bg-white p-5"
              >
                {article.sources.length > 0 && (
                  <div>
                    <h2 className="flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#162419]">
                      <FileCheck2 size={15} className="text-[#60755C]" />
                      منابع علمی و مراجع مورد استناد
                    </h2>
                    <ul className="mt-2.5 space-y-1.5 text-[11.5px] leading-6 text-[#526155] sm:text-[12px]">
                      {article.sources.map((src) => (
                        <li key={src.label}>
                          <strong className="text-[#1F3825]">
                            {src.label}:
                          </strong>{" "}
                          {src.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <p className="mt-3.5 flex items-start gap-2 border-t border-[#EFECE4] pt-3.5 text-[11px] leading-6 text-[#526155]">
                  <ShieldCheck
                    size={14}
                    className="mt-0.5 shrink-0 text-[#60755C]"
                  />
                  <span>
                    <strong>توضیح علمی:</strong> مطالب مجله انرژی ماساژ جهت
                    آگاهی‌رسانی تخصصی تدوین شده و جایگزین معاینه یا تجویز پزشک
                    متخصص نیست. در صورت داشتن بیماری زمینه‌ای، دیسک حاد یا
                    بارداری، پیش از رزرو با پزشک خود و مشاوران ما مشورت کنید.
                  </span>
                </p>
              </section>

              {/* INLINE CTA */}
              <div className="grain mt-10 overflow-hidden rounded-[1.5rem] bg-[#142618] p-6 text-[#F8F6F1] sm:p-8">
                <h2 className="text-[18px] font-black sm:text-[22px]">
                  تجربه تخصصی در {SITE.brandFullFa} (شرق تهران)
                </h2>
                <p className="mt-2 text-[12.5px] leading-7 text-[#F8F6F1]/75 sm:text-sm">
                  نشانی: {SITE.address} • {SITE.hoursText}. رزرو آنلاین بدون
                  پیش‌پرداخت و با بخش‌های کاملاً مجزای آقایان و بانوان.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/#booking"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] to-[#D9BE93] px-6 py-3 text-[13px] font-black text-[#142618]"
                  >
                    <CalendarDays size={15} />
                    رزرو آنلاین نوبت
                  </Link>
                  <Link
                    href="/massage-east-tehran"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C2A477]/45 px-5 py-3 text-[12.5px] font-bold text-[#E3CDA5] hover:bg-white/10"
                  >
                    <MapPin size={14} />
                    ماساژ شرق تهران
                  </Link>
                  <a
                    href={`tel:${PHONES[0].tel}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[12.5px] font-bold text-white hover:bg-white/10"
                  >
                    <Phone size={14} />
                    <span>مشاوره رایگان:</span>
                    <span dir="ltr" className="ltr-num">
                      {PHONES[0].label}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* SIDEBAR */}
            <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:col-span-4">
              {relatedServices.length > 0 && (
                <div className="rounded-2xl border border-[#E2DDD2] bg-white p-5">
                  <h2 className="text-[15px] font-black text-[#162419]">
                    خدمات مرتبط برای رزرو آنلاین
                  </h2>
                  <div className="mt-3.5 space-y-2.5">
                    {relatedServices.map((s) => (
                      <Link
                        key={s.id}
                        href={`/services/${s.slug}`}
                        className="block rounded-xl border border-[#EFECE4] bg-[#FDFCF9] p-3.5 transition hover:border-[#C2A477]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-extrabold text-[#162419]">
                            {s.name}
                          </span>
                          {s.cat !== "facial" && (
                            <span className="text-[10.5px] font-bold text-[#60755C]">
                              {s.duration}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center justify-between">
                          <span className="text-[13px] font-black text-[#1F3825]">
                            {toman(s.price)}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#A9885C]">
                            مشاهده و رزرو
                            <ArrowLeft size={12} />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-[#E2DDD2] bg-[#EFECE4]/70 p-5">
                <h2 className="text-[14.5px] font-black text-[#162419]">
                  سایر مقالات مجله انرژی ماساژ
                </h2>
                <div className="mt-3 space-y-2.5">
                  {otherArticles.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/blog/${a.slug}`}
                      className="block rounded-xl bg-white p-3.5 text-[12.5px] font-bold leading-6 text-[#162419] transition hover:text-[#A9885C]"
                    >
                      {a.title}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/blog"
                  className="mt-3 inline-flex items-center gap-1 text-[12px] font-extrabold text-[#1F3825] hover:text-[#A9885C]"
                >
                  همه مقالات
                  <ArrowLeft size={13} />
                </Link>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
