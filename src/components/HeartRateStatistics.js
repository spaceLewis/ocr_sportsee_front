import WeekPicker from "@/components/WeekPicker";
import { addDays, addWeeks, heartRateByDay, startOfWeek } from "@/lib/dashboard-statistics.mjs";

// pour afficher les statistiques de fréquence cardiaque par jour de la semaine
export default function HeartRateStatistics({ sessions, firstDay, selectedDate, onDateChange }) {
  const statistics = sessions ? heartRateByDay(sessions, firstDay) : null;
  const weekStart = startOfWeek(selectedDate);

  return (
    <section>
      <h2>Fréquence cardiaque par jour</h2>
      <div>
        <button type="button" onClick={() => onDateChange(addWeeks(weekStart, -1))}>
          Semaine précédente
        </button>
        <span> Du {weekStart} au {addDays(weekStart, 6)} </span>
        <button type="button" onClick={() => onDateChange(addWeeks(weekStart, 1))}>
          Semaine suivante
        </button>
      </div>
      <WeekPicker label="Semaine sélectionnée :" value={selectedDate} onChange={onDateChange} />
      {statistics && (
        <>
          <ul>
            {statistics.days.map((day) => (
              <li key={day.date}>
                {day.date} : {day.average === null
                  ? "Aucune séance"
                  : `moyenne ${day.average.toFixed(1)} bpm, min ${day.min} bpm, max ${day.max} bpm`}
              </li>
            ))}
          </ul>
          <p>Moyenne des séances de la semaine : {statistics.average === null ? "Aucune séance" : `${statistics.average.toFixed(1)} bpm`}</p>
        </>
      )}
    </section>
  );
}
