interface StarRatingProps {
  rating: number;
  reviews?: number;
  size?: "sm" | "md";
}

export function StarRating({ rating, reviews, size = "md" }: StarRatingProps) {
  const starSize = size === "sm" ? "text-sm" : "text-base";
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`${starSize} ${star <= Math.round(rating) ? "text-gold" : "text-muted-foreground/30"}`}
          >
            ★
          </span>
        ))}
      </div>
      <span
        className={`font-semibold text-foreground ${size === "sm" ? "text-sm" : "text-sm"}`}
      >
        {rating.toFixed(1)}
      </span>
      {reviews !== undefined && (
        <span className="text-muted-foreground text-xs">
          ({reviews} reviews)
        </span>
      )}
    </div>
  );
}
