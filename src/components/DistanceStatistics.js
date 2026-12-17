import WeekPicker from "@/components/WeekPicker";
import { addDays, addWeeks, distanceByWeek, startOfWeek } from "@/lib/dashboard-statistics.mjs";

// pour afficher la distance par semaine
export default function DistanceStatistics({ sessions, firstWeek, weekCount, lastWeek, onLastWeekChange, onWeekCountChange }) {
  const statistics = sessions ? distanceByWeek(sessions, firstWeek, weekCount) : null;
  const lastWeekStart = startOfWeek(lastWeek); // début de la dernière semaine de la période
  const periodStart = addWeeks(lastWeekStart, -(weekCount - 1)); // début de la première semaine de la période
  const periodEnd = addDays(lastWeekStart, 6); // fin de la dernière semaine de la période

  return (
    <section>
      <h2>Distance par semaine</h2>
      <div>
        <button type="button" onClick={() => onLastWeekChange(addWeeks(lastWeekStart, -weekCount))}>
          Période précédente
        </button>
        <span> Du {periodStart} au {periodEnd} </span>
        <button type="button" onClick={() => onLastWeekChange(addWeeks(lastWeekStart, weekCount))}>
          Période suivante
        </button>
      </div>
      <WeekPicker label="Dernière semaine de la période :" value={lastWeek} onChange={onLastWeekChange} />
      <form onSubmit={(event) => {
        event.preventDefault();
        onWeekCountChange(new FormData(event.currentTarget).get("weekCount"));
      }}>
        <label>
          Nombre de semaines :
          <input type="number" name="weekCount" min="1" required defaultValue={weekCount} />
        </label>
        <button type="submit">Appliquer</button>
      </form>
      {statistics && (
        <>
          <ul>
            {statistics.weeks.map((week) => (
              <li key={week.start}>Du {week.start} au {week.end} : {week.distance.toFixed(1)} km</li>
            ))}
          </ul>
          <p>Total : {statistics.total.toFixed(1)} km</p>
          <p>Moyenne par semaine : {statistics.average.toFixed(1)} km</p>
        </>
      )}
    </section>
  );
}
