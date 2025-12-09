import { query, action } from "@solidjs/router";
import { db } from "./db";
import { z } from "zod";

export const getTeams = query(async () => {
  "use server";
  return db.teams.findMany();
}, "getTeams");

const schema = z.object({
  title: z.string(),
  completed: z.boolean(),
});
export const addTeams = async (formData: FormData) => {
  "use server";
  return db.teams.create({
    data: {
      nom: formData.get("title") as string,
    },
  });
};

export const addTaskAction = action(addTeams);

export const removeTeam = async (id: number) => {
  "use server";
  return await db.teams.delete({ where: { id } });
};

export const removeTaskAction = action(removeTeam);
