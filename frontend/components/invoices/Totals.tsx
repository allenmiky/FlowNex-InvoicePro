import { toCurrency } from "@/lib/utils/money";

export function Totals({
  subtotal,
  taxPercent = 0
}: {
  subtotal: number;
  taxPercent?: number;
}) {
  const tax = subtotal * (taxPercent / 100);
  const total = subtotal + tax;

  return (
    <div className="ml-auto w-full max-w-xs rounded-xl bg-white p-5 shadow-sm">
      <div className="flex justify-between text-sm">
        <span>Subtotal</span>
        <span>{toCurrency(subtotal)}</span>
      </div>
      <div className="mt-2 flex justify-between text-sm">
        <span>Tax ({taxPercent}%)</span>
        <span>{toCurrency(tax)}</span>
      </div>
      <div className="mt-4 flex justify-between border-t border-slate-200 pt-3 text-base font-semibold">
        <span>Total</span>
        <span>{toCurrency(total)}</span>
      </div>
    </div>
  );
}
