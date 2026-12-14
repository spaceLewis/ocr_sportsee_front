"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getAuthSession, getUserInfo, login, logout } from "@/lib/api";

const AuthContext = createContext(null);

// contexte d’authent pour partager l’état de l'authent dans l’app
export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [userError, setUserError] = useState("");

  useEffect(() => {
    let ignore = false;

    getAuthSession()
      .then(({ authenticated }) => {
        if (!ignore) {
          setIsAuthenticated(authenticated);
        }
      })
      .catch((sessionError) => {
        if (!ignore) {
          setError(sessionError.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  // pour charger les infos utilisateur après authentification
  useEffect(() => {
    if (!isAuthenticated) return;

    let ignore = false;
    getUserInfo()
      .then((data) => {
        if (!ignore) setUser(data);
      })
      .catch((loadError) => {
        if (!ignore) {
          setUserError(loadError.message);
          if (loadError.status === 401) {
            setUser(null);
            setIsAuthenticated(false);
          }
        }
      });

    return () => {
      ignore = true;
    };
  }, [isAuthenticated]);

  // pour se connecter avec nom et mot de passe
  const signIn = useCallback(async (username, password) => {
    setError("");
    await login(username, password);
    setUser(null);
    setUserError("");
    setIsAuthenticated(true);
  }, []);

  // pour se déconnecter de l’appli
  const signOut = useCallback(async () => {
    setError("");
    await logout();
    setUser(null);
    setUserError("");
    setIsAuthenticated(false);
  }, []);

  // pour réinitialiser l’état de l'authent si l’utilisateur se déconnecte ou si la session a expiré
  const clearAuthentication = useCallback(() => {
    setUser(null);
    setUserError("");
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        error,
        user,
        userError,
        isUserLoading: isAuthenticated && !user && !userError,
        signIn,
        signOut,
        clearAuthentication,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// hook pour accéder au contexte d’authent
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider.");
  }
  return context;
}
