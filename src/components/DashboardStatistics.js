import { useEffect, useState } from "react";
import DistanceStatistics from "@/components/DistanceStatistics";
import HeartRateStatistics from "@/components/HeartRateStatistics";
import WeeklySummary from "@/components/WeeklySummary";
import { getActivitySessions } from "@/lib/api";
import { addDays, addWeeks, defaultPeriods, startOfWeek, todayString } from "@/lib/dashboard-statistics.mjs";


// pour afficher les stats du tableau de bord
export default function DashboardStatistics({ clearAuthentication }) {
  const [periods, setPeriods] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  // init des périodes par défaut
  useEffect(() => {
    let ignore = false;
    async function initializePeriods() {
      const defaults = defaultPeriods(todayString()); // par défaut sur la date d'aujourd'hui
      await Promise.resolve();
      if (!ignore) {
        setPeriods(defaults);
      }
    }
    initializePeriods();
    return () => { ignore = true; };
  }, []);

  // rechargement des stats lorsque les périodes changent
  useEffect(() => {
    if (!periods) return;
    let ignore = false;
    const lastWeek = startOfWeek(periods.lastWeek); // début de la dernière semaine de la période
    const heartWeek = startOfWeek(periods.heartWeek); // début de la semaine pour les stats BPM
    const firstWeek = addWeeks(lastWeek, -(periods.weekCount - 1)); // début de la première semaine de la période

    // chargement des statistiques pour les périodes définies
    async function loadStatistics() {
      try {
        const [distance, heartRate, current] = await Promise.all([ // récupération des sessions pour chaque période
          getActivitySessions(firstWeek, addDays(lastWeek, 6)), // sessions de distance pour la période
          getActivitySessions(heartWeek, addDays(heartWeek, 6)), // sessions pour les stats BPM
          getActivitySessions(periods.currentWeek, periods.today), // sessions pour la semaine en cours
        ]);
        if (!ignore) {
          setData({ distance, heartRate, current, firstWeek, heartWeek });
          setError("");
        }
      } catch (loadError) {
        if (!ignore) {
          setData(null);
          setError(loadError.message);
          if (loadError.status === 401) clearAuthentication();
        }
      }
    }
    loadStatistics();
    return () => { ignore = true; };
  }, [periods, clearAuthentication]);

  // pour mettre à jour une période spécifique
  function updatePeriod(name, value) {
    if (!value) return;
    setData(null);
    setError("");
    setPeriods((previous) => ({ ...previous, [name]: value }));
  }

  if (!periods) return <p>Chargement des statistiques...</p>;

  return (
    <>
      {error && <p role="alert">{error}</p>}
      {!data && !error && <p>Chargement des statistiques...</p>}
      <DistanceStatistics
        sessions={data?.distance}
        firstWeek={data?.firstWeek}
        weekCount={periods.weekCount}
        lastWeek={periods.lastWeek}
        onLastWeekChange={(value) => updatePeriod("lastWeek", value)}
        onWeekCountChange={(value) => {
          const count = Number(value);
          if (Number.isInteger(count) && count > 0) updatePeriod("weekCount", count);
        }}
      />
      <HeartRateStatistics
        sessions={data?.heartRate}
        firstDay={data?.heartWeek}
        selectedDate={periods.heartWeek}
        onDateChange={(value) => updatePeriod("heartWeek", value)}
      />
      {data && <WeeklySummary sessions={data.current} firstDay={periods.currentWeek} today={periods.today} />}
    </>
  );
}
