-- AlterTable
ALTER TABLE "Estagio" ADD COLUMN "mensagemWhatsapp" TEXT;
ALTER TABLE "Estagio" ADD COLUMN "mostrarCatalogoInstagram" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "VideoInstagram" (
    "id" TEXT NOT NULL,
    "clienteId" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VideoInstagram_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "VideoInstagram_clienteId_idx" ON "VideoInstagram"("clienteId");

-- AddForeignKey
ALTER TABLE "VideoInstagram" ADD CONSTRAINT "VideoInstagram_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente"("id") ON DELETE CASCADE ON UPDATE CASCADE;
