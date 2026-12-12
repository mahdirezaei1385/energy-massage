"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Droplets,
  Flower2,
  GlassWater,
  Leaf,
  Loader2,
  Lock,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  StickyNote,
  Ticket,
  User,
  Users,
  Wallet,
} from "lucide-react";
import {
  SECTIONS,
  STEP_LABELS,
  TIME_SLOTS,
  type SectionId,
} from "@/data/site";
import { CATEGORIES, EXTRA_SERVICES, SERVICES } from "@/data/services";
import { OILS } from "@/data/oils";
import {
  faNum,
  formatPhoneFa,
  getBookingDays,
  isValidIranMobile,
  normalizePhone,
  toman,
  type BookingDay,
} from "@/lib/format";
import { ServiceIcon, Fern, WhatsAppIcon } from "./Icons";

interface BookedSlotItem {
  section: SectionId;
  isoDate: string;
  slot: string;
}

interface BookingReceipt {
  code: string;
  name: string;
  phone: string;
  note: string;
  section: { id: SectionId; title: string; sub: string };
  service: { id: string; name: string; duration: string; price: number };
  extras: { id: string; name: string; price: number }[];
  oil: { id: string; name: string; price: number } | null;
  day: BookingDay;
  slot: string;
  total: number;
  notifications?: {
    bale: boolean;
    telegram: boolean;
    ntfy: boolean;
    anySent: boolean;
  };
  whatsappUrl: string;
}

const RECEIPT_STORAGE_KEY = "energy_massage_last_booking_v1";

