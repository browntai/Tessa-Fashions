
import { AppLayout } from "@/components/AppLayout";

export default function TailorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout role="tailor">{children}</AppLayout>;
}
