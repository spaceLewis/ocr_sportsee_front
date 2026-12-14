"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { routes } from "@/lib/routes";

// barre de navigation affichée lorsque l’utilisateur est authentifié
export default function Navbar() {
  const { isAuthenticated, isLoading, error: authError, signOut } = useAuth();
  const [error, setError] = useState("");

  // pour gérer la déco utilisateur et la redirection vers l'accueil
  async function handleLogout() {
    try {
      await signOut();
      window.location.replace(routes.home);
    } catch (logoutError) {
      setError(logoutError.message);
    }
  }

  // si utilisateur non authentifié et pas d’erreur d’authent, on ne rend rien (I know nothing like Jon Snow)
  if (isLoading || (!isAuthenticated && !authError)) return null;

  return (
    <>
      {isAuthenticated && (
        <nav aria-label="Navigation principale">
          <Link href={routes.dashboard}>Dashboard</Link>{" "}
          <Link href={routes.coach}>Coach AI</Link>{" "}
          <Link href={routes.profile}>Mon profil</Link>
          {" | "}
          <button type="button" onClick={handleLogout}>Se déconnecter</button>
        </nav>
      )}
      {(error || authError) && <p role="alert">{error || authError}</p>}
    </>
  );
}