function SummaryRow({
  icon: Icon,
  label,
  value,
  muted,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-2 sm:py-2.5">
      <span className="flex shrink-0 items-center gap-1.5 text-[10.5px] text-[#F8F6F1]/60 sm:gap-2 sm:text-xs">
        <Icon size={13} className="text-[#C2A477]" />
        {label}
      </span>
      <span
        className={`min-w-0 flex-1 text-left text-[11.5px] leading-5 sm:text-[13px] ${
          muted ? "text-[#F8F6F1]/35" : "font-bold text-[#F8F6F1]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export function BookingSection() {
  const days = useMemo(() => getBookingDays(6), []);

  const [step, setStep] = useState(1);
  const [section, setSection] = useState<SectionId | null>(null);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [extras, setExtras] = useState<string[]>([]);
  const [oilId, setOilId] = useState<string | null>(null);
  const [dayIdx, setDayIdx] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", note: "" });
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    submit?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bookedSlots, setBookedSlots] = useState<BookedSlotItem[]>([]);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  };

  // دریافت اسلات‌های واقعاً رزروشده از سرور + بازیابی آخرین رسید ذخیره‌شده
  useEffect(() => {
    fetch("/api/bookings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.bookedSlots && Array.isArray(data.bookedSlots)) {
          setBookedSlots(data.bookedSlots);
        }
      })
      .catch(() => {});

    try {
      const saved = window.localStorage.getItem(RECEIPT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BookingReceipt;
        if (parsed?.code && parsed?.service?.name) {
          setConfirmation(parsed);
        }
      }
    } catch {}
  }, []);

  // پشتیبانی از انتخاب خدمت از طریق URL (?service=swedish60) و ایونت دکمه‌های صفحه
  useEffect(() => {
    const applySelection = (detail: {
      serviceId?: string;
      extraId?: string;
      oilId?: string;
    }) => {
      setConfirmation(null);
      try {
        window.localStorage.removeItem(RECEIPT_STORAGE_KEY);
      } catch {}

      if (detail.serviceId) {
        const s = SERVICES.find(
          (x) => x.id === detail.serviceId || x.slug === detail.serviceId
        );
        if (s && s.cat !== "extra") {
          setServiceId(s.id);
          setStep(2);
          showToast(`«${s.name} — ${s.duration}» برای رزرو انتخاب شد.`);
        }
      }
      if (detail.extraId) {
        const ex = EXTRA_SERVICES.find(
          (x) => x.id === detail.extraId || x.slug === detail.extraId
        );
        if (ex) {
          setExtras((prev) => (prev.includes(ex.id) ? prev : [...prev, ex.id]));
          setStep(2);
          showToast(`«${ex.name}» به خدمات تکمیلی رزرو اضافه شد.`);
        }
      }
      if (detail.oilId) {
        const oil = OILS.find((o) => o.id === detail.oilId);
        if (oil) {
          setOilId(oil.id);
          setStep(2);
          showToast(`روغن اختصاصی «${oil.name}» به رزرو شما اضافه شد.`);
        }
      }
    };

    const params = new URLSearchParams(window.location.search);
    const qService = params.get("service") || undefined;
    const qExtra = params.get("extra") || undefined;
    const qOil = params.get("oil") || undefined;
    if (qService || qExtra || qOil) {
      applySelection({ serviceId: qService, extraId: qExtra, oilId: qOil });
    }

    const handler = (e: Event) => {
      const ce = e as CustomEvent<{
        serviceId?: string;
        extraId?: string;
        oilId?: string;
      }>;
      if (ce.detail) applySelection(ce.detail);
    };
    window.addEventListener("energy-select-service", handler);
    return () => {
      window.removeEventListener("energy-select-service", handler);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const isSlotTaken = (
    sec: SectionId | null,
    dIdx: number | null,
    slotTime: string
  ) => {
    if (!sec || dIdx == null) return false;
    const iso = days[dIdx]?.isoDate;
    return bookedSlots.some(
      (b) => b.section === sec && b.isoDate === iso && b.slot === slotTime
    );
  };

  useEffect(() => {
    if (slot && dayIdx != null && isSlotTaken(section, dayIdx, slot)) {
      setSlot(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section, dayIdx, bookedSlots]);

  const svcObj = SERVICES.find((s) => s.id === serviceId) || null;
  const secObj = SECTIONS.find((s) => s.id === section) || null;
  const oilObj = OILS.find((o) => o.id === oilId) || null;
  const extrasObjs = EXTRA_SERVICES.filter((s) => extras.includes(s.id));
  const extrasTotal = extrasObjs.reduce((sum, s) => sum + s.price, 0);
  const total =
    (svcObj ? svcObj.price : 0) + extrasTotal + (oilObj ? oilObj.price : 0);

  const canNext =
    step === 1
      ? !!section
      : step === 2
        ? !!(section && serviceId)
        : step === 3
          ? dayIdx != null && slot != null
          : false;

  const toggleExtra = (id: string) =>
    setExtras((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const handleSubmit = async () => {
    const errs: { name?: string; phone?: string; submit?: string } = {};
    const name = form.name.trim();
    const phone = normalizePhone(form.phone);

    if (name.length < 3) {
      errs.name = "لطفاً نام و نام خانوادگی خود را کامل وارد کنید.";
    }
    if (!isValidIranMobile(phone)) {
      errs.phone = "شماره موبایل معتبر وارد کنید؛ مانند ۰۹۱۲۳۴۵۶۷۸۹";
    }
    setErrors(errs);
    if (Object.keys(errs).length || submitting) return;
    if (!section || !serviceId || dayIdx == null || !slot) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section,
          serviceId,
          extras,
          oilId,
          isoDate: days[dayIdx].isoDate,
          slot,
          name,
          phone,
          note: form.note.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors({
          submit: data.error || "ثبت رزرو با خطا مواجه شد؛ لطفاً مجدد تلاش کنید.",
        });
        if (res.status === 409) {
          // به‌روزرسانی اسلات‌های پرشده
          fetch("/api/bookings")
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => d?.bookedSlots && setBookedSlots(d.bookedSlots))
            .catch(() => {});
        }
        return;
      }

      const receipt = data.booking as BookingReceipt;
      setConfirmation(receipt);
      setBookedSlots((prev) => [
        ...prev,
        { section, isoDate: days[dayIdx].isoDate, slot },
      ]);
      try {
        window.localStorage.setItem(
          RECEIPT_STORAGE_KEY,
          JSON.stringify(receipt)
        );
      } catch {}
    } catch {
      setErrors({
        submit:
          "خطا در برقراری ارتباط با سرور؛ لطفاً اینترنت خود را بررسی کنید یا تلفنی تماس بگیرید.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyCode = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.code);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const resetBooking = () => {
    setConfirmation(null);
    setStep(1);
    setSection(null);
    setServiceId(null);
    setExtras([]);
    setOilId(null);
    setDayIdx(null);
    setSlot(null);
    setForm({ name: "", phone: "", note: "" });
    setErrors({});
    setCopied(false);
    try {
      window.localStorage.removeItem(RECEIPT_STORAGE_KEY);
    } catch {}
  };

  const inputCls = (err?: string) =>
    `w-full rounded-xl border bg-[#FDFCF9] py-2.5 pl-3.5 pr-9 text-[12.5px] text-[#162419] outline-none transition placeholder:text-[11.5px] placeholder:text-[#526155]/50 focus:ring-2 sm:py-3 sm:pl-4 sm:pr-11 sm:text-[13px] sm:placeholder:text-[12px] ${
      err
        ? "border-[#A8442E] focus:border-[#A8442E] focus:ring-[#A8442E]/15"
        : "border-[#E2DDD2] focus:border-[#60755C] focus:ring-[#60755C]/20"
    }`;

  return (
    <>
      <div className="mt-6 grid items-start gap-5 sm:mt-10 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="relative rounded-[1.4rem] border border-[#E2DDD2] bg-white p-4 shadow-[0_24px_70px_-30px_rgba(20,38,24,0.22)] sm:rounded-[2rem] sm:p-7">
          {confirmation ? (
            <div className="card-in py-1 text-center sm:py-2">
              <div className="relative mx-auto h-16 w-16 sm:h-20 sm:w-20">
                <span className="pulse-ring absolute inset-0 rounded-full border-2 border-[#C2A477]/60" />
                <span
                  className="pulse-ring absolute inset-0 rounded-full border-2 border-[#60755C]/50"
                  style={{ animationDelay: "1.2s" }}
                />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#1F3825] text-[#C2A477] shadow-[0_18px_44px_-16px_rgba(31,56,37,0.7)] sm:h-20 sm:w-20">
                  <Check size={30} strokeWidth={3} />
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-black text-[#162419] sm:mt-6 sm:text-2xl">
                رزرو شما با موفقیت ثبت شد
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-[12px] leading-[1.9] text-[#526155] sm:mt-2 sm:text-sm sm:leading-7">
                {confirmation.name} عزیز، نوبت شما ثبت شد. برای تسریع در تایید
                نهایی، می‌توانید خلاصه رزرو را با یک کلیک در واتساپ برای پذیرش
                ارسال کنید.
              </p>

              <div className="mx-auto mt-4 max-w-xs rounded-2xl border-2 border-dashed border-[#C2A477]/70 bg-[#FBF9F3] p-3.5 sm:mt-6 sm:p-4">
                <div className="text-[10.5px] font-bold text-[#526155] sm:text-[11px]">
                  کد پیگیری رزرو شما
                </div>
                <div
                  dir="ltr"
                  className="mt-1 text-[22px] font-black tracking-[0.16em] text-[#1F3825] sm:text-3xl"
                >
                  {confirmation.code}
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  className="mt-1.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-[#60755C] transition hover:bg-[#EFECE4] hover:text-[#162419] active:scale-[0.96] sm:mt-2 sm:text-xs"
                >
                  {copied ? (
                    <>
                      <Check size={12} />
                      کپی شد
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      کپی کد رزرو
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[#E2DDD2] bg-white text-right sm:mt-6">
                <div className="divide-y divide-[#EFECE4]">
                  {[
                    {
                      icon: Users,
                      label: "بخش سالن",
                      value: `${confirmation.section.title} (${confirmation.section.sub})`,
                    },
                    {
                      icon: Sparkles,
                      label: "خدمت اصلی",
                      value: `${confirmation.service.name} — ${confirmation.service.duration}`,
                    },
                    ...confirmation.extras.map((x) => ({
                      icon: GlassWater,
                      label: "خدمت مکمل",
                      value: `${x.name} (${faNum(x.price)} تومان)`,
                    })),
                    ...(confirmation.oil
                      ? [
                          {
                            icon: Droplets,
                            label: "روغن اختصاصی",
                            value: `روغن ${confirmation.oil.name} (${faNum(
                              confirmation.oil.price
                            )} تومان)`,
                          },
                        ]
                      : []),
                    {
                      icon: CalendarDays,
                      label: "روز مراجعه",
                      value: confirmation.day.fullLabel,
                    },
                    {
                      icon: Clock,
                      label: "ساعت مراجعه",
                      value: confirmation.slot,
                      ltr: true,
                    },
                    {
                      icon: Smartphone,
                      label: "شماره تماس",
                      value: formatPhoneFa(confirmation.phone),
                      ltr: true,
                    },
                    ...(confirmation.note
                      ? [
                          {
                            icon: StickyNote,
                            label: "یادداشت شما",
                            value: confirmation.note,
                          },
                        ]
                      : []),
                  ].map((r, ri) => {
                    const Ic = r.icon;
                    return (
                      <div
                        key={`${r.label}-${ri}`}
                        className="flex items-start justify-between gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3"
                      >
                        <span className="flex shrink-0 items-center gap-1.5 text-[10.5px] text-[#526155] sm:gap-2 sm:text-xs">
                          <Ic size={13} className="text-[#60755C]" />
                          {r.label}
                        </span>
                        <span
                          dir={"ltr" in r && r.ltr ? "ltr" : undefined}
                          className={`text-left text-[11.5px] font-bold text-[#162419] sm:text-[13px] ${
                            "ltr" in r && r.ltr ? "ltr-num" : ""
                          }`}
                        >
                          {r.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between gap-3 bg-[#EFECE4] px-3.5 py-3 sm:px-4 sm:py-3.5">
                  <span className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#526155] sm:gap-2 sm:text-xs">
                    <Wallet size={14} className="text-[#60755C]" />
                    مبلغ کل (تسویه در سالن)
                  </span>
                  <span className="whitespace-nowrap text-[14px] font-black text-[#1F3825] sm:text-base">
                    {toman(confirmation.total)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:mt-6 sm:flex-row sm:gap-3">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E6B42] px-6 py-3 text-[12.5px] font-extrabold text-white shadow-md transition hover:bg-[#175735] active:scale-[0.98] sm:w-auto sm:text-sm"
                >
                  <WhatsAppIcon size={17} />
                  ارسال تایید به واتساپ پذیرش
                </a>
                <button
                  type="button"
                  onClick={resetBooking}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E2DDD2] px-6 py-3 text-[12.5px] font-bold text-[#1F3825] transition hover:border-[#1F3825] hover:bg-[#1F3825] hover:text-[#F8F6F1] sm:w-auto sm:text-sm"
                >
                  <Plus size={15} />
                  ثبت رزرو جدید
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-start">
                {STEP_LABELS.map((label, i) => {
                  const n = i + 1;
                  const done = n < step;
                  const active = n === step;
                  return (
                    <React.Fragment key={label}>
                      {i > 0 && (
                        <div
                          className={`mt-4 h-[2px] flex-1 rounded-full transition-colors duration-500 sm:mt-[18px] ${
                            n <= step ? "bg-[#C2A477]" : "bg-[#E2DDD2]"
                          }`}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => n < step && setStep(n)}
                        disabled={n >= step}
                        className="flex w-[62px] shrink-0 flex-col items-center gap-1 disabled:cursor-default sm:w-[76px] sm:gap-1.5"
                        aria-label={`مرحله ${faNum(n)}: ${label}`}
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-[12px] font-extrabold transition-all duration-300 sm:h-9 sm:w-9 sm:text-sm ${
                            done
                              ? "border-transparent bg-[#1F3825] text-[#F8F6F1]"
                              : active
                                ? "border-transparent bg-[#C2A477] text-[#142618] shadow-[0_0_0_4px_rgba(194,164,119,0.2)]"
                                : "border-[#E2DDD2] bg-white text-[#526155]"
                          }`}
                        >
                          {done ? <Check size={14} strokeWidth={3} /> : faNum(n)}
                        </span>
                        <span
                          className={`whitespace-nowrap text-[9.5px] sm:text-[11px] ${
                            active
                              ? "font-extrabold text-[#162419]"
                              : "text-[#526155]"
                          }`}
                        >
                          {label}
                        </span>
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>

              <div
                key={step}
                className="card-in mt-6 min-h-[300px] sm:mt-8 sm:min-h-[350px]"
              >
                {step === 1 && (
                  <div>
                    <div className="mb-4 sm:mb-5">
                      <div className="text-[10.5px] font-bold text-[#A9885C] sm:text-[11px]">
                        مرحله ۱ از ۴
                      </div>
                      <h3 className="mt-0.5 text-[15px] font-extrabold text-[#162419] sm:mt-1 sm:text-lg">
                        برای کدام بخش سالن نوبت می‌خواهید؟
                      </h3>
                    </div>
                    <div
                      className="grid grid-cols-2 gap-3 sm:gap-4"
                      role="radiogroup"
                      aria-label="انتخاب بخش سالن"
                    >
                      {SECTIONS.map((sec) => {
                        const sel = section === sec.id;
                        const Ic = sec.id === "women" ? Flower2 : Leaf;
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            role="radio"
                            aria-checked={sel}
                            onClick={() => setSection(sec.id)}
                            className={`relative rounded-2xl border-2 p-4 text-center transition-all duration-300 active:scale-[0.98] sm:p-6 ${
                              sel
                                ? "border-[#C2A477] bg-[#FBF9F3] shadow-[0_14px_36px_-18px_rgba(194,164,119,0.7)]"
                                : "border-[#E2DDD2] bg-white hover:-translate-y-0.5 hover:border-[#60755C]/60"
                            }`}
                          >
                            <span
                              className={`absolute left-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#C2A477] text-[#142618] transition-transform duration-300 sm:left-4 sm:top-4 sm:h-6 sm:w-6 ${
                                sel ? "scale-100" : "scale-0"
                              }`}
                            >
                              <Check size={12} strokeWidth={3} />
                            </span>
                            <span
                              className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 sm:h-14 sm:w-14 ${
                                sel
                                  ? "bg-[#1F3825] text-[#C2A477]"
                                  : "bg-[#EFECE4] text-[#60755C]"
                              }`}
                            >
                              <Ic size={22} />
                            </span>
                            <span className="mt-2.5 block text-[13.5px] font-extrabold text-[#162419] sm:mt-4 sm:text-base">
                              {sec.title}
                            </span>
                            <span className="mt-0.5 block text-[10.5px] text-[#526155] sm:mt-1 sm:text-xs">
                              ({sec.sub})
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#EFECE4] px-3.5 py-3 text-[11px] leading-6 text-[#526155] sm:mt-5 sm:px-4 sm:text-xs">
                      <ShieldCheck
                        size={15}
                        className="mt-0.5 shrink-0 text-[#60755C]"
                      />
                      فضای سالن ثابت است و بخش آقایان و بانوان کاملاً مجزا، امن
                      و بهداشتی هستند؛ جلسات هر بخش توسط ماسور هم‌جنس انجام
                      می‌شود.
                    </p>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <div className="mb-3.5 sm:mb-4">
                      <div className="text-[10.5px] font-bold text-[#A9885C] sm:text-[11px]">
                        مرحله ۲ از ۴
                      </div>
                      <h3 className="mt-0.5 text-[15px] font-extrabold text-[#162419] sm:mt-1 sm:text-lg">
                        خدمت موردنظر خود را انتخاب کنید
                      </h3>
                    </div>

                    <div
                      className={`mb-3.5 flex flex-wrap items-center gap-2 rounded-xl p-2.5 transition sm:mb-4 ${
                        !section
                          ? "border border-[#C2A477]/70 bg-[#FBF9F3]"
                          : "bg-transparent p-0"
                      }`}
                    >
                      <span className="whitespace-nowrap text-[11px] font-bold text-[#526155] sm:text-xs">
                        بخش سالن:
                      </span>
                      {SECTIONS.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => setSection(sec.id)}
                          className={`whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-bold transition active:scale-[0.96] sm:px-4 sm:py-1.5 sm:text-xs ${
                            section === sec.id
                              ? "border-transparent bg-[#1F3825] text-[#F8F6F1]"
                              : "border-[#E2DDD2] bg-white text-[#526155] hover:border-[#60755C]"
                          }`}
                        >
                          {sec.title}
                        </button>
                      ))}
                      {!section && (
                        <span className="text-[10.5px] font-bold text-[#A9885C]">
                          لطفاً بخش بانوان یا آقایان را مشخص کنید
                        </span>
                      )}
                    </div>

                    <div
                      className="nice-scroll max-h-[290px] space-y-1 overflow-y-auto overscroll-contain rounded-2xl border border-[#E2DDD2] bg-[#FDFCF9] p-1.5 sm:max-h-[340px] sm:p-2"
                      role="radiogroup"
                      aria-label="انتخاب خدمت اصلی"
                    >
                      {CATEGORIES.filter((c) => c.id !== "extra").map((cat) => (
                        <div key={cat.id}>
                          <div className="flex items-center gap-1.5 px-2 pb-1 pt-2.5 text-[10.5px] font-extrabold text-[#60755C] sm:gap-2 sm:pt-3 sm:text-[11px]">
                            <Leaf size={11} className="text-[#C2A477]" />
                            {cat.label}
                          </div>
                          {SERVICES.filter((s) => s.cat === cat.id).map((s) => {
                            const sel = serviceId === s.id;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                role="radio"
                                aria-checked={sel}
                                onClick={() => setServiceId(s.id)}
                                className={`flex w-full items-center gap-2.5 rounded-xl border p-2.5 text-right transition-all active:bg-[#EFECE4] sm:gap-3 sm:p-3 ${
                                  sel
                                    ? "border-[#C2A477] bg-[#FBF9F3]"
                                    : "border-transparent hover:bg-[#EFECE4]/70"
                                }`}
                              >
                                <span
                                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 transition sm:h-5 sm:w-5 ${
                                    sel
                                      ? "border-[#C2A477] bg-[#C2A477] text-[#142618]"
                                      : "border-[#C9C2B2]"
                                  }`}
                                >
                                  {sel && <Check size={10} strokeWidth={4} />}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[12.5px] font-bold text-[#162419] sm:text-sm">
                                    {s.name}
                                  </span>
                                  <span className="block text-[10px] text-[#526155] sm:text-[11px]">
                                    {s.duration}
                                  </span>
                                </span>
                                <span className="whitespace-nowrap text-[11.5px] font-extrabold text-[#1F3825] sm:text-[13px]">
                                  {faNum(s.price)}{" "}
                                  <span className="text-[9.5px] font-medium text-[#526155] sm:text-[10px]">
                                    تومان
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 rounded-xl border border-[#E2DDD2] bg-[#FDFCF9] p-3 sm:mt-4 sm:p-4">
                      <div className="flex items-center gap-2 text-[12px] font-extrabold text-[#162419] sm:text-[13px]">
                        <GlassWater size={15} className="text-[#C2A477]" />
                        خدمات تکمیلی (اختیاری)
                      </div>
                      <div className="mt-2.5 space-y-1.5">
                        {EXTRA_SERVICES.map((x) => {
                          const sel = extras.includes(x.id);
                          return (
                            <button
                              key={x.id}
                              type="button"
                              aria-pressed={sel}
                              onClick={() => toggleExtra(x.id)}
                              className={`flex w-full items-center gap-2.5 rounded-xl border p-2.5 text-right transition-all active:scale-[0.99] ${
                                sel
                                  ? "border-[#C2A477] bg-[#FBF9F3]"
                                  : "border-[#E2DDD2] bg-white hover:border-[#60755C]/60"
                              }`}
                            >
                              <span
                                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border-2 transition sm:h-5 sm:w-5 ${
                                  sel
                                    ? "border-[#C2A477] bg-[#C2A477] text-[#142618]"
                                    : "border-[#C9C2B2] bg-white"
                                }`}
                              >
                                {sel && <Check size={11} strokeWidth={4} />}
                              </span>
                              <ServiceIcon
                                name={x.icon}
                                size={16}
                                className="shrink-0 text-[#60755C]"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block text-[12px] font-bold text-[#162419] sm:text-sm">
                                  {x.name}
                                </span>
                                <span className="block text-[10px] text-[#526155] sm:text-[11px]">
                                  {x.duration}
                                </span>
                              </span>
                              <span className="whitespace-nowrap text-[11px] font-extrabold text-[#A9885C] sm:text-[13px]">
                                <span dir="ltr" className="ltr-num">
                                  +{faNum(x.price)}
                                </span>{" "}
                                تومان
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-[#E2DDD2] bg-[#FDFCF9] p-3 sm:mt-4 sm:p-4">
                      <div className="flex items-center gap-2 text-[12px] font-extrabold text-[#162419] sm:text-[13px]">
                        <Droplets size={15} className="text-[#C2A477]" />
                        افزودن روغن اختصاصی (اختیاری)
                      </div>
                      <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                        {OILS.map((o) => {
                          const sel = oilId === o.id;
                          return (
                            <button
                              key={o.id}
                              type="button"
                              aria-pressed={sel}
                              onClick={() => setOilId(sel ? null : o.id)}
                              className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-right transition-all active:scale-[0.98] sm:flex-col sm:items-start sm:gap-1 ${
                                sel
                                  ? "border-[#C2A477] bg-[#FBF9F3]"
                                  : "border-[#E2DDD2] bg-white hover:border-[#60755C]/60"
                              }`}
                            >
                              <span className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#162419] sm:text-xs">
                                <Droplets
                                  size={13}
                                  className={
                                    sel
                                      ? "shrink-0 text-[#C2A477]"
                                      : "shrink-0 text-[#60755C]"
                                  }
                                />
                                روغن {o.name}
                              </span>
                              <span className="whitespace-nowrap text-[11px] font-extrabold text-[#A9885C]">
                                {faNum(o.price)} تومان
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {serviceId && (
                      <div className="mt-3 flex items-center justify-between rounded-xl bg-[#EFECE4] px-3.5 py-2.5 sm:mt-4 sm:px-4 sm:py-3">
                        <span className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-bold text-[#526155] sm:gap-2 sm:text-xs">
                          <Wallet size={14} className="text-[#60755C]" />
                          مبلغ کل تخمینی
                        </span>
                        <span className="whitespace-nowrap text-[14px] font-black text-[#1F3825] sm:text-lg">
                          {faNum(total)}{" "}
                          <span className="text-[10px] font-bold text-[#526155] sm:text-xs">
                            تومان
                          </span>
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <div className="mb-4 sm:mb-5">
                      <div className="text-[10.5px] font-bold text-[#A9885C] sm:text-[11px]">
                        مرحله ۳ از ۴
                      </div>
                      <h3 className="mt-0.5 text-[15px] font-extrabold text-[#162419] sm:mt-1 sm:text-lg">
                        روز و ساعت مراجعه را انتخاب کنید
                      </h3>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {days.map((d) => {
                        const sel = dayIdx === d.idx;
                        return (
                          <button
                            key={d.isoDate}
                            type="button"
                            aria-pressed={sel}
                            onClick={() => setDayIdx(d.idx)}
                            className={`flex flex-col items-center gap-0.5 rounded-xl border-2 px-2 py-2.5 transition-all active:scale-[0.97] sm:gap-1 sm:py-3 ${
                              sel
                                ? "border-[#C2A477] bg-[#FBF9F3] shadow-sm"
                                : "border-[#E2DDD2] bg-white hover:border-[#60755C]/60"
                            }`}
                          >
                            <span className="text-[12px] font-extrabold text-[#162419] sm:text-[13px]">
                              {d.label}
                            </span>
                            <span className="text-[9.5px] text-[#526155] sm:text-[10px]">
                              {d.date}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mb-2 mt-5 flex flex-wrap items-center justify-between gap-2 sm:mt-6">
                      <span className="text-[11px] font-bold text-[#526155] sm:text-xs">
                        ساعت‌های {dayIdx != null ? days[dayIdx].label : "روز انتخابی"}{" "}
                        (ساعات کاری: ۱۲:۰۰ تا ۲۴:۰۰)
                      </span>
                      <span className="flex items-center gap-2.5 text-[9.5px] text-[#526155] sm:gap-3 sm:text-[10px]">
                        <span className="flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full border border-[#C9C2B2] bg-white" />
                          آزاد
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-[#1F3825]" />
                          انتخاب شما
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-[#E2DDD2]" />
                          رزروشده
                        </span>
                      </span>
                    </div>

                    {dayIdx == null ? (
                      <div className="rounded-xl border border-dashed border-[#D8D2C2] bg-[#FDFCF9] p-5 text-center text-[11px] leading-6 text-[#526155] sm:p-6 sm:text-xs">
                        ابتدا یکی از روزهای بالا را انتخاب کنید تا ساعت‌های خالی
                        نمایش داده شود.
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                        {TIME_SLOTS.map((t) => {
                          const taken = isSlotTaken(section, dayIdx, t);
                          const sel = slot === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              disabled={taken}
                              aria-pressed={sel}
                              onClick={() => setSlot(t)}
                              className={`flex flex-col items-center rounded-full border py-2.5 transition-all active:scale-[0.96] ${
                                taken
                                  ? "cursor-not-allowed border-transparent bg-[#EFECE4] text-[#526155]/45"
                                  : sel
                                    ? "border-transparent bg-[#1F3825] text-[#F8F6F1] shadow-md"
                                    : "border-[#E2DDD2] bg-white text-[#162419] hover:border-[#60755C]"
                              }`}
                            >
                              <span
                                className={`text-[13px] font-bold sm:text-sm ${
                                  taken ? "line-through" : ""
                                }`}
                              >
                                {t}
                              </span>
                              {taken && (
                                <span className="text-[8.5px] sm:text-[9px]">
                                  رزروشده
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <p className="mt-4 flex items-start gap-1.5 text-[10.5px] leading-5 text-[#526155] sm:mt-5 sm:gap-2 sm:text-[11px] sm:leading-6">
                      <Clock
                        size={13}
                        className="mt-0.5 shrink-0 text-[#60755C]"
                      />
                      رزرو آنلاین برای روزهای فردا به بعد فعال است. برای استعلام
                      نوبت فوری امروز می‌توانید مستقیم تماس بگیرید.
                    </p>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <div className="mb-4 sm:mb-5">
                      <div className="text-[10.5px] font-bold text-[#A9885C] sm:text-[11px]">
                        مرحله ۴ از ۴
                      </div>
                      <h3 className="mt-0.5 text-[15px] font-extrabold text-[#162419] sm:mt-1 sm:text-lg">
                        اطلاعات مراجعه‌کننده
                      </h3>
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSubmit();
                      }}
                      noValidate
                    >
                      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                        <div>
                          <label
                            htmlFor="bk-name"
                            className="mb-1.5 block text-[11.5px] font-bold text-[#526155] sm:text-xs"
                          >
                            نام و نام خانوادگی{" "}
                            <span className="text-[#A8442E]">*</span>
                          </label>
                          <div className="relative">
                            <User
                              size={15}
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#60755C]"
                            />
                            <input
                              id="bk-name"
                              value={form.name}
                              autoComplete="name"
                              placeholder="مثلاً سارا محمدی"
                              onChange={(e) => {
                                setForm((f) => ({
                                  ...f,
                                  name: e.target.value,
                                }));
                                setErrors((er) => ({
                                  ...er,
                                  name: undefined,
                                  submit: undefined,
                                }));
                              }}
                              className={inputCls(errors.name)}
                            />
                          </div>
                          {errors.name && (
                            <p className="mt-1.5 flex items-center gap-1 text-[10.5px] text-[#A8442E] sm:text-[11px]">
                              <AlertCircle size={12} />
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="bk-phone"
                            className="mb-1.5 block text-[11.5px] font-bold text-[#526155] sm:text-xs"
                          >
                            شماره موبایل{" "}
                            <span className="text-[#A8442E]">*</span>
                          </label>
                          <div className="relative">
                            <Smartphone
                              size={15}
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#60755C]"
                            />
                            <input
                              id="bk-phone"
                              dir="ltr"
                              inputMode="tel"
                              maxLength={15}
                              value={form.phone}
                              autoComplete="tel"
                              placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
                              onChange={(e) => {
                                setForm((f) => ({
                                  ...f,
                                  phone: e.target.value,
                                }));
                                setErrors((er) => ({
                                  ...er,
                                  phone: undefined,
                                  submit: undefined,
                                }));
                              }}
                              className={`${inputCls(errors.phone)} text-left`}
                            />
                          </div>
                          {errors.phone && (
                            <p className="mt-1.5 flex items-center gap-1 text-[10.5px] text-[#A8442E] sm:text-[11px]">
                              <AlertCircle size={12} />
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="mt-3.5 sm:mt-4">
                        <label
                          htmlFor="bk-note"
                          className="mb-1.5 block text-[11.5px] font-bold text-[#526155] sm:text-xs"
                        >
                          یادداشت اختیاری (نواحی دارای درد یا ترجیح شما)
                        </label>
                        <div className="relative">
                          <StickyNote
                            size={15}
                            className="pointer-events-none absolute right-3.5 top-3 text-[#60755C]"
                          />
                          <textarea
                            id="bk-note"
                            rows={3}
                            maxLength={300}
                            value={form.note}
                            placeholder="مثلاً ناحیه دارای گرفتگی: گردن و شانه راست"
                            onChange={(e) =>
                              setForm((f) => ({ ...f, note: e.target.value }))
                            }
                            className={`${inputCls()} resize-none leading-7`}
                          />
                        </div>
                      </div>

                      {errors.submit && (
                        <p className="mt-3 flex items-center gap-1.5 rounded-xl border border-[#A8442E]/30 bg-[#A8442E]/5 px-3.5 py-2.5 text-[11.5px] font-bold text-[#A8442E]">
                          <AlertCircle size={14} className="shrink-0" />
                          {errors.submit}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] to-[#D9BE93] py-3.5 text-[13.5px] font-black text-[#142618] shadow-[0_16px_40px_-16px_rgba(194,164,119,0.8)] transition-all hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-70 disabled:hover:translate-y-0 sm:mt-6 sm:py-4 sm:text-[15px]"
                      >
                        {submitting ? (
                          <>
                            <Loader2 size={17} className="animate-spin" />
                            در حال ثبت نهایی رزرو...
                          </>
                        ) : (
                          <>
                            <Ticket size={17} />
                            ثبت نهایی و دریافت کد رزرو
                          </>
                        )}
                      </button>
                      <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-[#526155] sm:mt-3 sm:text-[11px]">
                        <Lock size={11} className="shrink-0" />
                        شماره شما فقط برای هماهنگی نوبت استفاده می‌شود؛ پرداخت
                        کامل در سالن انجام می‌گیرد.
                      </p>
                    </form>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 z-10 -mx-4 mt-5 flex items-center justify-between gap-2 border-t border-[#EFECE4] bg-white/95 px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-10px_24px_-16px_rgba(20,38,24,0.2)] backdrop-blur-md sm:mx-0 sm:gap-4 sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-5 sm:shadow-none sm:backdrop-blur-none">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full border border-[#E2DDD2] bg-white px-4 text-[11.5px] font-bold text-[#526155] transition hover:border-[#60755C] hover:text-[#162419] active:scale-[0.97] sm:h-11 sm:px-5 sm:text-sm"
                  >
                    <ChevronRight size={14} />
                    مرحله قبل
                  </button>
                ) : (
                  <span />
                )}
                {step >= 2 && total > 0 && (
                  <div className="whitespace-nowrap text-center">
                    <div className="hidden text-[9.5px] text-[#526155] sm:block sm:text-[10px]">
                      مبلغ کل تخمینی
                    </div>
                    <div className="text-[11px] font-black text-[#1F3825] sm:text-sm">
                      {toman(total)}
                    </div>
                  </div>
                )}
                {step < 4 && (
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => canNext && setStep((s) => s + 1)}
                    className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1F3825] px-5 text-[11.5px] font-extrabold text-[#F8F6F1] transition-all hover:-translate-y-0.5 hover:bg-[#142618] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 sm:h-11 sm:px-7 sm:text-sm"
                  >
                    ادامه
                    <ChevronLeft size={14} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        <div className="lg:sticky lg:top-24">
          <div className="grain relative overflow-hidden rounded-[1.4rem] bg-[#142618] p-5 text-[#F8F6F1] shadow-[0_30px_80px_-30px_rgba(20,38,24,0.6)] sm:rounded-[2rem] sm:p-7">
            <Fern className="pointer-events-none absolute -bottom-12 -left-8 h-52 w-auto rotate-12 text-[#60755C]/25 sm:h-64" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#60755C]/20 blur-3xl sm:h-48 sm:w-48" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-extrabold sm:text-lg">
                  خلاصه رزرو
                </h3>
                {confirmation ? (
                  <span className="flex items-center gap-1 rounded-full bg-[#C2A477]/15 px-2.5 py-1 text-[10px] font-bold text-[#C2A477] sm:px-3 sm:text-[11px]">
                    <CheckCircle2 size={12} />
                    ثبت شد
                  </span>
                ) : (
                  <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-[#F8F6F1]/65 sm:px-3 sm:text-[11px]">
                    مرحله {faNum(step)} از ۴
                  </span>
                )}
              </div>
              <div className="mt-3 divide-y divide-white/[0.07] sm:mt-4">
                <SummaryRow
                  icon={Users}
                  label="بخش سالن"
                  value={
                    confirmation
                      ? confirmation.section.title
                      : secObj
                        ? secObj.title
                        : "انتخاب نشده"
                  }
                  muted={!confirmation && !secObj}
                />
                <SummaryRow
                  icon={Sparkles}
                  label="خدمت"
                  value={
                    confirmation
                      ? `${confirmation.service.name} (${confirmation.service.duration})`
                      : svcObj
                        ? `${svcObj.name} (${svcObj.duration})`
                        : "انتخاب نشده"
                  }
                  muted={!confirmation && !svcObj}
                />
                <SummaryRow
                  icon={GlassWater}
                  label="خدمات تکمیلی"
                  value={
                    confirmation
                      ? confirmation.extras.length
                        ? confirmation.extras.map((s) => s.name).join(" + ")
                        : "—"
                      : extrasObjs.length
                        ? extrasObjs.map((s) => s.name).join(" + ")
                        : "—"
                  }
                  muted={
                    confirmation
                      ? !confirmation.extras.length
                      : !extrasObjs.length
                  }
                />
                <SummaryRow
                  icon={Droplets}
                  label="روغن اختصاصی"
                  value={
                    confirmation
                      ? confirmation.oil
                        ? `روغن ${confirmation.oil.name}`
                        : "—"
                      : oilObj
                        ? `روغن ${oilObj.name}`
                        : "—"
                  }
                  muted={confirmation ? !confirmation.oil : !oilObj}
                />
                <SummaryRow
                  icon={CalendarDays}
                  label="روز مراجعه"
                  value={
                    confirmation
                      ? confirmation.day.fullLabel
                      : dayIdx != null
                        ? days[dayIdx].fullLabel
                        : "—"
                  }
                  muted={!confirmation && dayIdx == null}
                />
                <SummaryRow
                  icon={Clock}
                  label="ساعت"
                  value={confirmation ? confirmation.slot : slot ?? "—"}
                  muted={!confirmation && !slot}
                />
              </div>

              <div className="mt-3 rounded-2xl bg-white/[0.06] p-3.5 sm:mt-4 sm:p-4">
                <div className="flex items-center gap-1.5 text-[10px] text-[#F8F6F1]/65 sm:gap-2 sm:text-[11px]">
                  <Wallet size={13} className="text-[#C2A477]" />
                  مبلغ کل تخمینی
                </div>
                <div className="mt-1 whitespace-nowrap text-[20px] font-black text-[#C2A477] sm:text-3xl">
                  {(confirmation ? confirmation.total : total) > 0
                    ? faNum(confirmation ? confirmation.total : total)
                    : "—"}{" "}
                  <span className="text-[12px] font-bold text-[#F8F6F1]/70 sm:text-sm">
                    تومان
                  </span>
                </div>
              </div>

              {confirmation && (
                <div
                  dir="ltr"
                  className="mt-3 rounded-xl border border-dashed border-[#C2A477]/50 px-4 py-2 text-center text-[13px] font-black tracking-[0.15em] text-[#C2A477] sm:text-sm"
                >
                  {confirmation.code}
                </div>
              )}

              <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-5 text-[#F8F6F1]/60 sm:mt-4 sm:gap-2 sm:text-[11px] sm:leading-6">
                <ShieldCheck
                  size={13}
                  className="mt-0.5 shrink-0 text-[#C2A477]"
                />
                رزرو آنلاین بدون پیش‌پرداخت است؛ تسویه کامل پس از جلسه در سالن
                انجام می‌شود.
              </p>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[76px] z-[70] flex justify-center px-4 sm:bottom-6">
          <div
            role="status"
            className="card-in pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-[#C2A477]/40 bg-[#142618]/95 px-4 py-2.5 text-[11.5px] text-[#F8F6F1] shadow-2xl backdrop-blur sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm"
          >
            <CheckCircle2 size={15} className="shrink-0 text-[#C2A477]" />
            <span className="truncate">{toast}</span>
          </div>
        </div>
      )}
    </>
  );
}
