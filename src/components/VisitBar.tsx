import { getStoreContact } from "@/lib/cms";
import { DIRECTIONS_URL, STORE_ADDRESS } from "@/lib/site-config";

export async function VisitBar() {
  const contact = await getStoreContact();

  return (
    <div className="border-y border-hairline bg-charcoal">
      <div className="container-pad grid grid-cols-1 gap-2 py-3 md:grid-cols-4 md:items-end md:gap-4 md:py-4">
        <div className="min-w-0">
          <p className="kicker">Address</p>
          <p className="mt-1 text-sm leading-6">{STORE_ADDRESS.full}</p>
        </div>
        <div className="min-w-0">
          <p className="kicker">Phone</p>
          <a className="tap-link mt-1 text-sm hover:text-white" href={`tel:${contact.phoneTel}`}>
            {contact.phoneDisplay}
          </a>
        </div>
        <div className="min-w-0">
          <p className="kicker">Hours</p>
          <p className="mt-1 font-mono text-sm leading-6">{contact.hoursDisplay}</p>
        </div>
        <div className="hidden items-end md:flex">
          <a className="btn btn-primary w-full md:w-auto" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
}
