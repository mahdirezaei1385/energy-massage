export const faNum = (n: number | string): string => {
  if (typeof n === "number") {
    return n.toLocaleString("fa-IR");
  }
  return n.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
};

export const toman = (n: number): string => `${faNum(n)} تومان`;

export const normalizeDigits = (str = ""): string =>
  str
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

export const normalizePhone = (str = ""): string =>
  normalizeDigits(str).replace(/[\s\-()]/g, "");

export const isValidIranMobile = (phone: string): boolean =>
  /^09\d{9}$/.test(normalizePhone(phone));

export const formatPhoneFa = (phone: string): string => {
  const clean = normalizePhone(phone);
  if (/^09\d{9}$/.test(clean)) {
    return faNum(`${clean.slice(0, 4)} ${clean.slice(4, 7)} ${clean.slice(7)}`);
  }
  return faNum(phone);
};

export interface BookingDay {
  idx: number;
  isoDate: string; // YYYY-MM-DD in Asia/Tehran
  label: string;
  date: string;
  fullLabel: string;
}

/**
 * تولید روزهای قابل رزرو بر اساس زمان رسمی تهران (Asia/Tehran)
 * مطابق قانون مجموعه: رزرو آنلاین از «فردا» تا ۶ روز آینده انجام می‌شود.
 */
export function getBookingDays(count = 6): BookingDay[] {
  const out: BookingDay[] = [];
  const now = new Date();
  const tz = "Asia/Tehran";

  for (let i = 1; i <= count; i++) {
    const d = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
    const isoParts = new Intl.DateTimeFormat("en-CA", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d);

    const weekday = new Intl.DateTimeFormat("fa-IR", {
      timeZone: tz,
      weekday: "long",
    }).format(d);

    const date = new Intl.DateTimeFormat("fa-IR", {
      timeZone: tz,
      day: "numeric",
      month: "long",
    }).format(d);

    const label = i === 1 ? "فردا" : i === 2 ? "پس‌فردا" : weekday;

    out.push({
      idx: i - 1,
      isoDate: isoParts,
      label,
      date,
      fullLabel: `${label} • ${date}`,
    });
  }

  return out;
}

export function getCurrentPersianYear(): string {
  return new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran",
    year: "numeric",
  }).format(new Date());
}
