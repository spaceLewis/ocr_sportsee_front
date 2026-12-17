
// pour obtenir la date d'aujourd'hui au format YYYY-MM-DD
export function todayString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// pour ajouter un nombre de jours à une date
export function addDays(date, days) {
  const result = new Date(`${date}T00:00:00Z`);
  result.setUTCDate(result.getUTCDate() + days); // ajout du nombre de jours spécifié à la date
  return result.toISOString().slice(0, 10); // retourne la date au format YYYY-MM-DD
}

// pour ajouter un nombre de semaines à une date
export function addWeeks(date, weeks) {
  return addDays(date, weeks * 7);
}

// pour obtenir le premier jour de la semaine (donc lundi) d'une date
export function startOfWeek(date) {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  return addDays(date, -((day + 6) % 7)); // (day + 6) % 7 : pour obtenir le nombre de jours écoulés dans la semaine (0 pour lundi jusqu’à 6 pour dimanche)
}

// pour obtenir les périodes par défaut à partir d'aujourd'hui
export function defaultPeriods(today) {
  const currentWeek = startOfWeek(today);
  const lastWeek = addWeeks(currentWeek, -1);
  return { today, currentWeek, lastWeek, heartWeek: lastWeek, weekCount: 4 };
}

// pour obtenir la distance parcourue par semaine sur une période donnée
export function distanceByWeek(sessions, firstWeek, weekCount) {
  const weeks = Array.from({ length: weekCount }, (_, index) => {
    const start = addWeeks(firstWeek, index);
    const end = addDays(start, 6);
    const distance = sessions
      .filter((session) => session.date >= start && session.date <= end)
      .reduce((sum, session) => sum + session.distance, 0);
    return { start, end, distance };
  });
  const total = weeks.reduce((sum, week) => sum + week.distance, 0);
  return { weeks, total, average: total / weekCount };
}

// pour calculer la fréquence cardiaque moyenne d'une liste de séances
function averageHeartRate(sessions) {
  return sessions.length
    ? sessions.reduce((sum, session) => sum + session.heartRate.average, 0) / sessions.length
    : null;
}

// pour obtenir les statistiques de fréquence cardiaque par jour sur une semaine donnée
export function heartRateByDay(sessions, firstDay) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(firstDay, index);
    const dailySessions = sessions.filter((session) => session.date === date);
    const average = averageHeartRate(dailySessions);
    const min = dailySessions.length
      ? Math.min(...dailySessions.map((session) => session.heartRate.min))
      : null;
    const max = dailySessions.length
      ? Math.max(...dailySessions.map((session) => session.heartRate.max))
      : null;
    return { date, average, min, max };
  });
  return { days, average: averageHeartRate(sessions) };
}

// pour obtenir le bilan hebdo (durée et distance)
export function weeklySummary(sessions) {
  return sessions.reduce(
    (summary, session) => ({
      duration: summary.duration + session.duration,
      distance: summary.distance + session.distance,
    }),
    { duration: 0, distance: 0 },
  );
}
