export type BlogCategory = {
  name: string;
  slug: string;
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  date: string;
  modified: string;
  excerpt: string;
  contentHtml: string;
  featuredImage: string;
  featuredImagePosition?: {
    mobile: string;
    desktop: string;
  };
  categories: BlogCategory[];
  tags: BlogCategory[];
};

const posts: BlogPost[] = [
  {
    id: 1,
    slug: "buying-a-firearm-in-washington-auburn",
    title: "Buying a Firearm in Washington at Rainier Arms Auburn",
    date: "2026-12-27T12:00:00",
    modified: "2026-12-27T12:00:00",
    excerpt:
      "A practical Auburn guide to buying a firearm in Washington: ID, current safety-training proof, the background check, and the ten-business-day wait.",
    featuredImage: "/images/dmg-2026/dmg-2026-precision-rifle-bipod-snow-grass.jpg",
    featuredImagePosition: { mobile: "center center", desktop: "center center" },
    categories: [{ name: "WA Compliance", slug: "buying-guides" }],
    tags: [{ name: "Washington", slug: "washington" }],
    contentHtml: `
<p>Buying a firearm at Rainier Arms Auburn HQ follows Washington dealer rules. Requirements can change, so call <a href="tel:+12532637287">(253) 263-7287</a> before you visit if you want the current counter checklist.</p>
<h2>What to bring</h2>
<p>Bring a government-issued photo ID. Washington currently requires proof of a recognized firearm safety training program within the last five years, or proof of an exemption, before a dealer may deliver a firearm. Ask the Auburn counter which documents they accept for your purchase.</p>
<h2>Background check and waiting period</h2>
<p>A Washington dealer may not deliver a firearm until required background checks are known and ten business days have elapsed from the date the dealer requested the background check, unless an exemption applies. Do not plan on same-day pickup for a new firearm purchase.</p>
<h2>Age</h2>
<p>A person under 21 may not purchase a pistol in Washington. Ask staff if you have a question about a specific firearm type.</p>
<h2>A later permit change</h2>
<p>Washington law is scheduled to require a permit to purchase beginning May 1, 2027. Until that date, the current dealer requirement is safety-training proof plus the background-check and waiting-period rules. We will update this guide and the <a href="/faq/">Auburn FAQ</a> before that change takes effect.</p>
<h2>Shop in person</h2>
<p>See what is on the floor at the <a href="/showroom/">Auburn headquarters showroom</a>, then talk with staff about what is lawful to sell in Washington. National catalog shopping stays on <a href="https://www.rainierarms.com/">RainierArms.com</a>.</p>
`.trim(),
  },
  {
    id: 2,
    slug: "ffl-transfer-auburn-south-king-county",
    title: "FFL Transfers in Auburn and South King County",
    date: "2026-12-18T12:00:00",
    modified: "2026-12-18T12:00:00",
    excerpt:
      "How to start an FFL transfer at Rainier Arms Auburn, what to confirm before a firearm ships, and the current long gun, pistol, and NFA transfer fees.",
    featuredImage: "/images/dmg-2026/dmg-2026-shooter-profile-aiming-rifle.jpg",
    featuredImagePosition: { mobile: "4% 36%", desktop: "6% 40%" },
    categories: [{ name: "FFL Transfers", slug: "buying-guides" }],
    tags: [{ name: "FFL", slug: "ffl" }],
    contentHtml: `
<p>Rainier Arms accepts transfers from other dealers. If you bought a firearm online or from another shop, call Auburn HQ before it ships.</p>
<h2>Start with a phone call</h2>
<p>Call <a href="tel:+12532637287">(253) 263-7287</a> with the make, model, and sending dealer. Staff can confirm the Auburn store can accept the transfer and tell you what to bring.</p>
<h2>Ship to Auburn HQ</h2>
<p>Have the seller ship to Rainier Arms, 2504 Auburn Way N, Auburn, WA 98002. If the seller does not already have the license on file, the store can send a copy.</p>
<h2>Washington pickup rules still apply</h2>
<p>A transfer is not a same-day pickup. Washington generally requires background-check clearance and ten business days from the date the dealer requested the background check before a dealer may deliver a firearm. Current safety-training proof may also apply.</p>
<h2>Fees</h2>
<p>Long gun transfers are $35. Pistol / handgun transfers are $75. NFA item transfers, including suppressors, are $105 total: $80 NFA transfer fee + $25 SilencerShop Kiosk fee. SilencerShop charges dealers $25 per suppressor application, and the customer pays that kiosk fee. Call (253) 263-7287 before the firearm ships.</p>
<p>Full process details live on the <a href="/ffl-transfers/">Auburn FFL transfers</a> page. For suppressor and NFA transfers in Auburn, see the <a href="/nfa/">Auburn NFA transfers page</a>.</p>
`.trim(),
  },
  {
    id: 3,
    slug: "suppressors-washington-auburn-what-to-know",
    title: "Suppressors in Washington: What to Ask in Auburn",
    date: "2026-12-09T12:00:00",
    modified: "2027-01-01T12:00:00",
    excerpt:
      "What to ask the Rainier Arms Auburn counter about suppressors: Washington use rules, federal registration, and why you should call before you visit.",
    featuredImage: "/images/dmg-2026/dmg-2026-suppressed-precision-rifle-bipod-field.jpg",
    featuredImagePosition: { mobile: "center 46%", desktop: "center center" },
    categories: [{ name: "Suppressors", slug: "buying-guides" }],
    tags: [{ name: "Suppressors", slug: "suppressors" }],
    contentHtml: `
<p>Suppressor questions at Auburn HQ start with current federal and Washington rules. Call <a href="tel:+12532637287">(253) 263-7287</a> before you visit so staff can explain the process that applies to your transfer. Auburn NFA transfers are $105 total: $80 NFA transfer fee + $25 SilencerShop Kiosk fee. SilencerShop charges dealers $25 per suppressor application, and the customer pays that kiosk fee.</p>
<h2>Lawful use in Washington</h2>
<p>Washington restricts use of a suppressor unless it is legally registered and possessed in accordance with federal law. Ask the store how current federal registration works for your situation. Do not assume a suppressor may be used in Washington without that registration.</p>
<h2>Pickup timing</h2>
<p>Please wait for us to confirm approval before coming in for pickup. Processing times vary. See the <a href="/nfa/">Auburn NFA transfers page</a> for the transfer steps and recent Form 4 approval times.</p>
<h2>Browse, then call</h2>
<p>You can <a href="https://www.rainierarms.com/complete-firearms-class-iii/nfa/">browse NFA products online</a> on RainierArms.com. Not every listed NFA item can be transferred to a Washington resident. Confirm with the Auburn counter first.</p>
<p>See the <a href="/suppressors/">Auburn suppressors</a> page for the local overview.</p>
`.trim(),
  },
  {
    id: 4,
    slug: "ammunition-auburn-wa-in-store",
    title: "Buying Ammunition in Auburn, WA",
    date: "2026-11-22T12:00:00",
    modified: "2026-11-22T12:00:00",
    excerpt:
      "Buy ammunition in person at Rainier Arms Auburn HQ. Call ahead for current shelf stock, or browse the national catalog online.",
    featuredImage: "/images/dmg-2026/dmg-2026-black-pistol-red-dot-studio.jpg",
    featuredImagePosition: { mobile: "center 42%", desktop: "center center" },
    categories: [{ name: "Ammunition", slug: "buying-guides" }],
    tags: [{ name: "Ammunition", slug: "ammunition" }],
    contentHtml: `
<p>Ammunition at Rainier Arms Auburn is an in-store visit. Stock changes, so call <a href="tel:+12532637287">(253) 263-7287</a> if you need a specific caliber before you drive over.</p>
<h2>Ask what is on the shelf</h2>
<p>Staff can tell you what is available at 2504 Auburn Way N.</p>
<h2>Shop online if you prefer</h2>
<p>Browse <a href="https://www.rainierarms.com/ammunition/">ammunition on RainierArms.com</a>. Local pickup, when offered, is explained on the <a href="/in-store-pickup/">in-store pickup</a> page.</p>
<p>See <a href="/ammunition/">Ammunition at Auburn HQ</a> for the store page.</p>
`.trim(),
  },
  {
    id: 5,
    slug: "visiting-rainier-arms-auburn-from-kent-federal-way-tacoma-puyallup",
    title: "Visiting Rainier Arms Auburn from Nearby Cities",
    date: "2026-11-08T12:00:00",
    modified: "2026-11-08T12:00:00",
    excerpt:
      "Directions, hours, and what to expect when you visit Rainier Arms Auburn HQ from Kent, Federal Way, Tacoma, Puyallup, and nearby South King cities.",
    featuredImage: "/images/showroom/auburn-showroom-wide.jpg",
    featuredImagePosition: { mobile: "center center", desktop: "38% center" },
    categories: [{ name: "Visit Auburn", slug: "store-updates" }],
    tags: [{ name: "Visit", slug: "visit" }],
    contentHtml: `
<p>Rainier Arms HQ is at 2504 Auburn Way N, Auburn, WA 98002. Customers drive in from Kent, Federal Way, Tacoma, Puyallup, Renton, and nearby South King County cities for the showroom, FFL transfers, and onsite gunsmithing.</p>
<h2>Hours and phone</h2>
<p>Call <a href="tel:+12532637287">(253) 263-7287</a>. Posted hours are Mon–Sat 10:00 AM – 6:00 PM. Sunday closed. Check the <a href="/contact/">contact page</a> before you leave.</p>
<h2>What the store is</h2>
<p>Rainier Arms HQ in Auburn is a retail showroom, not a shooting range. Come in to see firearms, optics, and gear that are lawful to sell in Washington, and ask staff about transfers or gunsmithing.</p>
<h2>Plan the visit</h2>
<p>Use <a href="https://www.google.com/maps/dir/?api=1&destination=2504+Auburn+Way+N,+Auburn,+WA+98002">Google Maps directions</a> to 2504 Auburn Way N. Parking details should be confirmed with the store if you need a specific accommodation.</p>
`.trim(),
  },
];

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(slug);
  if (!current) return posts.slice(0, limit);
  const currentCats = new Set(current.categories.map((c) => c.slug));
  const scored = posts
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      score: post.categories.filter((c) => currentCats.has(c.slug)).length,
    }))
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));
  return scored.slice(0, limit).map((item) => item.post);
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(new Date(iso));
}

export function postCategoryEyebrow(post: Pick<BlogPost, "categories" | "tags" | "slug">): string {
  const tag = post.tags[0]?.slug;
  if (tag === "washington") return "WA COMPLIANCE";
  if (tag === "ffl") return "FFL TRANSFERS";
  if (tag === "suppressors") return "SUPPRESSORS";
  if (tag === "ammunition") return "AMMUNITION";
  if (tag === "visit") return "VISIT AUBURN";
  const category = post.categories[0]?.name?.trim();
  return category ? category.toUpperCase() : "AUBURN NOTES";
}

export function estimateReadMinutes(htmlOrText: string): number {
  const text = htmlOrText.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  return Math.max(1, Math.round(words / 200) || 1);
}
