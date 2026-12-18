"use client";

import Link from "next/link";
import UserSummary, { formatMemberSince } from "@/components/UserSummary";
import { useAuth } from "@/lib/auth";
import { routes } from "@/lib/routes";
import styles from "./page.module.css";

// profil utilisateur avec informations et statistiques
export default function Profile() {
  const { isAuthenticated, isLoading, error, user, userError, isUserLoading } = useAuth();

  return (
    <main className={styles.main}>
      <h1 className={styles.visuallyHidden}>Mon profil</h1>
      {(isLoading || isUserLoading) && <p>Chargement...</p>}
      {(error || userError) && <p role="alert">{error || userError}</p>}
      {!isLoading && !isAuthenticated && <Link href={routes.home}>Se connecter</Link>}
      {isAuthenticated && user && (
        <div className={styles.content}>
          <div className={styles.profileColumn}>
            <UserSummary user={user} profileCard />
            <section className={styles.profileDetails}>
              <h2>Votre profil</h2>
              <p>Âge : {user.profile.age} ans</p>
              <p>Genre : Non renseigné</p>
              <p>Taille : {user.profile.height} cm</p>
              <p>Poids : {user.profile.weight} kg</p>
            </section>
          </div>
          <section className={styles.statistics}>
            <h2>Vos statistiques</h2>
            <p className={styles.since}>depuis le {formatMemberSince(user.profile.createdAt)}</p>
            <div className={styles.statisticsGrid}>
              <div className={styles.stat}>
                <h3>Durée totale</h3>
                <p>{user.statistics.totalDuration}</p>
              </div>
              <div className={styles.stat}>
                <h3>Calories brûlées</h3>
                <p className={styles.unavailable}>Non disponible</p>
              </div>
              <div className={styles.stat}>
                <h3>Distance totale parcourue</h3>
                <p>{user.statistics.totalDistance} <span>km</span></p>
              </div>
              <div className={styles.stat}>
                <h3>Nombre de jours de repos</h3>
                <p className={styles.unavailable}>Non disponible</p>
              </div>
              <div className={styles.stat}>
                <h3>Nombre de sessions</h3>
                <p>{user.statistics.totalSessions} <span>sessions</span></p>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
