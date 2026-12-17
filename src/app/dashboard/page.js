"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardStatistics from "@/components/DashboardStatistics";
import UserSummary from "@/components/UserSummary";
import { getActivitySessions } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { routes } from "@/lib/routes";

const START_WEEK = "2026-12-01";
const END_WEEK = "2026-12-31";

// section Dashboard si utilisateur authentifié
export default function Dashboard() {
  const {
    isAuthenticated,
    isLoading: authLoading,
    error: authError,
    clearAuthentication,
    user,
    userError,
    isUserLoading,
  } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;

    let ignore = false;

    // pour charger les sessions d’activité de l’utilisateur entre deux dates
    async function loadSessions() {
      if (!isAuthenticated) {
        setSessions([]);
        setError("Connectez-vous pour consulter vos séances.");
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const data = await getActivitySessions(START_WEEK, END_WEEK);
        if (!ignore) {
          setSessions(data);
          setError("");
        }
      } catch (loadError) {
        if (!ignore) {
          if (loadError.status === 401) { // si utilisateur non authentifié, redirection vers la connexion
            clearAuthentication();
          }
          setError(loadError.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadSessions();
    return () => {
      ignore = true;
    };
  }, [authLoading, isAuthenticated, clearAuthentication]);

  const isPageLoading = loading || authLoading;
  const needsLogin = !authLoading && !isAuthenticated;

  return (
    <main>
      <h1>Dashboard</h1>
      {isUserLoading && <p>Chargement du profil...</p>}
      {userError && <p role="alert">{userError}</p>}
      {isAuthenticated && user && <UserSummary user={user} />}
      {isPageLoading && <p>Chargement...</p>}
      {(authError || error) && <p role="alert">{authError || error}</p>}
      {needsLogin && <Link href={routes.home}>Se connecter</Link>}
      {isAuthenticated && <DashboardStatistics clearAuthentication={clearAuthentication} />}
      {isAuthenticated && <ul>
        {sessions.map((s) => (
          <li key={s.date}>
            {s.date} : {s.distance} km, {s.duration} min, FC moy. {s.heartRate.average} bpm, {s.caloriesBurned} kcal
          </li>
        ))}
      </ul>}
    </main>
  );
}
