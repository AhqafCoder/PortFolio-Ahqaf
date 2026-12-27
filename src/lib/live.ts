import { SITE } from "./data";
import { parseCalendar } from "./calendar";
import snapshot from "./calendar-snapshot.json";
export async function getActivity() {
  try {
    const response = await fetch("https://github.com/users/" + SITE.handle + "/contributions", {
      headers: { "Accept-Language": "en-US" },
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 900 },
    });
    if (response.ok) return { ...parseCalendar(await response.text()), offline: false };
  } catch {
    /* Keep a dated calendar available if the upstream format or connection fails. */
  }
  return { ...snapshot, offline: true };
}
