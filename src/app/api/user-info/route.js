import { NextResponse } from "next/server";
import { getSessionToken, errorResponse, unauthorizedResponse } from "@/lib/auth-server";
import { getUserInfo } from "@/lib/server-api";

// pour récupérer les informations de l’utilisateur connecté
export async function GET() {
  const token = await getSessionToken();
  if (!token) {
    return unauthorizedResponse();
  }

  try {
    return NextResponse.json(await getUserInfo(token));
  } catch (error) {
    return errorResponse(error);
  }
}
