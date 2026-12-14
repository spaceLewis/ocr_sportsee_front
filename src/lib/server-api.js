import "server-only";
import mockUser from "@/lib/mock/mockUser.json";
import mockActivity from "@/lib/mock/mockActivity.json";
import mockLogin from "@/lib/mock/mockLogin.json";
import mockAuthent from "@/lib/mock/mockAuthent.json";

const API_URL = process.env.API_URL || "http://localhost:8000/api";
const USE_API = process.env.NEXT_PUBLIC_USE_API === "true";
const debug = process.env.NEXT_PUBLIC_DEBUG === "true";

// pour créer une erreur avec message avec statut HTTP
function createError(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// pour vérifier la validité du jeton mock
function checkMockToken(token) {
  if (token !== mockLogin.token) {
    throw createError("401 non autorisé.", 401);
  }
}

// pour effectuer une requête API avec gestion des erreurs et débogage si besoin
async function request(path, options, authenticated = false) {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    if (debug) {
      console.debug("[API]", path, response.status);
    }
    // 403 : si la requête est authentifiée mais que le serveur renvoie 403, on le transforme en 401.
    // 403 : définition : accès interdit, mais on le transforme en 401 si la requête était authentifiée.
    const status = authenticated && response.status === 403 ? 401 : response.status;
    throw createError(
      status === 401
        ? "401 non autorisé."
        : `Erreur API (${status}).`,
      status,
    );
  }
  const data = await response.json();
  if (debug && path !== "/login") {
    console.debug("[API]", path, response.status, data);
  }
  return data;
}

// pour récupérer les infos utilisateur
export async function login(username, password) {
  // si on n’utilise pas l’API, on vérifie les identifiants mock
  if (!USE_API) {
    if (username !== mockAuthent.username || password !== mockAuthent.password) {
      throw createError("Nom d’utilisateur ou mot de passe incorrect.", 401);
    }
    return mockLogin.token;
  }

  const data = await request("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (typeof data.token !== "string" || !data.token) {
    throw new Error("La réponse de connexion ne contient pas de jeton.");
  }

  return data.token;
}

// pour récupérer les sessions d’activité utilisateur
export async function getUserInfo(token) {
  if (!USE_API) {
    checkMockToken(token);
    return mockUser;
  }

  return request("/user-info", {
    headers: { Authorization: `Bearer ${token}` },
  }, true);
}

// pour récupérer les sessions d’activité utilisateur par semaine
export async function getActivitySessions(startWeek, endWeek, token) {
  if (!USE_API) {
    checkMockToken(token);
    return mockActivity.filter(({ date }) => date >= startWeek && date <= endWeek);
  }

  const params = new URLSearchParams({ startWeek, endWeek });
  return request(`/user-activity?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  }, true);
}
