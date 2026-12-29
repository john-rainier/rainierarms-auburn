import Image from "next/image";
import Link from "next/link";
import { getStoreContact } from "@/lib/cms";
import { getGoogleReviews } from "@/lib/google-reviews";
import {
  DIRECTIONS_URL,
  FOOTER_INFO_LINKS,
  FOOTER_STORE_LINKS,
  formatStoreRatingLabel,
  ONLINE_STORE_URL,
  SIBLING_STORES,
  SOCIAL_LINKS,
  STORE_ADDRESS,
  STORE_HOURS,
  type SocialNetwork,
} from "@/lib/site-config";

function SocialIcon({ network }: { network: SocialNetwork }) {
  const common = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "h-5 w-5",
    fill: "currentColor",
  };

  switch (network) {
    case "instagram":
      return (
        <svg {...common}>
          <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 1.7A3.3 3.3 0 0 0 4.7 8v8A3.3 3.3 0 0 0 8 19.3h8A3.3 3.3 0 0 0 19.3 16V8A3.3 3.3 0 0 0 16 4.7H8Zm8.15 1.55a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1ZM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 1.7A2.1 2.1 0 1 0 14.1 12 2.1 2.1 0 0 0 12 9.9Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <path d="M22.4 7.2a2.7 2.7 0 0 0-1.9-1.92C18.7 4.8 12 4.8 12 4.8s-6.7 0-8.5.48A2.7 2.7 0 0 0 1.6 7.2 28.4 28.4 0 0 0 1.12 12a28.4 28.4 0 0 0 .48 4.8 2.7 2.7 0 0 0 1.9 1.92c1.8.48 8.5.48 8.5.48s6.7 0 8.5-.48a2.7 2.7 0 0 0 1.9-1.92A28.4 28.4 0 0 0 22.88 12a28.4 28.4 0 0 0-.48-4.8ZM9.9 15.1V8.9L15.4 12 9.9 15.1Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M17.7 3.5h2.86l-6.25 7.14L21.7 20.5h-5.76l-4.51-5.9-5.16 5.9H3.4l6.69-7.64L2.5 3.5h5.9l4.08 5.4 5.22-5.4Zm-1 15.3h1.58L7.38 5.12H5.68l11.02 13.68Z" />
        </svg>
      );
  }
}

function FooterLinkColumn({
  kicker,
  links,
}: {
  kicker: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div className="min-w-0">
      <p className="kicker">{kicker}</p>
      <nav className="footer-nav mt-2 flex flex-col" aria-label={kicker}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="w-fit hover:text-white">
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export async function Footer() {
  const [reviews, contact] = await Promise.all([getGoogleReviews(), getStoreContact()]);
  const ratingLabel = reviews.live
    ? formatStoreRatingLabel(reviews.rating, reviews.reviewCount, true)
    : null;

  return (
    <footer className="footer-site">
      <div className="footer-camo">
        <div className="container-pad grid grid-cols-2 items-start gap-x-6 gap-y-5 pt-8 pb-7 lg:grid-cols-[1.4fr_1.1fr_0.75fr_0.75fr] lg:gap-x-12 lg:gap-y-0 lg:pt-9 lg:pb-8">
          <div className="col-span-2 min-w-0 lg:col-span-1">
            <Image
              src="/brand/rainier-arms-seattle-logo-white.png"
              alt="Rainier Arms Seattle"
              width={862}
              height={648}
              className="h-[72px] w-auto self-start object-contain"
            />
            <p className="kicker mt-3">Washington Headquarters · Est. 2005</p>
            <p className="mt-2 font-mono text-[13px] leading-[18px] tracking-[0.16em] text-[#C5C9CE] uppercase">
              Rainier Arms HQ · Auburn, WA
            </p>
            <p className="mt-3 max-w-sm text-base leading-[26px] text-bone/90">
              The Premier Enthusiast Store. High-end firearms, optics, onsite
              gunsmithing, and FFL transfers.
            </p>
            {ratingLabel ? <p className="mt-4 font-mono text-[15px] leading-[22px]">{ratingLabel}</p> : null}
          </div>

          <div className="contents lg:col-span-1 lg:block">
            <div className="min-w-0">
              <p className="kicker">Visit</p>
              <div className="footer-visit mt-2 flex flex-col">
                <p className="py-1 text-[15px] leading-[22px]">{STORE_ADDRESS.full}</p>
                <a className="w-fit hover:text-white" href={`tel:${contact.phoneTel}`}>
                  {contact.phoneDisplay}
                </a>
                <a className="w-fit break-words hover:text-white" href={`mailto:${contact.emailDisplay}`}>
                  {contact.emailDisplay.includes("@") ? (
                    <>
                      {contact.emailDisplay.split("@")[0]}@
                      <wbr />
                      {contact.emailDisplay.split("@")[1]}
                    </>
                  ) : (
                    contact.emailDisplay
                  )}
                </a>
                {contact.hoursOverridden ? (
                  <p className="py-1 text-[15px] leading-[22px]">{contact.hoursDisplay}</p>
                ) : (
                  <>
                    <p className="footer-hours py-1 text-[15px] leading-[22px] md:hidden">
                      <span className="block">Mon–Sat 10 AM–6 PM</span>
                      <span className="block">{STORE_HOURS.sunday}</span>
                    </p>
                    <p className="hidden py-1 text-[15px] leading-[22px] md:block">{contact.hoursDisplay}</p>
                  </>
                )}
                <a
                  className="w-fit underline underline-offset-4 hover:text-white"
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Directions
                </a>
              </div>
            </div>
            <div className="min-w-0 lg:mt-5">
              <p className="kicker">Rainier Arms Stores</p>
              <nav className="footer-nav mt-2 flex flex-col" aria-label="Sibling stores">
                {SIBLING_STORES.map((store) => (
                  <a key={store.href} href={store.href} className="w-fit hover:text-white">
                    {store.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <FooterLinkColumn kicker="Store" links={FOOTER_STORE_LINKS} />
          <FooterLinkColumn kicker="Info" links={FOOTER_INFO_LINKS} />
        </div>
      </div>

      <div className="footer-legal container-pad flex flex-col gap-2 border-t border-hairline py-3 text-[13px] leading-[18px] text-[#C5C9CE] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p>© 2027 Rainier Arms, LLC</p>
        <div className="footer-legal-actions flex flex-wrap items-center gap-2 sm:gap-4">
          <a className="tap-link hover:text-white" href={ONLINE_STORE_URL}>
            Shop Online at RainierArms.com
          </a>
          <div className="footer-social flex items-center gap-2 self-start sm:self-auto">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
                className="inline-flex h-11 w-11 items-center justify-center transition-colors"
              >
                <SocialIcon network={link.id} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
