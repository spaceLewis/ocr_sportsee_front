const API_URL = "http://localhost:8000/api";

// pour effectuer les requêtes API
async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);

  // vérification de la réponse de l'API
  if (!response.ok) {
    const error = new Error(
      response.status === 401
        ? "401 non autorisé."
        : `Erreur API (${response.status}).`, // autres erreurs de l'API
    );
    error.status = response.status;
    throw error;
  }

  return response.json();
}

// authent et récupération des infos utilisateur
export async function login(username, password) {
  const data = await request("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  // vérification de la présence du jeton dans la réponse
  if (typeof data.token !== "string" || !data.token) { 
    throw new Error("La réponse de connexion ne contient pas de jeton.");
  }

  return data.token;
}

// récupération des informations utilisateur
export function getUserInfo(token) {
  return request("/user-info", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

// récupération des séances d'activité entre deux dates
export function getActivitySessions(startWeek, endWeek, token) {
  const params = new URLSearchParams({ startWeek, endWeek });
  return request(`/user-activity?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
