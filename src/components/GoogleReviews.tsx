import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { StarRating } from "@/components/ReviewStars";
import { getGoogleReviews } from "@/lib/google-reviews";

export async function GoogleReviews() {
  const data = await getGoogleReviews();
  const ratingLabel = `${data.rating.toFixed(1)} out of 5 stars`;

  return (
    <section className="border-t border-hairline bg-peak">
      <div className="container-pad py-12 md:py-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="kicker">Google Reviews</p>
            <h2 className="display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] lg:text-[clamp(2.6rem,4.6vw,4.25rem)]">
              What Auburn Customers Say
            </h2>
            <div className="mt-6 flex flex-wrap items-end gap-5">
              <p className="font-display text-[clamp(3rem,6vw,4.6rem)] leading-none tracking-tight text-display">
                {data.rating.toFixed(1)}
              </p>
              <div>
                <StarRating rating={data.rating} label={ratingLabel} />
                <p className="mt-2 font-mono text-[13px] leading-[18px] text-steel">
                  {data.reviewCount.toLocaleString("en-US")}
                  {data.live ? "" : "+"} Google Reviews
                </p>
              </div>
            </div>
          </div>
          <a
            className="btn btn-primary w-fit"
            href={data.googleMapsUri}
            target="_blank"
            rel="noreferrer"
          >
            Read All Reviews on Google
          </a>
        </div>

        {data.reviews.length > 0 ? <ReviewsCarousel reviews={data.reviews} /> : null}
      </div>
    </section>
  );
}
