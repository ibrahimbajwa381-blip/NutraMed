import { AdminShell } from "@/components/admin/AdminShell";
import { AdminProvider } from "@/components/admin/store";

// AdminProvider loads its data from /api in the browser, so there is no server shell to validate.
export const instant = false;

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return <AdminProvider><AdminShell>{children}</AdminShell></AdminProvider>;
}
