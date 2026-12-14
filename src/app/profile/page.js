"use client";

import Link from "next/link";
import UserSummary from "@/components/UserSummary";
import { useAuth } from "@/lib/auth";
import { routes } from "@/lib/routes";

// profil utilisateur avec informations et statistiques
export default function Profile() {
  const { isAuthenticated, isLoading, error, user, userError, isUserLoading } = useAuth();

  return (
    <main>
      <h1>Mon profil</h1>
      {(isLoading || isUserLoading) && <p>Chargement...</p>}
      {(error || userError) && <p role="alert">{error || userError}</p>}
      {!isLoading && !isAuthenticated && <Link href={routes.home}>Se connecter</Link>}
      {isAuthenticated && user && (
        <>
          <UserSummary user={user} />
          <section>
            <h2>Votre profil</h2>
            <p>Âge : {user.profile.age} ans</p>
            <p>Taille : {user.profile.height} cm</p>
            <p>Poids : {user.profile.weight} kg</p>
          </section>
          <section>
            <h2>Vos statistiques</h2>
            <p>Durée totale : {user.statistics.totalDuration}</p>
            <p>Nombre de sessions : {user.statistics.totalSessions}</p>
          </section>
        </>
      )}
    </main>
  );
}
