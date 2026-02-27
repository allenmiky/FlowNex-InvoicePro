import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ClientTable } from "@/components/clients/ClientTable";
import { EmptyState } from "@/components/common/EmptyState";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/requireAuth";

export default async function ClientsPage() {
  const user = await requireAuth();
  const supabase = createSupabaseServerClient();

  const { data: clients } = await supabase
    .from("clients")
    .select("id, name, email, company")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Clients</h1>
        <Link href="/clients/new">
          <Button>Add client</Button>
        </Link>
      </div>
      {!clients?.length ? (
        <EmptyState title="No clients yet" description="Create your first client to start invoicing." />
      ) : (
        <ClientTable clients={clients} />
      )}
    </section>
  );
}
