"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { PHONES, WHATSAPP_NUMBER } from "@/data/site";

export function FloatingContact() {
  const [hiddenOnMobileBooking, setHiddenOnMobileBooking] = useState(false);

  useEffect(() => {
    const bookingEl = document.getElementById("booking");
    if (!bookingEl || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          setHiddenOnMobileBooking(en.isIntersecting);
        });
      },
      { threshold: 0.12 }
    );
    io.observe(bookingEl);
    return () => io.disconnect();
  }, []);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "سلام، از سایت انرژی ماساژ پیام می‌دهم؛ برای مشاوره یا رزرو نوبت ماساژ راهنمایی می‌خواستم."
  )}`;

  return (
    <div
      aria-label="تماس سریع و واتساپ"
      className={`fixed bottom-4 left-4 z-40 flex items-center gap-2 transition-all duration-300 sm:bottom-6 sm:left-6 sm:translate-y-0 sm:opacity-100 sm:pointer-events-auto ${
        hiddenOnMobileBooking
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <a
        href={`tel:${PHONES[0].tel}`}
        aria-label="تماس مستقیم تلفنی با انرژی ماساژ"
        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#C2A477]/50 bg-[#142618]/95 px-3.5 text-[11.5px] font-extrabold text-[#F8F6F1] shadow-[0_14px_32px_-12px_rgba(20,38,24,0.75)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-[#1F3825] active:scale-[0.96] sm:h-12 sm:px-4 sm:text-xs"
      >
        <Phone size={15} className="text-[#C2A477]" />
        <span>تماس</span>
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="گفتگو در واتساپ انرژی ماساژ"
        className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#1E6B42] px-3.5 text-[11.5px] font-extrabold text-white shadow-[0_14px_32px_-12px_rgba(30,107,66,0.75)] transition hover:-translate-y-0.5 hover:bg-[#175735] active:scale-[0.96] sm:h-12 sm:px-4 sm:text-xs"
      >
        <MessageCircle size={16} />
        <span>واتساپ</span>
      </a>
    </div>
  );
}
