export function toCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(value);
}

export function calculateLineTotal(quantity: number, unitPrice: number) {
  return Number((quantity * unitPrice).toFixed(2));
}

export function calculateInvoiceSubtotal(
  items: Array<{ quantity: number; unit_price: number }>
) {
  return Number(
    items.reduce((acc, item) => acc + item.quantity * item.unit_price, 0).toFixed(2)
  );
}
