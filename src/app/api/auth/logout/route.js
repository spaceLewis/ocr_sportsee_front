import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth-server";

// pour gérer la route de déco et effacer le cookie de session
export async function POST() {
  const response = NextResponse.json({ authenticated: false });
  clearSessionCookie(response);
  return response;
}
