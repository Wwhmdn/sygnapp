-- CreateTable
CREATE TABLE "Cours" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "mot" TEXT NOT NULL,
    "niveau" INTEGER NOT NULL,
    "ordre" INTEGER NOT NULL,
    "videoUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cours_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Cours_slug_key" ON "Cours"("slug");

-- CreateIndex
CREATE INDEX "Cours_niveau_ordre_idx" ON "Cours"("niveau", "ordre");
