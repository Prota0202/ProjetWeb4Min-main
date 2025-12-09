import { createSignal } from "solid-js";
import { action, createAsync } from "@solidjs/router";
import Layout from "~/components/Layout";
import { getTeams } from "~/lib/teams"; // Fonction pour récupérer les équipes et créer un match
import { createCupMatch } from "~/lib/matchs";
// Déclare l'action pour créer un match
const createCupMatchAction = action(createCupMatch);

export default function AdminCup() {
  const [message, setMessage] = createSignal(""); // Message de confirmation ou d'erreur
  const teams = createAsync(() => getTeams()); // Récupère la liste des équipes

  return (
    <Layout>
      <div class="space-y-4 p-6 bg-gray-50 rounded-lg shadow-md">
        <h1 class="text-2xl font-bold text-gray-800">Create a Cup Match</h1>

        {/* Message de confirmation ou d'erreur */}
        {message() && (
          <div
            class={`p-4 rounded ${
              message().includes("success")
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {message()}
          </div>
        )}

        {/* Formulaire pour créer un match */}
        <form
          method="post"
          action={createCupMatchAction}
          class="space-y-4 p-4 bg-white rounded-lg shadow"
        >
          <div>
            <label class="block text-sm font-medium text-gray-700">
              Team 1
            </label>
            <select
              name="team1"
              class="w-full px-3 py-2 border border-gray-300 rounded"
              required
            >
              <option value="">Select Team 1</option>
              {teams()?.map((team) => (
                <option value={team.nom}>{team.nom}</option>
              ))}
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">
              Team 2
            </label>
            <select
              name="team2"
              class="w-full px-3 py-2 border border-gray-300 rounded"
              required
            >
              <option value="">Select Team 2</option>
              {teams()?.map((team) => (
                <option value={team.nom}>{team.nom}</option>
              ))}
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Date</label>
            <input
              type="date"
              name="date"
              class="w-full px-3 py-2 border border-gray-300 rounded"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Time</label>
            <input
              type="time"
              name="heure"
              class="w-full px-3 py-2 border border-gray-300 rounded"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Round</label>
            <select
              name="tour"
              class="w-full px-3 py-2 border border-gray-300 rounded"
              required
            >
              <option value="">Select Round</option>
              <option value="EF">EF (Eighth Finals)</option>
              <option value="QF">QF (Quarter Finals)</option>
              <option value="SF">SF (Semi Finals)</option>
              <option value="F">F (Final)</option>
            </select>
          </div>

          <button
            type="submit"
            class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Create Match
          </button>
        </form>
      </div>
    </Layout>
  );
}
