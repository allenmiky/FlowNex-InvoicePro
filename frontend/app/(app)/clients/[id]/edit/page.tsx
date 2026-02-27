import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/requireAuth";

export default async function EditClientPage({ params }: { params: { id: string } }) {
  const user = await requireAuth();
  const supabase = createSupabaseServerClient();

  const { data: client } = await supabase
    .from("clients")
    .select("id, name, email, company")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  return (
    <section>
      <h1 className="text-2xl font-semibold">Edit Client</h1>
      <p className="mt-3 text-sm text-slate-600">
        Wire this page to a reusable update form. Current client: {client?.name ?? "Not found"}.
      </p>
    </section>
  );
}
