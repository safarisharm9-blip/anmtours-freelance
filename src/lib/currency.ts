export function formatGBP(amount: number, locale = "en") {
  const formattedAmount = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
  }).format(amount);

  return `£${formattedAmount}`;
}
