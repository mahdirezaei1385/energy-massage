import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

export interface NotificationResult {
  bale: boolean;
  telegram: boolean;
  ntfy: boolean;
  anySent: boolean;
}

export interface StoredBooking {
  code: string;
  createdAt: string;
  section: "women" | "men";
  sectionTitle: string;
  serviceId: string;
  serviceName: string;
  serviceDuration: string;
  servicePrice: number;
  extras: { id: string; name: string; price: number }[];
  oil: { id: string; name: string; price: number } | null;
  isoDate: string;
  dayLabel: string;
  slot: string;
  name: string;
  phone: string;
  note: string;
  total: number;
  notifications: NotificationResult;
}

export interface StoredPendingReview {
  id: string;
  createdAt: string;
  name: string;
  stars: number;
  text: string;
  status: "pending" | "approved";
}

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, filename), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filename: string, data: T): Promise<boolean> {
  try {
    await ensureDir();
    await fs.writeFile(
      path.join(DATA_DIR, filename),
      JSON.stringify(data, null, 2),
      "utf-8"
    );
    return true;
  } catch (err) {
    console.error(`[storage] Failed writing ${filename}:`, err);
    return false;
  }
}

export async function getStoredBookings(): Promise<StoredBooking[]> {
  return readJsonFile<StoredBooking[]>("bookings.json", []);
}

export async function appendBooking(booking: StoredBooking): Promise<boolean> {
  const existing = await getStoredBookings();
  existing.unshift(booking);
  return writeJsonFile("bookings.json", existing);
}

export async function getPendingReviews(): Promise<StoredPendingReview[]> {
  return readJsonFile<StoredPendingReview[]>("reviews.json", []);
}

export async function appendReview(
  review: StoredPendingReview
): Promise<boolean> {
  const existing = await getPendingReviews();
  existing.unshift(review);
  return writeJsonFile("reviews.json", existing);
}

/**
 * ۱) ارسال رایگان و بدون فیلترشکن به ربات بله (پیشنهادی برای ایران)
 * API رسمی بله: https://tapi.bale.ai/bot<TOKEN>/sendMessage
 */
export async function sendBaleNotification(plainText: string): Promise<boolean> {
  const token = process.env.BALE_BOT_TOKEN?.trim();
  const chatId = process.env.BALE_CHAT_ID?.trim();
  if (!token || !chatId) return false;

  try {
    const res = await fetch(
      `https://tapi.bale.ai/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: plainText,
        }),
        signal: AbortSignal.timeout(8000),
      }
    );
    return res.ok;
  } catch (err) {
    console.error("[bale] Notification failed:", err);
    return false;
  }
}

/**
 * ۲) ارسال رایگان به ربات تلگرام (در صورت تنظیم در .env.local)
 */
export async function sendTelegramNotification(
  htmlText: string
): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return false;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlText,
          parse_mode: "HTML",
        }),
        signal: AbortSignal.timeout(8000),
      }
    );
    return res.ok;
  } catch (err) {
    console.error("[telegram] Notification failed:", err);
    return false;
  }
}

/**
 * ۳) ارسال پوش‌نوتیفیکیشن رایگان و فوری روی گوشی پذیرش با ntfy.sh (بدون نیاز به ساخت ربات)
 */
export async function sendNtfyNotification(
  title: string,
  plainText: string
): Promise<boolean> {
  const topic = process.env.NTFY_TOPIC?.trim();
  if (!topic) return false;

  const baseUrl = (process.env.NTFY_SERVER_URL || "https://ntfy.sh").replace(
    /\/$/,
    ""
  );

  try {
    const res = await fetch(`${baseUrl}/${encodeURIComponent(topic)}`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        Title: "Energy Massage - New Notification",
        Priority: "high",
        Tags: "bell,sparkles",
      },
      body: `${title}\n\n${plainText}`,
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch (err) {
    console.error("[ntfy] Notification failed:", err);
    return false;
  }
}

/**
 * ارسال هم‌زمان اعلان رایگان به همه کانال‌های فعال پذیرش (بله + تلگرام + ntfy)
 */
export async function notifyReception(params: {
  title: string;
  plainText: string;
  htmlText: string;
}): Promise<NotificationResult> {
  const [bale, telegram, ntfy] = await Promise.all([
    sendBaleNotification(params.plainText),
    sendTelegramNotification(params.htmlText),
    sendNtfyNotification(params.title, params.plainText),
  ]);

  return {
    bale,
    telegram,
    ntfy,
    anySent: bale || telegram || ntfy,
  };
}
