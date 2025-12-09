import { query, action } from "@solidjs/router";
import { db } from "./db";
import { z } from "zod";

export const getRanking = query(async () => {
  "use server";
  return db.ranking.findMany();
}, "getTeams");
