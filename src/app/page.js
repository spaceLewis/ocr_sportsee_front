"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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
    <main className={styles.loginPage}>
      <section className={styles.loginPanel}>
        <div className={styles.brand} aria-label="SportSee">
          <Image src="/icons/icon_logo.png" alt="" width={14} height={16} />
          <Image src="/icons/logo.png" alt="SportSee" width={104} height={19} />
        </div>

        <div className={styles.card}>
          <h1>Transformez<br />vos stats en résultats</h1>
          <h2>Se connecter</h2>
          {isPageLoading && <p className={styles.status}>Chargement...</p>}
          {(error || authError) && (
            <p role="alert" className={styles.error}>{error || authError}</p>
          )}
          {!isPageLoading && (
            <form onSubmit={handleLogin} className={styles.form}>
              <label htmlFor="username">Nom d’utilisateurl</label>
              <input id="username" autoComplete="username" value={username}
                onChange={(event) => setUsername(event.target.value)} required />
              <label htmlFor="password">Mot de passe</label>
              <input id="password" type="password" autoComplete="current-password"
                value={password} onChange={(event) => setPassword(event.target.value)} required />
              <button type="submit">Se connecter</button>
            </form>
          )}
          <p className={styles.forgotPassword}>Mot de passe oublié ?</p>
          {!USE_API && <p className={styles.mockMode}>Mode données simulées</p>}
        </div>
      </section>

      <div className={styles.hero}>
        <p className={styles.tagline}>
          Analysez vos performances en un clin d’œil,<br />
          suivez vos progrès et atteignez vos objectifs.
        </p>
      </div>
    </main>
  );
}
