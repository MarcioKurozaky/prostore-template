import { AdminNav } from "@/components/admin/admin-nav";
import { requireAdmin } from "@/lib/auth-guard";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 flex-col border-r bg-card md:flex">
        <AdminNav />
      </aside>
      <div className="flex-1">
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
