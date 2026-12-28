import "server-only";

import { cacheLife } from "next/cache";
import { MAPS_URL, STORE_RATING } from "@/lib/site-config";

const DEFAULT_PLACE_ID = "ChIJq97t9eFYkFQR6cmVPo1gQmY";
const SEARCH_QUERY = "Rainier Arms 2504 Auburn Way N Auburn WA";
const PLACE_DETAILS_URL = "https://places.googleapis.com/v1/places";
const SEARCH_TEXT_URL = "https://places.googleapis.com/v1/places:searchText";
const PLACE_FIELD_MASK =
  "id,displayName,formattedAddress,rating,userRatingCount,reviews,googleMapsUri";
const SEARCH_FIELD_MASK =
  "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.reviews,places.googleMapsUri";
const MAX_REVIEWS = 10;
const MIN_FIVE_STAR_REVIEWS = 3;

export type GoogleReviewCard = {
  authorName: string;
  relativeTime: string;
  rating: number;
  text: string;
};

export type GoogleReviewsData = {
  rating: number;
  reviewCount: number;
  googleMapsUri: string;
  reviews: GoogleReviewCard[];
  live: boolean;
};

type LocalizedText = {
  text?: string;
  languageCode?: string;
};

type PlaceReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  text?: LocalizedText;
  originalText?: LocalizedText;
  authorAttribution?: {
    displayName?: string;
  };
};

type PlacePayload = {
  id?: string;
  displayName?: LocalizedText;
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  reviews?: PlaceReview[];
  googleMapsUri?: string;
};

type SearchTextResponse = {
  places?: PlacePayload[];
};

const FALLBACK_REVIEW_CARDS: GoogleReviewCard[] = [
  {
    authorName: "King Tsang",
    relativeTime: "Google review",
    rating: 5,
    text: "I've always had good experiences at Rainier Arms. The staff is friendly and easy to talk to, and they have one of the biggest selections in the area both in-store and online. They carry a solid selection of higher-end 2011 pistols. Whether you're looking for a Glock, Staccato, Nighthawk, or something different, they can probably get it for you. One of the better shops around.",
  },
  {
    authorName: "Copious Adventures",
    relativeTime: "Google review",
    rating: 5,
    text: "James went above and beyond, taking the time to walk me through every aspect of the purchasing process with remarkable care and clarity. He patiently answered my many questions, breaking down complex topics into easy-to-understand explanations. He didn't just focus on making a sale; he genuinely cared about ensuring I left with the right products for my needs.",
  },
  {
    authorName: "Usbaldo Lamas",
    relativeTime: "Google review",
    rating: 5,
    text: "Purchased suppressors, dual tube night vision goggles, and a fancy lil staccato pistol. Daniel especially is hugely knowledgeable on NVGs, pistols, suppressors. Daniel and James are the main reason I keep coming back to this store as they treat you like family and will answer any question you throw at them!",
  },
  {
    authorName: "Dawayne Thompson",
    relativeTime: "Google review",
    rating: 5,
    text: "One of the smoothest transactions I have ever had. I purchased my first suppressor from Jeff and he made it easy. He was very knowledgeable and guided me through the entire purchase. Trust me I had many dumb questions about the form 4 and he made it very simple for me.",
  },
  {
    authorName: "Seamus O'Brien",
    relativeTime: "Google review",
    rating: 5,
    text: "Built a fantastic rifle with Rainier Arms upper, lower, and Match barrel. Wonderful customer service and high quality rifle parts. The forged upper and lower match more tightly than any other rifle I've used, no need for the tensioning screw.",
  },
];

function fallbackReviews(): GoogleReviewsData {
  return {
    rating: STORE_RATING.value,
    reviewCount: STORE_RATING.count,
    googleMapsUri: MAPS_URL,
    reviews: FALLBACK_REVIEW_CARDS,
    live: false,
  };
}

function placeIdFromEnv(): string {
  const configured = process.env.GOOGLE_PLACE_ID?.trim();
  return configured || DEFAULT_PLACE_ID;
}

function matchesRainierAuburn(place: PlacePayload): boolean {
  const name = place.displayName?.text?.toLowerCase() ?? "";
  const address = place.formattedAddress?.toLowerCase() ?? "";
  const haystack = `${name} ${address}`;
  const isRainier = name.includes("rainier");
  const isAuburn =
    haystack.includes("auburn") ||
    address.includes("auburn way");
  return isRainier && isAuburn;
}

function reviewText(review: PlaceReview): string {
  return (review.text?.text ?? review.originalText?.text ?? "").trim();
}

function publishedAt(review: PlaceReview): number {
  if (!review.publishTime) return 0;
  const timestamp = Date.parse(review.publishTime);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function toReviewCard(review: PlaceReview): GoogleReviewCard | null {
  const text = reviewText(review);
  const rating = review.rating ?? 0;
  if (!text || rating < 4) return null;

  return {
    authorName: review.authorAttribution?.displayName?.trim() || "Google reviewer",
    relativeTime: review.relativePublishTimeDescription?.trim() || "",
    rating,
    text,
  };
}

function selectReviews(reviews: PlaceReview[]): GoogleReviewCard[] {
  const newestFirst = [...reviews].sort((left, right) => publishedAt(right) - publishedAt(left));
  const cards = newestFirst
    .map(toReviewCard)
    .filter((review): review is GoogleReviewCard => review !== null);

  const fiveStar = cards.filter((review) => review.rating >= 5);
  const selected = fiveStar.length >= MIN_FIVE_STAR_REVIEWS ? fiveStar : cards;
  return selected.slice(0, MAX_REVIEWS);
}

function toReviewsData(place: PlacePayload): GoogleReviewsData | null {
  if (typeof place.rating !== "number") return null;

  return {
    rating: place.rating,
    reviewCount:
      typeof place.userRatingCount === "number" ? place.userRatingCount : STORE_RATING.count,
    googleMapsUri: place.googleMapsUri?.trim() || MAPS_URL,
    reviews: selectReviews(place.reviews ?? []),
    live: true,
  };
}

async function fetchPlaceDetails(apiKey: string, placeId: string): Promise<PlacePayload | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 43200, expire: 86400 });

  try {
    const response = await fetch(`${PLACE_DETAILS_URL}/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": PLACE_FIELD_MASK,
      },
      next: { revalidate: 43200 },
    });

    if (!response.ok) return null;
    return (await response.json()) as PlacePayload;
  } catch {
    return null;
  }
}

async function searchRainierAuburn(apiKey: string): Promise<PlacePayload | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 86400, expire: 172800 });

  try {
    const response = await fetch(SEARCH_TEXT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": SEARCH_FIELD_MASK,
      },
      body: JSON.stringify({ textQuery: SEARCH_QUERY }),
      next: { revalidate: 86400 },
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as SearchTextResponse;
    const places = payload.places ?? [];
    return places.find(matchesRainierAuburn) ?? null;
  } catch {
    return null;
  }
}

export async function getGoogleReviews(): Promise<GoogleReviewsData> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 43200, expire: 86400 });

  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (!apiKey) return fallbackReviews();

  try {
    const placeId = placeIdFromEnv();
    const details = await fetchPlaceDetails(apiKey, placeId);
    const place =
      details && matchesRainierAuburn(details)
        ? details
        : await searchRainierAuburn(apiKey);

    if (!place || !matchesRainierAuburn(place)) return fallbackReviews();
    return toReviewsData(place) ?? fallbackReviews();
  } catch {
    return fallbackReviews();
  }
}
