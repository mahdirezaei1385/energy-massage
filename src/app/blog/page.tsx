import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Newspaper } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { SITE, SITE_IMAGES } from "@/data/site";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "مجله سلامت و زیبایی | مقالات تخصصی ماساژ و فیشیال در شرق تهران",
  description:
    "مقالات تخصصی مرکز انرژی ماساژ در تهرانپارس درباره انتخاب بهترین مرکز ماساژ شرق تهران، تفاوت ماساژ ریلکسی، سوئدی و دیپ تیشو، تاکسن تراپی، سنگ داغ، فیشیال و روغن‌های طبیعی.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "مجله سلامت و زیبایی انرژی ماساژ",
    description:
      "راهنماهای کامل و کاربردی درباره سبک‌های ماساژ، مراقبت پوست و روغن‌های ۱۰۰٪ طبیعی.",
    images: [{ url: SITE_IMAGES.spaLounge }],
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "صفحه اصلی", url: "/" },
          { name: "مجله و مقالات", url: "/blog" },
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
            <span className="text-[#A9885C]">مجله و مقالات</span>
          </nav>

          <div className="mt-5 rounded-[1.75rem] border border-[#E2DDD2] bg-white p-6 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE4] px-3.5 py-1 text-[11px] font-extrabold text-[#1F3825]">
              <Newspaper size={13} className="text-[#A9885C]" />
              مجله تخصصی {SITE.brandFa}
            </span>
            <h1 className="mt-3 text-[22px] font-black leading-[1.6] text-[#162419] sm:text-[32px]">
              مقالات آموزشی{" "}
              <span className="text-[#A9885C]">ماساژ، آرامش و مراقبت پوست</span>
            </h1>
            <p className="mt-2 max-w-3xl text-[13px] leading-8 text-[#526155] sm:text-[15px]">
              راهنماهای دقیق و مبتنی بر ۱۰ سال تجربه تخصصی در شرق تهران تا پیش
              از رزرو نوبت، بهترین سبک ماساژ، روغن طبیعی و مراقبت پوست متناسب با
              بدنتان را انتخاب کنید.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a) => (
              <article
                key={a.slug}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2DDD2] bg-white transition-all hover:-translate-y-1 hover:border-[#C2A477] hover:shadow-[0_20px_48px_-22px_rgba(20,38,24,0.28)]"
              >
                <Link
                  href={`/blog/${a.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#142618]"
                >
                  <Image
                    src={a.image}
                    alt={a.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C2A477]/15 px-3 py-1 text-[10.5px] font-extrabold text-[#A9885C]">
                      {a.category}
                    </span>
                    <span className="flex items-center gap-1 text-[10.5px] text-[#526155]">
                      <Clock size={11} />
                      {a.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 text-[15.5px] font-extrabold leading-7 text-[#162419]">
                    <Link
                      href={`/blog/${a.slug}`}
                      className="transition group-hover:text-[#60755C]"
                    >
                      {a.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-[12.5px] leading-7 text-[#526155]">
                    {a.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#EFECE4] pt-3">
                    <span className="text-[10.5px] text-[#526155]">
                      به‌روزرسانی: {a.persianDate}
                    </span>
                    <Link
                      href={`/blog/${a.slug}`}
                      className="inline-flex items-center gap-1 text-[12px] font-extrabold text-[#1F3825] group-hover:text-[#A9885C]"
                    >
                      مطالعه کامل
                      <ArrowLeft size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
