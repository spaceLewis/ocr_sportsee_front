import { weeklySummary } from "@/lib/dashboard-statistics.mjs";

// pour afficher le bilan de la semaine en cours
export default function WeeklySummary({ sessions, firstDay, today }) {
  const { distance, duration } = weeklySummary(sessions);

  return (
    <section>
      <h2>Bilan de la semaine en cours</h2>
      <p>Du {firstDay} au {today}</p>
      <p>Objectif : non renseigné</p>
      <p>Durée : {duration} min</p>
      <p>Distance : {distance.toFixed(1)} km</p>
    </section>
  );
}
