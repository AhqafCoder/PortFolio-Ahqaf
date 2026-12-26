// GitHub's public calendar groups entries by weekday. Keep the counts in date order.
export function parseCalendar(html: string) {
  const tooltips = new Map<string, number>();
  for (const [, id, count] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi,
  )) {
    tooltips.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
  }
  const days: { date: string; count: number }[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
    const date = cell.match(/data-date="([^"]+)"/)?.[1];
    const count = tooltips.get(cell.match(/\bid="([^"]+)"/)?.[1] ?? "");
    if (!date || count == null || !Number.isFinite(count)) throw Error("Incomplete contribution day");
    days.push({ date, count });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 365 || days.length > 371) throw Error("Incomplete year");
  return { start: days[0].date, counts: days.map((day) => day.count) };
}
