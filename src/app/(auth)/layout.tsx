import { CenteredContainer } from "@/components/shared/centered-container";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <CenteredContainer>
      {children}
    </CenteredContainer>
  );
}
