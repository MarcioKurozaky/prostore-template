import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/category", label: "Categories" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col gap-2 p-4">
      <div className="mb-4">
        <Link href="/" className="text-xl font-bold">
          Admin
        </Link>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
              pathname === item.href ? "bg-accent" : "transparent"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
