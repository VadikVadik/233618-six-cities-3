const calcRatingPercent = (rating: number) =>
  ((Math.floor(rating) / 5) * 100).toString();

export { calcRatingPercent };
