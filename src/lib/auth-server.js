import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const SESSION_COOKIE = "sportsee_session";

// options pour le cookie de session de l’utilisateur
function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  };
}

// récupération du token de session de l’utilisateur
export async function getSessionToken() {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value;
}

// définition du cookie de session de l’utilisateur
export function setSessionCookie(response, token) {
  response.cookies.set(SESSION_COOKIE, token, cookieOptions());
}

// suppression du cookie de session de l’utilisateur
export function clearSessionCookie(response) {
  response.cookies.set(SESSION_COOKIE, "", {
    ...cookieOptions(),
    maxAge: 0,
  });
}

// gestion des réponses d’erreur pour l’authentification
export function errorResponse(error) {
  const status = Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) {
    console.error("[Auth/API]", error);
  }

  const message = status === 500 ? "Erreur interne du serveur." : error.message;
  const response = NextResponse.json({ error: message }, { status });
  if (status === 401) {
    clearSessionCookie(response);
  }
  return response;
}

// réponse d’erreur spécifique pour les accès non autorisés (401)
export function unauthorizedResponse() {
  return errorResponse(Object.assign(new Error("401 non autorisé."), { status: 401 }));
}
