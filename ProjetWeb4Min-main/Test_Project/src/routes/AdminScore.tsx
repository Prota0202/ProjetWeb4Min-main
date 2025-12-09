import { createSignal } from "solid-js";
import { action, createAsync } from "@solidjs/router";
import { getMatchs, updateMatchScoreForm } from "~/lib/matchs";
import { clientOnly } from "@solidjs/start";
import Layout from "~/components/Layout";

const Tree = clientOnly(() => import("../components/Node"));

const updateMatchScoreAction = action(updateMatchScoreForm);

export default function Scoreboard() {
  const MatchsDB = createAsync(() => getMatchs());
  return (
    <Layout>
      <div class="space-y-4 p-6 bg-gray-50 rounded-lg shadow-md">
        {MatchsDB()?.map((match) => {
          const scores = () => match.score.split("-");
          return (
            <>
              {match.score === "-" ? (
                <form
                  method="post"
                  action={updateMatchScoreAction}
                  class="flex justify-between items-center p-4 rounded-lg bg-white shadow-lg hover:shadow-xl transition duration-300 ease-in-out"
                >
                  <input type="hidden" name="matchId" value={match.id} />
                  <span class="text-lg font-semibold text-gray-700">
                    {match.date}
                  </span>

                  <div class="flex-grow text-center">
                    <span class="text-lg text-gray-800 font-medium">
                      {match.team1}
                    </span>
                    <span class="font-bold text-blue-600 mx-2">
                      <div class="inline-flex items-center gap-2">
                        <input
                          type="number"
                          name="team1Score"
                          value={scores()[0]}
                          class="w-16 px-2 py-1 border border-gray-300 rounded"
                          placeholder="0"
                          required
                        />
                        -
                        <input
                          type="number"
                          name="team2Score"
                          value={scores()[1]}
                          class="w-16 px-2 py-1 border border-gray-300 rounded"
                          placeholder="0"
                          required
                        />
                      </div>
                    </span>
                    <span class="text-lg text-gray-800 font-medium">
                      {match.team2}
                    </span>
                  </div>
                  <span class="text-sm text-gray-600">{match.type}</span>
                  <span class="text-sm text-gray-600">{match.heure}</span>

                  <div class="ml-4">
                    <button
                      type="submit"
                      class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                      Save Score
                    </button>
                  </div>
                </form>
              ) : (
                <div class="flex justify-between items-center p-4 rounded-lg bg-white shadow">
                  <span class="text-lg font-semibold text-gray-700">
                    {match.date}
                  </span>

                  <div class="flex-grow text-center">
                    <span class="text-lg text-gray-800 font-medium">
                      {match.team1}
                    </span>
                    <span class="font-bold text-blue-600 mx-2">
                      {match.score}
                    </span>
                    <span class="text-lg text-gray-800 font-medium">
                      {match.team2}
                    </span>
                  </div>

                  <span class="text-sm text-gray-600">{match.heure}</span>

                  <div class="ml-4">
                    <button
                      type="button"
                      disabled
                      class="bg-red-500 text-white px-4 py-2 rounded cursor-not-allowed"
                    >
                      Cannot Modify
                    </button>
                  </div>
                </div>
              )}
            </>
          );
        })}
      </div>
    </Layout>
  );
}
