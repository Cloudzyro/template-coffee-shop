import { site } from "../data/site";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const shortMonths = months.map((m) => m.slice(0, 3));
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d, weekday: days[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] };
}

/** November 20, 2026 */
export const longDate = (iso: string) => {
  const p = parts(iso);
  return `${months[p.m - 1]} ${p.d}, ${p.y}`;
};

/** Saturday, December 5 */
export const eventDate = (iso: string) => {
  const p = parts(iso);
  return `${p.weekday}, ${months[p.m - 1]} ${p.d}`;
};

/** { month: "Nov", day: "20", year: "26" } for the roast stamp */
export const stampDate = (iso: string) => {
  const p = parts(iso);
  return { month: shortMonths[p.m - 1], day: String(p.d), year: String(p.y).slice(2) };
};

/** 06:30 to 6:30 am, 17:00 to 5 pm */
export const time = (hhmm?: string) => {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, "0")} ${suffix}` : `${hour} ${suffix}`;
};

export const orderUrl = (import.meta.env.PUBLIC_ORDER_URL as string | undefined) || site.orderUrl || "";
