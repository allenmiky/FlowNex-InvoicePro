import { ClientForm } from "@/components/clients/ClientForm";

export default function NewClientPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">New Client</h1>
      <ClientForm />
    </section>
  );
}
