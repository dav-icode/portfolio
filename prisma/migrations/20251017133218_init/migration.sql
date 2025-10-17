-- CreateTable
CREATE TABLE "Davi" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "idade" INTEGER NOT NULL,
    "titulo" TEXT,
    "bio" TEXT,
    "imagem" TEXT,
    "email" TEXT NOT NULL,
    "github" TEXT,
    "linkedin" TEXT,
    "whatsapp" TEXT,
    "instagram" TEXT,
    "twitter" TEXT,
    "cv" TEXT,
    "localizacao" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Projeto" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "descricaoBreve" TEXT,
    "imagem" TEXT,
    "imagens" TEXT,
    "linkDemo" TEXT,
    "linkGithub" TEXT,
    "tecnologias" TEXT NOT NULL,
    "destaque" BOOLEAN NOT NULL DEFAULT false,
    "categoria" TEXT,
    "status" TEXT NOT NULL DEFAULT 'concluido',
    "ordem" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Habilidade" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "nivel" INTEGER NOT NULL DEFAULT 1,
    "icone" TEXT,
    "cor" TEXT,
    "ordem" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Experiencia" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cargo" TEXT NOT NULL,
    "empresa" TEXT NOT NULL,
    "descricao" TEXT,
    "dataInicio" DATETIME NOT NULL,
    "dataFim" DATETIME,
    "atual" BOOLEAN NOT NULL DEFAULT false,
    "tecnologias" TEXT,
    "ordem" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Formacao" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "curso" TEXT NOT NULL,
    "instituicao" TEXT NOT NULL,
    "descricao" TEXT,
    "dataInicio" DATETIME NOT NULL,
    "dataFim" DATETIME,
    "concluido" BOOLEAN NOT NULL DEFAULT false,
    "certificado" TEXT,
    "ordem" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Contato" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "assunto" TEXT,
    "mensagem" TEXT NOT NULL,
    "lido" BOOLEAN NOT NULL DEFAULT false,
    "respondido" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "_HabilidadeToProjeto" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_HabilidadeToProjeto_A_fkey" FOREIGN KEY ("A") REFERENCES "Habilidade" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_HabilidadeToProjeto_B_fkey" FOREIGN KEY ("B") REFERENCES "Projeto" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Davi_email_key" ON "Davi"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Habilidade_nome_key" ON "Habilidade"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "_HabilidadeToProjeto_AB_unique" ON "_HabilidadeToProjeto"("A", "B");

-- CreateIndex
CREATE INDEX "_HabilidadeToProjeto_B_index" ON "_HabilidadeToProjeto"("B");
