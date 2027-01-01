const TIME_ZONE = "America/Los_Angeles";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const OPENS_AT_MINUTES = 10 * 60;
const CLOSES_AT_MINUTES = 18 * 60;

type AuburnWeekday = (typeof WEEKDAYS)[number];

type PacificClock = {
  weekday: AuburnWeekday;
  minutes: number;
};

export type AuburnHoursStatus = {
  open: boolean;
  label: string;
};

export const AUBURN_STATUS_FALLBACK = "Mon–Sat 10 AM–6 PM";

function pacificClock(now: Date): PacificClock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);

  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const weekday = (lookup.weekday ?? "Sun") as AuburnWeekday;
  const hour = Number.parseInt(lookup.hour ?? "0", 10);
  const minute = Number.parseInt(lookup.minute ?? "0", 10);

  return {
    weekday,
    minutes: (hour === 24 ? 0 : hour) * 60 + minute,
  };
}

function isOpenWeekday(weekday: AuburnWeekday): boolean {
  return weekday !== "Sun";
}

function nextOpenWeekday(weekday: AuburnWeekday, minutes: number): AuburnWeekday {
  if (isOpenWeekday(weekday) && minutes < OPENS_AT_MINUTES) return weekday;

  const start = WEEKDAYS.indexOf(weekday);
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = WEEKDAYS[(start + offset) % 7];
    if (isOpenWeekday(next)) return next;
  }

  return "Mon";
}

export function isAuburnOpen(now = new Date()): boolean {
  const { weekday, minutes } = pacificClock(now);
  return isOpenWeekday(weekday) && minutes >= OPENS_AT_MINUTES && minutes < CLOSES_AT_MINUTES;
}

export function getAuburnHoursStatus(now = new Date()): AuburnHoursStatus {
  const { weekday, minutes } = pacificClock(now);
  const open = isOpenWeekday(weekday) && minutes >= OPENS_AT_MINUTES && minutes < CLOSES_AT_MINUTES;

  if (open) {
    return { open: true, label: "Open · closes at 6 PM" };
  }

  return {
    open: false,
    label: `Closed · opens at 10 AM ${nextOpenWeekday(weekday, minutes)}`,
  };
}

export function auburnStatusLabel(now = new Date()): "Open" | "Closed" {
  return isAuburnOpen(now) ? "Open" : "Closed";
}

/** Runs in the browser before paint so the hero badge does not flash a placeholder. */
export function auburnStatusInlineScript(elementId: string): string {
  return `(function(){var root=document.getElementById(${JSON.stringify(elementId)});if(!root)return;var parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date());var lookup={};for(var i=0;i<parts.length;i++)lookup[parts[i].type]=parts[i].value;var weekday=lookup.weekday||"Sun";var hour=parseInt(lookup.hour||"0",10);if(hour===24)hour=0;var minutes=hour*60+parseInt(lookup.minute||"0",10);var days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];var open=weekday!=="Sun"&&minutes>=600&&minutes<1080;var label="Open · closes at 6 PM";if(!open){var next=weekday;if(!(weekday!=="Sun"&&minutes<600)){var start=days.indexOf(weekday);for(var offset=1;offset<=7;offset++){var candidate=days[(start+offset)%7];if(candidate!=="Sun"){next=candidate;break;}}}label="Closed · opens at 10 AM "+next;}var text=root.querySelector("[data-status-label]");if(text)text.textContent=label;root.classList.toggle("is-open",open);root.classList.toggle("is-closed",!open);})();`;
}
