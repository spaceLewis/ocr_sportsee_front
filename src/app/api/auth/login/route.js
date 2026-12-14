import { NextResponse } from "next/server";
import { login } from "@/lib/server-api";
import { errorResponse, setSessionCookie } from "@/lib/auth-server";

// pour gérer la route de connexion avec nom d’utilisateur et mot de passe
export async function POST(request) {
  try {
    const { username, password } = await request.json();
    if (typeof username !== "string" || typeof password !== "string") {
      return NextResponse.json(
        { error: "Nom d’utilisateur et mot de passe requis." },
        { status: 400 },
      );
    }

    const token = await login(username, password);
    const response = NextResponse.json({ authenticated: true });
    setSessionCookie(response, token);
    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
