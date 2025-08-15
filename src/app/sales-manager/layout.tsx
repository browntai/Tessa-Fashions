
import { AppLayout } from "@/components/AppLayout";

export default function SalesManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout role="sales-manager">{children}</AppLayout>;
}
