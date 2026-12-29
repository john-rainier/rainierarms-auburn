import { getStoreContact } from "@/lib/cms";
import { DIRECTIONS_URL, STORE_ADDRESS, STORE_HOURS } from "@/lib/site-config";

export async function VisitBar({
  compact = false,
  showDirections = true,
}: {
  compact?: boolean;
  showDirections?: boolean;
}) {
  const contact = await getStoreContact();
  const hoursPrimary = contact.hoursOverridden ? contact.hoursDisplay : STORE_HOURS.bar;
  const hoursSunday = contact.hoursOverridden ? null : STORE_HOURS.sunday;

  if (compact) {
    return (
      <div className="visit-bar border-y border-hairline bg-charcoal">
        <p className="container-pad py-3 font-mono text-[13px] uppercase leading-[18px] tracking-[0.08em]">
          {hoursPrimary}
          {hoursSunday ? ` · ${hoursSunday}` : ""}
        </p>
      </div>
    );
  }

  return (
    <div className="visit-bar border-y border-hairline bg-charcoal">
      <div className="container-pad grid grid-cols-2 items-center gap-x-4 gap-y-3 py-4 md:min-h-[103px] md:grid-cols-4 md:gap-6 md:py-3">
        <div className="min-w-0">
          <p className="kicker">Address</p>
          <p className="mt-1 text-base leading-[26px]">{STORE_ADDRESS.full}</p>
        </div>
        <div className="min-w-0">
          <p className="kicker">Phone</p>
          <a className="tap-link mt-1 text-base leading-[26px] hover:text-white" href={`tel:${contact.phoneTel}`}>
            {contact.phoneDisplay}
          </a>
        </div>
        <div className="col-span-2 min-w-0 md:col-span-1">
          <p className="kicker">Hours</p>
          <p className="mt-1 font-mono text-[13px] uppercase leading-[18px] tracking-[0.08em]">
            <span className="block">{hoursPrimary}</span>
            {hoursSunday ? <span className="block">{hoursSunday}</span> : null}
          </p>
        </div>
        {showDirections ? (
          <div className="col-span-2 flex items-end md:col-span-1">
            <a className="btn btn-primary w-full md:w-auto" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
