import { cn } from "@/lib/utils";

export function CenteredContainer({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("flex min-h-screen items-center justify-center p-4", className)}>{children}</div>;
}
