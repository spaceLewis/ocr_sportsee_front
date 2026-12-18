"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { routes } from "@/lib/routes";
import styles from "./Navbar.module.css";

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
        <header className={styles.header}>
          <Link href={routes.dashboard} className={styles.brand} aria-label="SportSee - Dashboard">
            <Image src="/icons/icon_logo.png" alt="" width={18} height={21} />
            <Image src="/icons/logo.png" alt="" width={133} height={24} />
          </Link>
          <nav className={styles.nav} aria-label="Navigation principale">
            <Link href={routes.dashboard}>Dashboard</Link>
            <Link href={routes.coach}>Coach AI</Link>
            <Link href={routes.profile}>Mon profil</Link>
            <button type="button" onClick={handleLogout}>Se déconnecter</button>
          </nav>
        </header>
      )}
      {(error || authError) && <p role="alert">{error || authError}</p>}
    </>
  );
}
