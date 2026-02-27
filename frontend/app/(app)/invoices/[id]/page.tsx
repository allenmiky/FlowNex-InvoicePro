import Link from "next/link";
import { ItemsTable } from "@/components/invoices/ItemsTable";
import { Totals } from "@/components/invoices/Totals";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/requireAuth";

export default async function InvoiceDetailPage({ params }: { params: { id: string } }) {
  const user = await requireAuth();
  const supabase = createSupabaseServerClient();

  const [{ data: invoice }, { data: items }] = await Promise.all([
    supabase
      .from("invoices")
      .select("id, invoice_number, subtotal, tax_percent")
      .eq("id", params.id)
      .eq("user_id", user.id)
      .single(),
    supabase
      .from("invoice_items")
      .select("description, quantity, unit_price")
      .eq("invoice_id", params.id)
      .order("created_at", { ascending: true })
  ]);

  const mappedItems =
    items?.map((item) => ({
      description: item.description,
      quantity: item.quantity,
      unitPrice: item.unit_price
    })) ?? [];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Invoice {invoice?.invoice_number ?? ""}</h1>
        <Link href={`/invoices/${params.id}/edit`} className="text-sm text-brand-700">
          Edit invoice
        </Link>
      </div>
      <ItemsTable items={mappedItems} />
      <Totals subtotal={invoice?.subtotal ?? 0} taxPercent={invoice?.tax_percent ?? 0} />
    </section>
  );
}
