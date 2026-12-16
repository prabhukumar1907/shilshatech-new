const BUSINESS_TIME_ZONE = "Asia/Kolkata";
const BUSINESS_DAYS = new Set([
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
]);

export const isBusinessAvailable = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    weekday: "long",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);

  const weekday = parts.find((part) => part.type === "weekday")?.value;
  const hour = Number(parts.find((part) => part.type === "hour")?.value);

  return BUSINESS_DAYS.has(weekday) && hour >= 9 && hour < 19;
};
