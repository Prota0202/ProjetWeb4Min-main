import { createAsync } from "@solidjs/router";
import { getRanking } from "~/lib/ranking";

const TableauClassement = () => {
  const ranking = createAsync(() => getRanking());

  // Trie les équipes par points de manière décroissante
  const sortedRanking = () => {
    if (ranking() && Array.isArray(ranking())) {
      return ranking()?.sort((a, b) => b.points - a.points); // Tri décroissant
    }
    return []; // Si les données sont invalides, on renvoie un tableau vide
  };

  return (
    <div class="flex justify-center items-start min-h-screen pt-20 bg-gray-100">
      <div class="overflow-x-auto shadow-lg rounded-lg">
        <table class="table-auto border-collapse border border-gray-300 bg-white text-center">
          <thead>
            <tr class="bg-gray-800 text-white">
              <th class="border border-gray-300 px-4 py-2">#</th>
              <th class="border border-gray-300 px-4 py-2">Team</th>
              <th class="border border-gray-300 px-4 py-2">PG</th>
              <th class="border border-gray-300 px-4 py-2">W</th>
              <th class="border border-gray-300 px-4 py-2">D</th>
              <th class="border border-gray-300 px-4 py-2">L</th>
              <th class="border border-gray-300 px-4 py-2">BP</th>
              <th class="border border-gray-300 px-4 py-2">BC</th>
              <th class="border border-gray-300 px-4 py-2">PTS</th>
            </tr>
          </thead>
          <tbody>
            {/* Gestion du chargement */}
            {ranking() === undefined && (
              <tr>
                <td colspan="8" class="border border-gray-300 px-4 py-2">
                  Chargement...
                </td>
              </tr>
            )}

            {/* Gestion des erreurs (si ranking() retourne null) */}
            {ranking() === null && (
              <tr>
                <td
                  colspan="8"
                  class="border border-gray-300 px-4 py-2 text-red-500"
                >
                  Erreur lors du chargement des données de classement.
                </td>
              </tr>
            )}

            {/* Affichage des équipes triées */}
            {sortedRanking()?.map((rank, index) => (
              <tr class="hover:bg-gray-200">
                <td class="border border-gray-300 px-4 py-2">{index + 1}</td>
                <td class="border border-gray-300 px-4 py-2">{rank.nom}</td>
                <td class="border border-gray-300 px-4 py-2">{rank.played}</td>
                <td class="border border-gray-300 px-4 py-2">{rank.win}</td>
                <td class="border border-gray-300 px-4 py-2">{rank.draw}</td>
                <td class="border border-gray-300 px-4 py-2">{rank.lose}</td>
                <td class="border border-gray-300 px-4 py-2">
                  {rank.GoalScored}
                </td>
                <td class="border border-gray-300 px-4 py-2">
                  {rank.GoalAgain}
                </td>
                <td class="border border-gray-300 px-4 py-2 font-bold">
                  {rank.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableauClassement;
