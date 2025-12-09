import { createAsync } from "@solidjs/router";
import { createSignal } from "solid-js";
import { getMatchs } from "~/lib/matchs";

export function MatchList() {
  const [filter, setFilter] = createSignal("Cup"); // Par défaut, filtre sur "Cup"
  const MatchsDB = createAsync(() => getMatchs(), { initialValue: [] });

  // Filtrer les matchs en fonction du type sélectionné
  const filtered = () =>
    filter() === "All"
      ? MatchsDB() // Affiche tous les matchs si "All" est sélectionné
      : MatchsDB().filter((m) => m.type === filter());

  return (
    <div class="space-y-4 p-6 bg-gray-50 rounded-lg shadow-md">
      {/* Boutons de filtre */}
      <div class="flex space-x-4 mb-4">
        <button
          class={`px-4 py-2 rounded ${
            filter() === "All"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setFilter("All")}
        >
          All
        </button>
        <button
          class={`px-4 py-2 rounded ${
            filter() === "Cup"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setFilter("Cup")}
        >
          Cup
        </button>
        <button
          class={`px-4 py-2 rounded ${
            filter() === "Championnat"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setFilter("Championnat")}
        >
          Championnat
        </button>
      </div>

      {/* Liste des matchs filtrés */}
      {filtered().map((match) => (
        <div class="flex justify-between items-center p-4 rounded-lg bg-white shadow-lg hover:shadow-xl transition duration-300 ease-in-out">
          {/* Date du match */}
          <span class="text-lg font-semibold text-gray-700">{match.date}</span>

          {/* Équipes avec le score au milieu */}
          <div class="flex-grow text-center">
            <span class="text-lg text-gray-800 font-medium">{match.team1}</span>
            <span class="font-bold text-blue-600 mx-2">{match.score}</span>
            <span class="text-lg text-gray-800 font-medium">{match.team2}</span>
          </div>

          {/* Heure du match à droite */}
          <div class="flex items-center space-x-2">
            <span class="text-sm text-gray-600">{match.heure}</span>
            <span class="text-sm text-gray-600">{match.type}</span>
            <span class="text-sm text-gray-600">{match.tour}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
