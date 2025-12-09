import { createSignal } from "solid-js";
import { MatchCalendar } from "./MatchCalendar";
import { MatchList } from "./MatchList";
import Layout from "~/components/Layout";

export default function CalendarPage() {
  const [view, setView] = createSignal<"calendar" | "list">("calendar");

  return (
    <Layout>
      <div class="p-4">
        <div class="flex justify-between items-center mb-4">
          <h1 class="text-2xl font-bold">Calendrier des Matchs</h1>
          <button
            class="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={() => setView(view() === "calendar" ? "list" : "calendar")}
          >
            {view() === "calendar" ? "Voir en Liste" : "Voir en Calendrier"}
          </button>
        </div>

        {view() === "calendar" ? <MatchCalendar /> : <MatchList />}
      </div>
    </Layout>
  );
}
