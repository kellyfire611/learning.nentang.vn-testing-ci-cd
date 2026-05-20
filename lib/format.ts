const vndFormatter = new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: 0,
});

export function formatCurrency(value: number): string {
  return `${vndFormatter.format(value)} ₫`;
}