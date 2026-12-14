import { NextResponse } from "next/server";
import { clearSessionCookie, errorResponse, getSessionToken } from "@/lib/auth-server";
import { getUserInfo } from "@/lib/server-api";

// pour vérifier si l’utilisateur est bien authentifié via la session
export async function GET() {
  const token = await getSessionToken();
  if (!token) {
    return NextResponse.json({ authenticated: false });
  }

  try {
    await getUserInfo(token);
    return NextResponse.json({ authenticated: true });
  } catch (error) {
    if (error.status === 401) {
      const response = NextResponse.json({ authenticated: false });
      clearSessionCookie(response);
      return response;
    }
    return errorResponse(error);
  }
}
