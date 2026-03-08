import Link from "next/link";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export async function Header() {
  const session = await auth();

  return (
    <header className="border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          Prostore
        </Link>
        <nav className="flex items-center gap-4">
          {session ? (
            <>
              <Button asChild variant="ghost">
                <Link href="/user/profile">Profile</Link>
              </Button>
              {session.user.role === "admin" && (
                <Button asChild variant="ghost">
                  <Link href="/admin/dashboard">Admin</Link>
                </Button>
              )}
            </>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link href="/sign-in">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/sign-up">Get Started</Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
