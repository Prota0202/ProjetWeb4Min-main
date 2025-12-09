import { db } from "~/lib/db";

export async function GET() {
  try {
    // Fetch all matches from the database
    const matches = await db.ranking.findMany();

    // Return the matches as JSON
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
