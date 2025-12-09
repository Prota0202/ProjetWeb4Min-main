import { db } from "~/lib/db";
import { type APIEvent } from "@solidjs/start/server";
import { createCupMatch } from "~/lib/matchs";

export async function GET() {
  try {
    const matches = await db.match.findMany({
      where: {
        type: "Cup",
      },
    });
    return new Response(JSON.stringify(matches, null, 2), {
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error fetching matches for debug:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch matches" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}

export async function POST(event: APIEvent) {
  try {
    // Fetch all matches from the database
    await createCupMatch(await event.request.formData());
    return { success: true };
  } catch (error) {
    console.error("Error login:", error);
    return new Response(JSON.stringify({ error: "Failed to connect" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
