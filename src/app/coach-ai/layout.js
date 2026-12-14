import { requireAuth } from "@/lib/require-auth";

// pour la section Coach AI avec authentification préalable
export default async function CoachLayout({ children }) {
  await requireAuth();
  return children;
}
