// "13 December 2026", in Tokyo time so a post published late at night
// doesn't show the day before.
export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Tokyo",
  });
}
