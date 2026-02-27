import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { requireAuth } from "@/lib/auth/requireAuth";

export default async function ProtectedLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  await requireAuth();

  return (
    <div className="min-h-screen md:flex">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <div className="container-page py-6">{children}</div>
      </div>
    </div>
  );
}
