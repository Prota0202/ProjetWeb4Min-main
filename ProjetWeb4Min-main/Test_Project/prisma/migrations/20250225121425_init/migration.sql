/*
  Warnings:

  - A unique constraint covering the columns `[nom]` on the table `Teams` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "Cup" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "teamNom" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "year" DATETIME NOT NULL,
    CONSTRAINT "Cup_teamNom_fkey" FOREIGN KEY ("teamNom") REFERENCES "Teams" ("nom") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Teams_nom_key" ON "Teams"("nom");
