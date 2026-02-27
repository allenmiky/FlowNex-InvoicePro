import { requireAdmin } from "@/lib/auth/requireAuth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";

export default async function AdminPage() {
  await requireAdmin();
  const supabase = createSupabaseServerClient();

  const [{ count: usersCount }, { count: invoicesCount }] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("invoices").select("id", { count: "exact", head: true })
  ]);

  return (
    <section className="container-page py-6">
      <h1 className="text-2xl font-semibold">Admin Panel</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm text-slate-500">Total users</p>
          <p className="mt-2 text-2xl font-semibold">{usersCount ?? 0}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Total invoices</p>
          <p className="mt-2 text-2xl font-semibold">{invoicesCount ?? 0}</p>
        </Card>
      </div>
    </section>
  );
}
