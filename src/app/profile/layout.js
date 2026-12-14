import { requireAuth } from "@/lib/require-auth";

// page de profil nécessitant authentification
export default async function ProfileLayout({ children }) {
  await requireAuth();
  return children;
}
