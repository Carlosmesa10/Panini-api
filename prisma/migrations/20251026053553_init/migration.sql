-- CreateTable
CREATE TABLE "Confederacion" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Confederacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "equipos" (
    "id" SERIAL NOT NULL,
    "pais" TEXT NOT NULL,
    "confederacionId" INTEGER NOT NULL,
    "campeonatosMundial" INTEGER NOT NULL DEFAULT 0,
    "escudoURL" TEXT NOT NULL,

    CONSTRAINT "equipos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jugadores" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "edad" INTEGER NOT NULL,
    "equipoId" INTEGER NOT NULL,
    "imagenURL" TEXT NOT NULL,
    "dribling" INTEGER NOT NULL DEFAULT 0,
    "velocidad" INTEGER NOT NULL DEFAULT 0,
    "regate" INTEGER NOT NULL DEFAULT 0,
    "tiro" INTEGER NOT NULL DEFAULT 0,
    "defensa" INTEGER NOT NULL DEFAULT 0,
    "pase" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "jugadores_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Confederacion_nombre_key" ON "Confederacion"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "equipos_pais_key" ON "equipos"("pais");

-- AddForeignKey
ALTER TABLE "equipos" ADD CONSTRAINT "equipos_confederacionId_fkey" FOREIGN KEY ("confederacionId") REFERENCES "Confederacion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jugadores" ADD CONSTRAINT "jugadores_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "equipos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
