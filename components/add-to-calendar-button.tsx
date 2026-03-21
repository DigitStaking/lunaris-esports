"use client";

type Props = {
  title: string;
  date: string | null;
  description?: string;
  location?: string;
};

function formatGoogleDate(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

export default function AddToCalendarButton({
  title,
  date,
  description = "",
  location = "",
}: Props) {
  function handleGoogleCalendar() {
    if (!date) return;

    const startDate = new Date(date);
    if (Number.isNaN(startDate.getTime())) return;

    const endDate = new Date(startDate);
    endDate.setHours(endDate.getHours() + 2);

    const start = formatGoogleDate(startDate);
    const end = formatGoogleDate(endDate);

    const url = new URL("https://calendar.google.com/calendar/render");
    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set("text", title);
    url.searchParams.set("dates", `${start}/${end}`);
    if (description) url.searchParams.set("details", description);
    if (location) url.searchParams.set("location", location);

    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  return (
    <button
      onClick={handleGoogleCalendar}
      className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition hover:border-[#D5182A]/40 hover:bg-[#D5182A]/10 hover:text-[#ff5a6b]"
    >
      add to calendar
    </button>
  );
}