import "server-only";
import { redirect } from "next/navigation";
import { getSessionToken } from "@/lib/auth-server";
import { routes } from "@/lib/routes";
import { getUserInfo } from "@/lib/server-api";

// pour exiger l’authent avant d’accéder à certaines pages
export async function requireAuth() {
  const token = await getSessionToken();
  if (!token) {
    redirect(routes.forbidden);
  }

  try {
    await getUserInfo(token);
  } catch (error) {
    if (error.status !== 401) {
      throw error;
    }
    redirect(routes.forbidden);
  }
}
