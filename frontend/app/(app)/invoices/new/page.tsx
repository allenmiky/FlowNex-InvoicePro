import { InvoiceBuilder } from "@/components/invoices/InvoiceBuilder";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/requireAuth";
import { canCreateInvoice, type Plan } from "@/lib/billing/planLimits";
import { getMonthBounds } from "@/lib/utils/dates";

export default async function NewInvoicePage() {
  const user = await requireAuth();
  const supabase = createSupabaseServerClient();
  const { start, end } = getMonthBounds();

  const [{ data: profile }, { count: monthCount }] = await Promise.all([
    supabase.from("profiles").select("plan").eq("id", user.id).single(),
    supabase
      .from("invoices")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", start.toISOString())
      .lt("created_at", end.toISOString())
  ]);

  const plan = (profile?.plan ?? "free") as Plan;
  const allowed = canCreateInvoice(plan, monthCount ?? 0);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">New Invoice</h1>
      {!allowed ? (
        <p className="rounded-lg bg-amber-100 p-4 text-sm text-amber-900">
          Free plan limit reached for this month. Upgrade to Pro for unlimited invoices.
        </p>
      ) : (
        <InvoiceBuilder plan={plan} />
      )}
    </section>
  );
}
