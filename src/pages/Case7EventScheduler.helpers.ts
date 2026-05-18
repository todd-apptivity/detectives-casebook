// Calendar helpers for the Event Scheduler.
//
// These avoid the Intl/Date timezone surprises by parsing the date string
// manually and computing the weekday with Zeller's congruence.

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Zeller's congruence (Gregorian). Returns a number in [0..6].
function zellerH(year: number, month: number, day: number): number {
  let m = month;
  let y = year;
  if (m < 3) {
    m += 12;
    y -= 1;
  }
  const k = y % 100;
  const j = Math.floor(y / 100);
  const h =
    day +
    Math.floor((13 * (m + 1)) / 5) +
    k +
    Math.floor(k / 4) +
    Math.floor(j / 4) -
    2 * j;
  return ((h % 7) + 7) % 7;
}

export function dayOfWeek(year: number, month: number, day: number): string {
  return DAY_NAMES[zellerH(year, month, day)];
}

// 12-hour clock conversion. Avoids locale variation across browsers.
export function formatTime12(timeStr: string): string {
  const [hh, mm] = timeStr.split(':').map(Number);
  const hour12 = (hh + 11) % 12;
  const period = hh >= 12 ? 'PM' : 'AM';
  const mins = String(mm);
  return `${hour12}:${mins} ${period}`;
}

export function formatScheduledEvent(date: string, time: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = dayOfWeek(year, month, day);
  const monthName = MONTH_NAMES[month - 1];
  const timeStr = formatTime12(time);
  return `Event scheduled for ${weekday}, ${monthName} ${day} at ${timeStr}`;
}
