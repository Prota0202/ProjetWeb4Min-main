import { createSignal, createMemo, For } from "solid-js";
import { createAsync } from "@solidjs/router";
import { getMatchs } from "~/lib/matchs";
import dayjs from "dayjs";
import "dayjs/locale/fr";

dayjs.locale("fr");

export function MatchCalendar() {
  const MatchsDB = createAsync(() => getMatchs());
  const [currentDate, setCurrentDate] = createSignal(dayjs().startOf("month"));
  const [selectedDate, setSelectedDate] = createSignal<string | null>(null);

  // Calcul des jours dans le mois en cours
  const daysInMonth = createMemo(() => {
    const date = currentDate();
    return Array.from({ length: date.daysInMonth() }, (_, i) => i + 1);
  });

  // Formatage du mois et de l'année
  const currentMonth = createMemo(() => currentDate().format("MMMM YYYY"));

  // Changement de mois
  const prevMonth = () =>
    setCurrentDate((date) => date.subtract(1, "month").startOf("month"));
  const nextMonth = () =>
    setCurrentDate((date) => date.add(1, "month").startOf("month"));

  // Vérifier s'il y a un match pour une date donnée
  const getMatchForDay = (day: number) => {
    const selectedDate = currentDate().set("date", day).startOf("day");
    return MatchsDB()?.filter((match) => {
      const matchDate = dayjs(match.date).startOf("day");
      return matchDate.isSame(selectedDate, "day"); // Comparaison des jours sans l'heure
    });
  };

  // Gérer le clic sur une date pour afficher ou cacher la liste des matchs
  const handleDateClick = (day: number) => {
    const dayString = currentDate().set("date", day).format("YYYY-MM-DD");
    if (selectedDate() === dayString) {
      setSelectedDate(null); // Si la date est déjà sélectionnée, on la désélectionne
    } else {
      setSelectedDate(dayString); // Sinon, on sélectionne la nouvelle date
    }
  };

  return (
    <div class="p-6 bg-gray-100 rounded-lg shadow-lg max-w-2xl mx-auto">
      {/* En-tête pour la navigation */}
      <div class="flex justify-between items-center mb-6">
        <button
          class="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={prevMonth}
        >
          ◀
        </button>
        <h2 class="text-2xl font-bold">{currentMonth()}</h2>
        <button
          class="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={nextMonth}
        >
          ▶
        </button>
      </div>

      {/* Grille du calendrier */}
      <div class="grid grid-cols-7 gap-2 text-center">
        <For each={daysInMonth()}>
          {(day) => {
            const match = () => getMatchForDay(day);
            const isSelected = () =>
              selectedDate() ===
              currentDate().set("date", day).format("YYYY-MM-DD");
            return (
              <div
                class={`p-4 border rounded-lg cursor-pointer ${
                  match() && match()!.length > 0
                    ? "bg-blue-200 border-blue-500"
                    : "bg-white"
                } ${isSelected() ? "bg-gray-300 border-gray-500" : ""}`}
                onClick={() => handleDateClick(day)}
              >
                <span class="text-lg font-semibold">{day}</span>
                {match() && match()!.length > 0 && (
                  <span class="text-xs text-blue-500 ml-2">⚽</span> // Icône pour indiquer un match
                )}
              </div>
            );
          }}
        </For>
      </div>

      {/* Liste des matchs pour la date sélectionnée */}
      {selectedDate() && (
        <div class="mt-6">
          <h3 class="text-xl font-bold mb-2">
            Matchs pour le {selectedDate()}
          </h3>
          <div>
            {getMatchForDay(parseInt(selectedDate()!.split("-")[2])) ? (
              <ul>
                {getMatchForDay(parseInt(selectedDate()!.split("-")[2]))?.map(
                  (match) => (
                    <li class="mb-2 text-sm text-gray-700">
                      <div>
                        {match.team1} vs {match.team2}
                      </div>
                      <div class="text-sm text-gray-500">{match.heure}</div>{" "}
                      {/* Affichage de l'heure */}
                      <div class="text-sm">{match.score}</div>
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p>Aucun match prévu pour cette date.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
