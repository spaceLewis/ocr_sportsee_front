"use client"; // côté client avec hooks React

import { useEffect, useState } from "react";
import Image from "next/image";
import { getUserInfo, login } from "@/lib/api";
import mockUser from "@/lib/mockUser.json"; // données mock sans appel API
import styles from "./page.module.css";

const USE_API = process.env.NEXT_PUBLIC_USE_API === "true";
const TOKEN_KEY = "sportsee_token";

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(null); // token authentification, par défaut null
  const [user, setUser] = useState(null); // infos de l’utilisateur, par défaut null
  const [loading, setLoading] = useState(true); // chargement, par défaut true
  const [error, setError] = useState(""); // message d’erreur, par défaut vide

  useEffect(() => {
    // fonction pour charger les informations utilisateur
    async function loadUser() {
      try {
        if (!USE_API) { // si l’API n’est pas utilisée, on charge les données mock
          setUser(mockUser);
          return;
        }

        // récupération du token sauvegardé dans le localStorage
        const savedToken = localStorage.getItem(TOKEN_KEY);
        if (!savedToken) return; // si aucun token, on arrête

        setToken(savedToken);
        const data = await getUserInfo(savedToken); // récupération des infos utilisateur avec le token
        setUser(data); // met à jour les infos utilisateur
        
      } catch (err) {
        if (err.status === 401) { // si erreur 401, supprime le token et réinitialise l’état du token à null
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
        }
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  // fonction pour gérer la connexion de l’utilisateur avec le formulaire
  async function handleLogin(event) {
    event.preventDefault(); // empêche le rechargement automatique de la page lors de la soumission du formulaire
    setLoading(true); // affichage du chargement lors de la tentative de connexion
    setError(""); // vide le message d’erreur avant la tentative de connexion

    try {
      const newToken = await login(username, password); // récupère le token après la connexion réussie, await permet d’attendre la réponse avant de continuer
      localStorage.setItem(TOKEN_KEY, newToken);
      setToken(newToken);
      setPassword("");
      const data = await getUserInfo(newToken);
      setUser(data);
    } catch (err) {
      if (err.status === 401) { // si erreur 401, supprime le token et réinitialise l'état du token à null
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      }
      setError(err.message); // affiche le message d’erreur pour l’utilisateur
    } finally {
      setLoading(false);
    }
  }

  // fonction pour gérer la déconnexion de l’utilisateur : supprime le token, le user et les erreurs
  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setError("");
  }

  return (
    <main className={styles.main}>
      <h1>SportSee</h1>
      {loading && <p>Chargement...</p>}
      {error && <p role="alert" className={styles.error}>{error}</p>}

      {!loading && user && (
        <section>
          <h2>Bonjour {user.profile.firstName} !</h2>
          {user.profile.profilePicture && (
            <Image
              src={user.profile.profilePicture}
              alt={`Profil de ${user.profile.firstName}`}
              width={96}
              height={96}
              className={styles.profilePicture}
              unoptimized
              loading="eager"
            />
          )}
          <p>Distance totale : {user.statistics.totalDistance}</p>
          <p>Séances : {user.statistics.totalSessions}</p>
          <p>Durée totale : {user.statistics.totalDuration}</p>
          {USE_API && <button onClick={handleLogout}>Se déconnecter</button>}
        </section>
      )}

      {!loading && USE_API && !user && (
        token ? (
          <button onClick={handleLogout}>Se déconnecter</button>
        ) : (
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
        )
      )}
      {!USE_API && <p>Mode données simulées</p>}
    </main>
  );
}
