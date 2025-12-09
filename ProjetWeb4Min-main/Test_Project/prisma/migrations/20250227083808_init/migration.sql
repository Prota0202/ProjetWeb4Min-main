/*
  Warnings:

  - Added the required column `played` to the `ranking` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ranking" (
    "nom" TEXT NOT NULL,
    "played" INTEGER NOT NULL,
    "win" INTEGER NOT NULL,
    "lose" INTEGER NOT NULL,
    "draw" INTEGER NOT NULL,
    "GoalScored" INTEGER NOT NULL,
    "GoalAgain" INTEGER NOT NULL,
    "points" INTEGER NOT NULL
);
INSERT INTO "new_ranking" ("GoalAgain", "GoalScored", "draw", "lose", "nom", "points", "win") SELECT "GoalAgain", "GoalScored", "draw", "lose", "nom", "points", "win" FROM "ranking";
DROP TABLE "ranking";
ALTER TABLE "new_ranking" RENAME TO "ranking";
CREATE UNIQUE INDEX "ranking_nom_key" ON "ranking"("nom");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
