"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { routes } from "@/lib/routes";
import styles from "./page.module.css";

const USE_API = process.env.NEXT_PUBLIC_USE_API === "true";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, error: authError, signIn } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // redirige vers la page de profil si l'utilisateur est bien authentifié
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace(routes.profile);
    }
  }, [authLoading, isAuthenticated, router]);

  // fonction pour gérer la connexion de l’utilisateur avec le formulaire
  async function handleLogin(event) {
    event.preventDefault(); // empêche le rechargement automatique de la page lors de la soumission du formulaire
    setLoading(true); // affichage du chargement lors de la tentative de connexion
    setError(""); // vide le message d’erreur avant la tentative de connexion

    try {
      await signIn(username, password);
      setPassword("");
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setLoading(false);
    }
  }

  const isPageLoading = loading || authLoading || isAuthenticated;

  return (
    <main className={styles.main}>
      <h1>SportSee</h1>
      {isPageLoading && <p>Chargement...</p>}
      {(error || authError) && (
        <p role="alert" className={styles.error}>{error || authError}</p>
      )}
      {!isPageLoading && (
        <form onSubmit={handleLogin} className={styles.form}>
          <h2>Connexion</h2>
          <label htmlFor="username">Nom d’utilisateur</label>
          <input id="username" autoComplete="username" value={username}
            onChange={(event) => setUsername(event.target.value)} required />
          <label htmlFor="password">Mot de passe</label>
          <input id="password" type="password" autoComplete="current-password"
            value={password} onChange={(event) => setPassword(event.target.value)} required />
          <button type="submit">Se connecter</button>
        </form>
      )}
      {!USE_API && <p>Mode données simulées</p>}
    </main>
  );
}
