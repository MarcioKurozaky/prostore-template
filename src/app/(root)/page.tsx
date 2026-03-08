import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container flex flex-col items-center justify-center py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        Welcome to Your App
      </h1>
      <p className="mt-6 max-w-2xl text-center text-lg text-muted-foreground">
        A full-stack Next.js template with authentication, database, and modern UI components.
        Start building your application today.
      </p>
      <div className="mt-10 flex gap-4">
        <Button asChild size="lg">
          <Link href="/sign-up">Get Started</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/sign-in">Sign In</Link>
        </Button>
      </div>
    </div>
  );
}
