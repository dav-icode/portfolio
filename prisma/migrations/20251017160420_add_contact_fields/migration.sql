/*
  Warnings:

  - You are about to drop the column `assunto` on the `Contato` table. All the data in the column will be lost.
  - You are about to drop the column `mensagem` on the `Contato` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `Contato` table. All the data in the column will be lost.
  - Added the required column `firstname` to the `Contato` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastname` to the `Contato` table without a default value. This is not possible if the table is not empty.
  - Added the required column `message` to the `Contato` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Contato" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "firstname" TEXT NOT NULL,
    "lastname" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "message" TEXT NOT NULL,
    "lido" BOOLEAN NOT NULL DEFAULT false,
    "respondido" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Contato" ("createdAt", "email", "id", "lido", "respondido", "updatedAt") SELECT "createdAt", "email", "id", "lido", "respondido", "updatedAt" FROM "Contato";
DROP TABLE "Contato";
ALTER TABLE "new_Contato" RENAME TO "Contato";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
