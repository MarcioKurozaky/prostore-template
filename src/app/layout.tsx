import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProviderComponent } from "@/components/layout/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prostore Template",
  description: "Next.js 15 Full-Stack Template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
        <ThemeProviderComponent>
          <TooltipProvider>
            {children}
            <Toaster />
          </TooltipProvider>
        </ThemeProviderComponent>
      </body>
    </html>
  );
}
