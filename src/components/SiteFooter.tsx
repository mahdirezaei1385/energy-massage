import Link from "next/link";
import {
  ChevronLeft,
  Clock,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ACTIVE_SOCIALS, MAP_APPS, PHONES, SITE } from "@/data/site";
import { getCurrentPersianYear } from "@/lib/format";
import { BrandLogo, Fern, SocialIcon } from "./Icons";

const FOOTER_LINKS = [
  { href: "/massage-east-tehran", label: "ماساژ شرق تهران" },
  { href: "/services", label: "لیست کامل خدمات و تعرفه‌ها" },
  { href: "/services#facial", label: "فیشیال و مراقبت پوست" },
  { href: "/#oils", label: "روغن‌های اختصاصی" },
  { href: "/blog", label: "مجله سلامت و مقالات" },
  { href: "/#booking", label: "رزرو نوبت آنلاین" },
  { href: "/#faq", label: "سوالات متداول" },
];

export function SiteFooter() {
  const faYear = getCurrentPersianYear();

  return (
    <footer className="grain relative overflow-hidden bg-[#142618] pb-24 pt-10 text-[#F8F6F1] sm:pb-10 sm:pt-16">
      <Fern className="pointer-events-none absolute -bottom-16 -left-10 h-64 w-auto rotate-12 text-[#60755C]/20 sm:h-80" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[#60755C]/15 blur-3xl sm:h-72 sm:w-72" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.5fr_1fr_1fr_1.35fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 sm:gap-3">
              <BrandLogo size="h-10 w-10 sm:h-12 sm:w-12" />
              <span>
                <span className="block text-[16px] font-black sm:text-lg">
                  {SITE.brandFa}
                </span>
                <span
                  dir="ltr"
                  className="block text-right text-[8px] font-bold tracking-[0.3em] text-[#C2A477] sm:text-[9px]"
                >
                  {SITE.brandEn}
                </span>
              </span>
            </Link>
            <p className="mt-3.5 max-w-xs text-[11.5px] leading-[1.95] text-[#F8F6F1]/65 sm:mt-5 sm:text-[13px] sm:leading-7">
              مرکز تخصصی ماساژ شرق تهران در تهرانپارس؛ پناهگاهی سبز و آرام که
              ده سال است با روغن‌های ۱۰۰٪ طبیعی و تیم دارای مدارک معتبر میزبان
              آرامش شماست.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
              {ACTIVE_SOCIALS.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F8F6F1]/80 transition hover:border-[#C2A477]/60 hover:text-[#C2A477] active:scale-[0.94]"
                >
                  <SocialIcon id={s.id} size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[12.5px] font-extrabold text-[#C2A477] sm:text-sm">
              دسترسی سریع
            </h2>
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center gap-1.5 text-[11.5px] text-[#F8F6F1]/70 transition hover:text-[#C2A477] sm:gap-2 sm:text-[13px]"
                  >
                    <ChevronLeft size={11} className="shrink-0 text-[#60755C]" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[12.5px] font-extrabold text-[#C2A477] sm:text-sm">
              ساعات کاری
            </h2>
            <p className="mt-3 flex items-start gap-1.5 text-[11.5px] leading-[1.85] text-[#F8F6F1]/70 sm:mt-4 sm:gap-2 sm:text-[13px] sm:leading-7">
              <Clock size={13} className="mt-1 shrink-0 text-[#60755C]" />
              <span>
                {SITE.hoursText}
                <br />
                {SITE.hoursSubtext}
              </span>
            </p>
            <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-5 text-[#F8F6F1]/55 sm:text-[12px] sm:leading-6">
              <ShieldCheck
                size={13}
                className="mt-0.5 shrink-0 text-[#60755C]"
              />
              <span>بخش‌های کاملاً مجزای آقایان و بانوان</span>
            </p>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-[12.5px] font-extrabold text-[#C2A477] sm:text-sm">
              تماس و نشانی در شرق تهران
            </h2>
            <div className="mt-3 space-y-1.5 sm:mt-4">
              {PHONES.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="flex items-center gap-1.5 py-0.5 text-[12px] text-[#F8F6F1]/75 transition hover:text-[#C2A477] sm:gap-2 sm:text-[13px]"
                >
                  <Phone size={12} className="shrink-0 text-[#60755C]" />
                  <span dir="ltr" className="ltr-num">
                    {p.label}
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-2.5 flex items-start gap-1.5 text-[11.5px] leading-[1.85] text-[#F8F6F1]/70 sm:mt-3 sm:gap-2 sm:text-[13px] sm:leading-7">
              <MapPin size={13} className="mt-1 shrink-0 text-[#60755C]" />
              <span>{SITE.address}</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-bold sm:text-xs">
              {MAP_APPS.map((m, idx) => (
                <a
                  key={m.id}
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 transition ${
                    idx === 0
                      ? "text-[#C2A477] hover:text-[#E3CDA5]"
                      : "text-[#F8F6F1]/70 hover:text-[#C2A477]"
                  }`}
                >
                  {idx === 0 && <Navigation size={12} />}
                  {m.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-center sm:mt-12 sm:flex-row sm:gap-3 sm:pt-6">
          <p className="text-[10px] text-[#F8F6F1]/50 sm:text-[11px]">
            © {faYear} {SITE.brandFullFa} — شرق تهران (تهرانپارس)؛ تمامی حقوق
            محفوظ است.
          </p>
          <p
            dir="ltr"
            className="text-[8px] font-bold tracking-[0.28em] text-[#F8F6F1]/35 sm:text-[9px]"
          >
            ENERGY MASSAGE · EAST TEHRAN ORGANIC WELLNESS
          </p>
        </div>
      </div>
    </footer>
  );
}
