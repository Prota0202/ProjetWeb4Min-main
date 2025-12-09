import { type APIEvent } from "@solidjs/start/server";
import { updateMatchScoreForm } from "~/lib/matchs";

export async function POST(event: APIEvent) {
  try {
    await updateMatchScoreForm(await event.request.formData());
    return { success: true };
  } catch (error) {
    console.error("Error login:", error);
    return new Response(JSON.stringify({ error: "Failed to save" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
