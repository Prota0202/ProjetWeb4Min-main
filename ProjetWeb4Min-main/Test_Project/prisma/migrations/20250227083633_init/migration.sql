-- CreateTable
CREATE TABLE "ranking" (
    "nom" TEXT NOT NULL,
    "win" INTEGER NOT NULL,
    "lose" INTEGER NOT NULL,
    "draw" INTEGER NOT NULL,
    "GoalScored" INTEGER NOT NULL,
    "GoalAgain" INTEGER NOT NULL,
    "points" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "ranking_nom_key" ON "ranking"("nom");
