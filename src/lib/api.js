
// pour effectuer les requêtes API
async function request(path, options) {
  const response = await fetch(path, options);
  const data = await response.json();

  // vérification de la réponse de l'API
  if (!response.ok) {
    const error = new Error(data.error || `Erreur API (${response.status}).`);
    error.status = response.status;
    throw error;
  }

  return data;
}

// authent et récupération des infos utilisateur
export async function login(username, password) {
  return request("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
}

// déco de l’utilisateur
export async function logout() {
  return request("/api/auth/logout", { method: "POST" });
}

// récupération de la session d’authentification de l’utilisateur pour vérifier s’il est connecté
export async function getAuthSession() {
  return request("/api/auth/session");
}

// récupération des informations utilisateur
export async function getUserInfo() {
  return request("/api/user-info");
}

// récupération des séances d'activité entre deux dates
export async function getActivitySessions(startWeek, endWeek) {
  const params = new URLSearchParams({ startWeek, endWeek });
  return request(`/api/user-activity?${params}`);
}
