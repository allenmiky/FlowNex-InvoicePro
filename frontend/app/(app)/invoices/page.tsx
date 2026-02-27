import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/requireAuth";
import { formatDate } from "@/lib/utils/dates";
import { toCurrency } from "@/lib/utils/money";

export default async function InvoicesPage() {
  const user = await requireAuth();
  const supabase = createSupabaseServerClient();
  const { data: invoices } = await supabase
    .from("invoices")
    .select("id, invoice_number, issue_date, total_amount, status")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Invoices</h1>
        <Link href="/invoices/new">
          <Button>New invoice</Button>
        </Link>
      </div>
      {!invoices?.length ? (
        <EmptyState title="No invoices yet" description="Create your first invoice." />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-left text-slate-700">
              <tr>
                <th className="px-4 py-3">Invoice #</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-t border-slate-200">
                  <td className="px-4 py-3">
                    <Link href={`/invoices/${invoice.id}`} className="text-brand-700">
                      {invoice.invoice_number}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{formatDate(invoice.issue_date)}</td>
                  <td className="px-4 py-3">{toCurrency(invoice.total_amount)}</td>
                  <td className="px-4 py-3">{invoice.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
