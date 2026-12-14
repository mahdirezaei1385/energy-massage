"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  Clock,
  Leaf,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { NAV_LINKS, PHONES, SITE } from "@/data/site";
import { BrandLogo } from "./Icons";

export function SiteHeader({ darkHero = false }: { darkHero?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // در صفحه اصلی تا زمانی که دکمه بزرگ رزرو وسط صفحه در دید است، دکمه رزرو در نوار بالا مخفی می‌ماند
  const [showHeaderBooking, setShowHeaderBooking] = useState(!darkHero);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      }
      setScrolled(y > 24);
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // رصد لحظه‌ای دکمه بزرگ «رزرو آنلاین نوبت» در بخش هیرو صفحه اصلی
  useEffect(() => {
    if (!darkHero || pathname !== "/") {
      setShowHeaderBooking(true);
      return;
    }

    const heroCta = document.getElementById("hero-booking-cta");
    if (!heroCta || typeof IntersectionObserver === "undefined") {
      setShowHeaderBooking(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        // به‌محض خروج دکمه بزرگ رزرو از دید، دکمه با انیمیشن به نوار بالا منتقل می‌شود
        setShowHeaderBooking(!entry.isIntersecting);
      },
      {
        rootMargin: "-68px 0px 0px 0px",
        threshold: 0,
      }
    );
    io.observe(heroCta);
    return () => io.disconnect();
  }, [darkHero, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const lightNav = !darkHero || scrolled || menuOpen;

  const isLinkActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px]">
        <div
          ref={progressRef}
          className="h-full w-0 bg-gradient-to-l from-[#C2A477] via-[#D9BE93] to-[#60755C]"
        />
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#142618]/45 backdrop-blur-[2px] xl:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header
        className={`fixed inset-x-0 top-0 z-50 transform-gpu transition-all duration-500 ${
          lightNav
            ? "border-b border-[#E2DDD2] bg-[#F8F6F1]/95 shadow-[0_10px_40px_-18px_rgba(20,38,24,0.22)] backdrop-blur-xl"
            : "border-b border-white/[0.08] bg-[#142618]/40 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-[76px] sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 sm:gap-3"
            aria-label={`${SITE.brandFa} — صفحه اصلی`}
          >
            <BrandLogo />
            <span className="text-right">
              <span
                className={`block whitespace-nowrap text-[14px] font-black leading-5 sm:text-[17px] sm:leading-6 ${
                  lightNav ? "text-[#162419]" : "text-[#F8F6F1]"
                }`}
              >
                {SITE.brandFa}
              </span>
              <span
                dir="ltr"
                className={`block text-right text-[7px] font-bold tracking-[0.25em] sm:text-[9px] sm:tracking-[0.32em] ${
                  lightNav ? "text-[#60755C]" : "text-[#C2A477]"
                }`}
              >
                {SITE.brandEn}
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-4 xl:flex xl:gap-5"
            aria-label="ناوبری اصلی"
          >
            {NAV_LINKS.map((l) => {
              const active = isLinkActive(l.href);
              return (
                <Link
                  key={l.id}
                  href={l.href}
                  className={`relative whitespace-nowrap px-0.5 py-2 text-[13px] font-bold transition-colors ${
                    lightNav
                      ? active
                        ? "text-[#162419]"
                        : "text-[#526155] hover:text-[#162419]"
                      : active
                        ? "text-white"
                        : "text-[#F8F6F1]/75 hover:text-white"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 right-0 h-[2px] rounded-full bg-[#C2A477] transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* دکمه هوشمند رزرو نوبت: با خروج دکمه بزرگ هیرو از صفحه، با انیمیشن روان به نوار بالا منتقل می‌شود */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                showHeaderBooking
                  ? "max-w-[190px] translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none max-w-0 translate-y-2.5 scale-90 opacity-0"
              }`}
              aria-hidden={!showHeaderBooking}
            >
              <Link
                href="/#booking"
                tabIndex={showHeaderBooking ? 0 : -1}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-l from-[#C2A477] to-[#D9BE93] px-3.5 text-[11px] font-black text-[#142618] shadow-[0_8px_22px_-8px_rgba(194,164,119,0.95)] ring-1 ring-[#F8F6F1]/40 transition-all hover:-translate-y-0.5 active:scale-[0.96] sm:h-10 sm:gap-2 sm:px-5 sm:text-[13px]"
              >
                <CalendarDays size={13} className="shrink-0" />
                <span className="sm:hidden">رزرو نوبت</span>
                <span className="hidden sm:inline">رزرو نوبت آنلاین</span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition active:scale-[0.94] sm:h-10 sm:w-10 xl:hidden ${
                lightNav
                  ? "border-[#E2DDD2] bg-white/75 text-[#162419]"
                  : "border-white/20 bg-white/5 text-[#F8F6F1]"
              }`}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="card-in absolute inset-x-3 top-[calc(100%+6px)] max-h-[calc(100dvh-92px)] overflow-y-auto overscroll-contain rounded-2xl border border-[#E2DDD2] bg-[#FDFCF9] p-2.5 shadow-[0_30px_70px_-18px_rgba(20,38,24,0.55)] ring-1 ring-[#C2A477]/25 sm:inset-x-6 sm:p-3 xl:hidden">
            <div className="flex items-center justify-between px-2 pb-1.5 pt-1">
              <span className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#A9885C]">
                <Leaf size={12} />
                فهرست سایت
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="بستن منو"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EFECE4] text-[#526155] transition active:scale-[0.94]"
              >
                <X size={14} />
              </button>
            </div>
            <nav aria-label="ناوبری موبایل">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.id}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-[13px] font-bold transition active:bg-[#E2DDD2]/60 ${
                    isLinkActive(l.href)
                      ? "bg-[#EFECE4] text-[#162419]"
                      : "text-[#526155] hover:bg-[#EFECE4]"
                  }`}
                >
                  {l.label}
                  <ChevronLeft size={14} className="text-[#C2A477]" />
                </Link>
              ))}
              <Link
                href="/#booking"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] to-[#D9BE93] py-3 text-[13px] font-black text-[#142618] active:scale-[0.98]"
              >
                <CalendarDays size={16} />
                رزرو نوبت آنلاین
              </Link>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EFECE4] px-3.5 py-2.5 text-[10.5px] text-[#526155]">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} className="text-[#60755C]" />
                  {SITE.hoursText}
                </span>
                <a
                  href={`tel:${PHONES[0].tel}`}
                  className="flex items-center gap-1.5 font-extrabold text-[#1F3825]"
                >
                  <Phone size={12} />
                  <span dir="ltr" className="ltr-num">
                    {PHONES[0].label}
                  </span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
