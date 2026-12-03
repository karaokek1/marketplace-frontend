export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('uk-UA').format(price) + ' ₴';
};

export const calculateDiscountPercent = (price: number, oldPrice?: number): number | null => {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
};
