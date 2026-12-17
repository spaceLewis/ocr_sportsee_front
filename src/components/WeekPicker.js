import { useRef } from "react";
import { DayPicker } from "react-day-picker";
import { fr } from "react-day-picker/locale";
import "react-day-picker/style.css";
import { startOfWeek, todayString } from "@/lib/dashboard-statistics.mjs";

// pour sélectionner une semaine spécifique en utilisant un calendrier et afficher la semaine sélectionnée
// seulement les lundis sont sélectionnables
export default function WeekPicker({ label, value, onChange }) {
  const detailsRef = useRef(null);
  const selected = new Date(`${startOfWeek(value)}T00:00:00`);

  return (
    <details ref={detailsRef}>
      <summary>{label} {todayString(selected)}</summary>
      <DayPicker
        key={todayString(selected)}
        aria-label={label}
        mode="single"
        required
        ISOWeek
        showWeekNumber
        showOutsideDays
        locale={fr}
        selected={selected}
        defaultMonth={selected}
        disabled={{ dayOfWeek: [0, 2, 3, 4, 5, 6] }}
        onSelect={(date) => {
          onChange(todayString(date));
          detailsRef.current.open = false;
        }}
      />
    </details>
  );
}
