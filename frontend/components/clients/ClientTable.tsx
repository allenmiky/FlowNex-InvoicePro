type Client = {
  id: string;
  name: string;
  email: string;
  company: string | null;
};

export function ClientTable({ clients }: { clients: Client[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-100 text-left text-slate-700">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Company</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id} className="border-t border-slate-200">
              <td className="px-4 py-3">{client.name}</td>
              <td className="px-4 py-3">{client.email}</td>
              <td className="px-4 py-3">{client.company ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
