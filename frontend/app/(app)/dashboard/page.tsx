import { Card } from "@/components/ui/Card";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/requireAuth";
import { getMonthBounds } from "@/lib/utils/dates";

export default async function DashboardPage() {
  const user = await requireAuth();
  const supabase = createSupabaseServerClient();
  const { start, end } = getMonthBounds();

  const [{ count: clientsCount }, { count: invoicesCount }, { data: profile }] = await Promise.all([
    supabase
      .from("clients")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
    supabase
      .from("invoices")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", start.toISOString())
      .lt("created_at", end.toISOString()),
    supabase.from("profiles").select("plan").eq("id", user.id).single()
  ]);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <p className="text-sm text-slate-500">Current plan</p>
        <p className="mt-2 text-2xl font-semibold uppercase">{profile?.plan ?? "free"}</p>
      </Card>
      <Card>
        <p className="text-sm text-slate-500">Clients</p>
        <p className="mt-2 text-2xl font-semibold">{clientsCount ?? 0}</p>
      </Card>
      <Card>
        <p className="text-sm text-slate-500">Invoices this month</p>
        <p className="mt-2 text-2xl font-semibold">{invoicesCount ?? 0}</p>
      </Card>
    </div>
  );
}
