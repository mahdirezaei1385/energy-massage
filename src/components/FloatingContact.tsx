"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { PHONES, WHATSAPP_NUMBER } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

export function FloatingContact() {
  const pathname = usePathname();
  const [hiddenOnMobileHero, setHiddenOnMobileHero] = useState(
    pathname === "/"
  );
  const [hiddenOnMobileBooking, setHiddenOnMobileBooking] = useState(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      // در صفحه اصلی موبایل تا زمانی که در بخش هیرو هستیم، دکمه‌های شناور مخفی می‌مانند
      if (pathname !== "/") {
        setHiddenOnMobileHero(false);
      } else {
        const heroCta = document.getElementById("hero-booking-cta");
        if (heroCta) {
          const rect = heroCta.getBoundingClientRect();
          setHiddenOnMobileHero(window.scrollY < 160 || rect.bottom > 72);
        } else {
          setHiddenOnMobileHero(window.scrollY < 220);
        }
      }

      const bookingEl = document.getElementById("booking");
      if (bookingEl) {
        const bRect = bookingEl.getBoundingClientRect();
        setHiddenOnMobileBooking(
          bRect.top < window.innerHeight * 0.88 && bRect.bottom > 80
        );
      } else {
        setHiddenOnMobileBooking(false);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const hideOnMobile = hiddenOnMobileHero || hiddenOnMobileBooking;

  // در صفحه آزمایشگاه مقایسه طرح‌ها نمایش داده نشود تا مزاحم نوار انتخاب نسخه‌ها نباشد
  if (pathname === "/hero-lab") return null;

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "سلام، از سایت انرژی ماساژ پیام می‌دهم؛ برای مشاوره یا رزرو نوبت ماساژ راهنمایی می‌خواستم."
  )}`;

  return (
    <div
      aria-label="تماس سریع و واتساپ"
      className={`fixed bottom-4 left-3.5 z-40 flex flex-col items-stretch gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:pointer-events-auto lg:bottom-6 lg:left-6 lg:translate-y-0 lg:opacity-100 ${
        hideOnMobile
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <a
        href={`tel:${PHONES[0].tel}`}
        aria-label="تماس مستقیم تلفنی با انرژی ماساژ"
        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#C2A477]/50 bg-[#142618]/95 px-3.5 text-[11px] font-extrabold text-[#F8F6F1] shadow-[0_12px_28px_-10px_rgba(20,38,24,0.75)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-[#1F3825] active:scale-[0.96] sm:h-11 sm:px-4 sm:text-xs"
      >
        <Phone size={14} className="shrink-0 text-[#C2A477]" />
        <span>تماس</span>
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="گفتگو در واتساپ انرژی ماساژ"
        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#1E6B42] px-3.5 text-[11px] font-extrabold text-white shadow-[0_12px_28px_-10px_rgba(30,107,66,0.75)] transition hover:-translate-y-0.5 hover:bg-[#175735] active:scale-[0.96] sm:h-11 sm:px-4 sm:text-xs"
      >
        <WhatsAppIcon size={16} className="shrink-0" />
        <span>واتساپ</span>
      </a>
    </div>
  );
}
