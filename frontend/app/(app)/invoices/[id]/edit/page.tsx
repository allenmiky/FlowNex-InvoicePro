import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/requireAuth";

export default async function EditInvoicePage({ params }: { params: { id: string } }) {
  const user = await requireAuth();
  const supabase = createSupabaseServerClient();

  const { data: invoice } = await supabase
    .from("invoices")
    .select("id, invoice_number")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  return (
    <section>
      <h1 className="text-2xl font-semibold">Edit Invoice</h1>
      <p className="mt-3 text-sm text-slate-600">
        Reuse `InvoiceBuilder` with prefilled data for invoice: {invoice?.invoice_number ?? "N/A"}.
      </p>
    </section>
  );
}
