"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAuthSession } from "@/lib/api"; // pour récupérer la session d’authentification de l’utilisateur
import { useAuth } from "@/lib/auth"; // pour gérer l’authentification de l’utilisateur
import { routes } from "@/lib/routes";
import styles from "../page.module.css";

// message affiché lorsque l’accès à une section est interdit
export default function Forbidden() {
  const { clearAuthentication } = useAuth(); // pour réinitialiser l’état de l'authent si nécessaire
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getAuthSession() // pour vérifier si l’utilisateur est authentifié
      .then(({ authenticated }) => {
        if (!ignore && !authenticated) {
          clearAuthentication();
        }
      })
      .catch((sessionError) => {
        if (!ignore) {
          setError(sessionError.message);
        }
      });

    return () => {
      ignore = true;
    };
  }, [clearAuthentication]);

  return (
    <main className={styles.main}>
      <h1>Accès interdit</h1>
      <p>Connectez-vous pour accéder à cette page.</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <Link href={routes.home} className={styles.homeLink}>
        Se connecter
      </Link>
    </main>
  );
}
