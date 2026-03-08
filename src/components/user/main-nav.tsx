import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/user/profile", label: "Profile" },
  { href: "/user/orders", label: "Orders" },
];

export function UserNav() {
  const pathname = usePathname();

  return (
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
  );
}
