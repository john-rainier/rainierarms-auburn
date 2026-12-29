import Image from "next/image";
import type { AuburnEvent } from "@/lib/cms";

function EventCta({ event }: { event: AuburnEvent }) {
  if (!event.ctaUrl || !event.ctaLabel) return null;
  const external = event.ctaUrl.startsWith("http://") || event.ctaUrl.startsWith("https://");
  return (
    <a
      className="btn btn-primary mt-6 w-fit"
      href={event.ctaUrl}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {event.ctaLabel}
    </a>
  );
}

export function EventsBoard({
  events,
  kicker = "Upcoming",
  title = "Events & specials",
}: {
  events: AuburnEvent[];
  kicker?: string;
  title?: string;
}) {
  if (events.length === 0) return null;

  return (
    <section className="border-t border-hairline bg-charcoal">
      <div className="container-pad py-12 md:py-16">
        <p className="kicker">{kicker}</p>
        <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">{title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {events.map((event) => (
            <article key={event.id} className="border-t border-hairline pt-6">
              {event.image ? (
                <div className="relative mb-5 min-h-[360px] overflow-hidden md:min-h-[240px] md:aspect-[16/10]">
                  <Image
                    src={event.image.src}
                    alt={event.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    style={event.image.objectPosition ? { objectPosition: event.image.objectPosition } : undefined}
                  />
                </div>
              ) : null}
              {event.dateTimeText ? <p className="kicker">{event.dateTimeText}</p> : null}
              <h3 className="mt-3 font-display text-2xl leading-tight">{event.title}</h3>
              {event.summary ? <p className="mt-3 text-base leading-[26px] text-bone/70">{event.summary}</p> : null}
              <EventCta event={event} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
