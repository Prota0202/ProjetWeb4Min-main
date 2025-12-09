import { query, action } from "@solidjs/router";
import { db } from "./db";
import { z } from "zod";
import { redirect } from "@solidjs/router";

export const getMatchs = query(async (type?: "Cup" | "Championnat") => {
  "use server";
  try {
    console.log("Fetching matches from database");
    const matches = await db.match.findMany({
      where: type ? { type } : {}, // Filtrer par type si un type est fourni
    });
    return matches;
  } catch (error) {
    console.error("Error fetching matches:", error);
    return [];
  }
}, "getMatchs");

export async function getCupMatchesEF() {
  "use server";
  return await db.match.findMany({
    where: { tour: "EF" }, // Filtre pour récupérer uniquement les matchs EF
  });
}
export async function getCupMatchesQF() {
  "use server";
  return await db.match.findMany({
    where: { tour: "QF" }, // Filtre pour récupérer uniquement les matchs EF
  });
}

export async function getCupMatchesSF() {
  "use server";
  return await db.match.findMany({
    where: { tour: "SF" }, // Filtre pour récupérer uniquement les matchs EF
  });
}

export async function getCupMatchesF() {
  "use server";
  return await db.match.findMany({
    where: { tour: "F" }, // Filtre pour récupérer uniquement les matchs EF
  });
}
const schema = z.object({
  title: z.string(),
  completed: z.boolean(),
});

// Validation avec zod
const updateScoreSchema = z.object({
  matchId: z.number(),
  team1Score: z.string(),
  team2Score: z.string(),
});

// Server function for form submission
export async function updateMatchScoreForm(formData: FormData) {
  "use server";
  try {
    console.log("Updating match score with form data:", formData);
    const matchId = Number(formData.get("matchId"));
    const team1Score = formData.get("team1Score") as string;
    const team2Score = formData.get("team2Score") as string;

    if (!matchId || !team1Score || !team2Score) {
      // Return with error
      return { success: false, error: "Missing required fields" };
    }

    // Update match score in the database
    await db.match.update({
      where: { id: matchId },
      data: {
        score: `${team1Score}-${team2Score}`,
      },
    });

    await updateRanking(matchId, team1Score, team2Score);
    // Redirect back to admin page
    return redirect("/AdminScore");
  } catch (error) {
    console.error("Error updating score:", error);
    return { success: false, error: "Failed to update score" };
  }
}

async function updateRanking(
  matchId: number,
  team1Score: string,
  team2Score: string
) {
  try {
    // Récupérer les informations du match
    const match = await db.match.findUnique({
      where: { id: matchId },
    });

    if (!match) {
      console.error("Match not found for ranking update");
      return;
    }

    const team1 = match.team1;
    const team2 = match.team2;

    const score1 = parseInt(team1Score, 10);
    const score2 = parseInt(team2Score, 10);

    if (isNaN(score1) || isNaN(score2)) {
      console.error("Invalid scores for ranking update");
      return;
    }

    // Déterminer les résultats
    let team1Points = 0;
    let team2Points = 0;
    let team1Result = { win: 0, lose: 0, draw: 0 };
    let team2Result = { win: 0, lose: 0, draw: 0 };

    if (score1 > score2) {
      // Team 1 gagne
      team1Points = 3;
      team1Result.win = 1;
      team2Result.lose = 1;
    } else if (score1 < score2) {
      // Team 2 gagne
      team2Points = 3;
      team2Result.win = 1;
      team1Result.lose = 1;
    } else {
      // Match nul
      team1Points = 1;
      team2Points = 1;
      team1Result.draw = 1;
      team2Result.draw = 1;
    }

    // Mettre à jour les statistiques de l'équipe 1
    await db.ranking.upsert({
      where: { nom: team1 },
      update: {
        played: { increment: 1 },
        win: { increment: team1Result.win },
        lose: { increment: team1Result.lose },
        draw: { increment: team1Result.draw },
        GoalScored: { increment: score1 },
        GoalAgain: { increment: score2 },
        points: { increment: team1Points },
      },
      create: {
        nom: team1,
        played: 1,
        win: team1Result.win,
        lose: team1Result.lose,
        draw: team1Result.draw,
        GoalScored: score1,
        GoalAgain: score2,
        points: team1Points,
      },
    });

    // Mettre à jour les statistiques de l'équipe 2
    await db.ranking.upsert({
      where: { nom: team2 },
      update: {
        played: { increment: 1 },
        win: { increment: team2Result.win },
        lose: { increment: team2Result.lose },
        draw: { increment: team2Result.draw },
        GoalScored: { increment: score2 },
        GoalAgain: { increment: score1 },
        points: { increment: team2Points },
      },
      create: {
        nom: team2,
        played: 1,
        win: team2Result.win,
        lose: team2Result.lose,
        draw: team2Result.draw,
        GoalScored: score2,
        GoalAgain: score1,
        points: team2Points,
      },
    });

    console.log("Ranking updated successfully for match:", matchId);
  } catch (error) {
    console.error("Error updating ranking:", error);
  }
}

/*export const addMatchs = async (formData: FormData)=>{
 'use server'
  return db.teams.create({data: {
    nom: formData.get('title') as string,
  }})
}

export const addTaskAction = action(addMatchs)

export const removeTeam = async (id: number )=> {
    "use server";
    return await db.teams.delete({where: {id}}); 
}

export const removeTaskAction = action(removeTeam)*/

// Fonction pour créer un match de type "Cup"
export async function createCupMatch(formData: FormData) {
  "use server";
  try {
    const team1 = formData.get("team1") as string;
    const team2 = formData.get("team2") as string;
    const date = formData.get("date") as string;
    const heure = formData.get("heure") as string;
    const tour = formData.get("tour") as string;

    if (!team1 || !team2 || !date || !heure || !tour) {
      throw new Error("Missing required fields");
    }

    if (team1 === team2) {
      throw new Error("Teams must be different");
    }

    // Insérer le match dans la base de données
    await db.match.create({
      data: {
        team1,
        team2,
        date,
        heure,
        score: "-", // Score initial par défaut
        type: "Cup", // Type de match
        tour,
      },
    });

    return { success: true, message: "Match created successfully!" };
  } catch (error) {
    console.error("Error creating match:", error);
    return { success: false, message: "Failed to create match" };
  }
}
