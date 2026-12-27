const TIME_ZONE = "America/Los_Angeles";

type PacificParts = {
  weekday: string;
  hour: number;
  minute: number;
};

function pacificParts(now: Date): PacificParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);

  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    weekday: lookup.weekday ?? "",
    hour: Number.parseInt(lookup.hour ?? "0", 10),
    minute: Number.parseInt(lookup.minute ?? "0", 10),
  };
}

export function isAuburnOpen(now = new Date()): boolean {
  const { weekday, hour, minute } = pacificParts(now);
  if (weekday === "Sun") return false;
  const minutes = hour * 60 + minute;
  return minutes >= 10 * 60 && minutes < 18 * 60;
}

export function auburnStatusLabel(now = new Date()): "Open" | "Closed" {
  return isAuburnOpen(now) ? "Open" : "Closed";
}
