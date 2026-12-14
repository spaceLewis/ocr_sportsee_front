import { requireAuth } from "@/lib/require-auth";

// pour la section Dashboard avec authentification préalable
export default async function DashboardLayout({ children }) {
  await requireAuth();
  return children;
}
