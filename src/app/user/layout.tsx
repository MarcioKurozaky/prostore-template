import { UserNav } from "@/components/user/main-nav";

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container py-8">
      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="w-full md:w-64">
          <UserNav />
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
