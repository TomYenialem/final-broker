import { useEffect, useState } from "react";

function formatTimeAgo(dateString: string) {
  const date = new Date(dateString);
  const diff = Date.now() - date.getTime();
  const seconds = Math.floor(diff / 1000);

  // Show full date if older than 30 days
  if (seconds > 2592000) {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1)
      return rtf.format(-count, interval.label as Intl.RelativeTimeFormatUnit);
  }

  return "just now";
}

export function useTimeAgo(dateString?: string) {
  const [timeAgo, setTimeAgo] = useState(() =>
    dateString ? formatTimeAgo(dateString) : ""
  );

  useEffect(() => {
    if (!dateString) return;

    // Update every minute
    const interval = setInterval(() => {
      setTimeAgo(formatTimeAgo(dateString));
    }, 60000);

    // Initial render
    setTimeAgo(formatTimeAgo(dateString));

    return () => clearInterval(interval);
  }, [dateString]);

  return timeAgo;
}
