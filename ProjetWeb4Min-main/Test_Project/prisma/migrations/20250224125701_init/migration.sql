-- CreateTable
CREATE TABLE "Match" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "team1" TEXT NOT NULL,
    "team2" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "heure" TEXT NOT NULL,
    "score" TEXT NOT NULL DEFAULT '-',
    "type" TEXT NOT NULL,
    "tour" TEXT
);
