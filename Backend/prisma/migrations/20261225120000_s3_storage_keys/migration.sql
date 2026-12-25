-- AlterTable
ALTER TABLE "ordem_servico" ADD COLUMN     "assinaturaDigitalKey" TEXT,
ADD COLUMN     "bannerassinaturaKey" TEXT;

-- AlterTable
ALTER TABLE "FotoOrdemServico" ADD COLUMN     "storageKey" TEXT;
