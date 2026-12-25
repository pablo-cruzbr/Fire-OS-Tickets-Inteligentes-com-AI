import prismaClient from "../../../../prisma";
import { getStorage } from "../../../../storage/StorageService";
import { resolveFileUrl, StorageProvider } from "../../../../storage/storageUrls";
import { uploadAssinaturaDataUrl } from "../../../../storage/assinaturaUpload";
import { NotFoundError } from "../../../../errors/AppError";

// Única implementação da assinatura digital (campo assinaturaDigital) —
// antes a mesma lógica estava copiada em 4 arquivos (CreatedAssinaturaService,
// GetAssinaturaService, GetAssinaturaController e saveAssinatura.ts), e só a
// do saveAssinatura.ts estava de fato ligada às rotas.

interface OrdemAssinaturaRepository {
  findUnique(args: {
    where: { id: string };
    select: { id: true; assinaturaDigital: true; assinaturaDigitalKey: true };
  }): Promise<{ id: string; assinaturaDigital: string | null; assinaturaDigitalKey: string | null } | null>;
  update(args: {
    where: { id: string };
    data: { assinaturaDigital: string; assinaturaDigitalKey: string };
  }): Promise<unknown>;
}

const SELECT = { id: true, assinaturaDigital: true, assinaturaDigitalKey: true } as const;

class AssinaturaService {
  constructor(
    private repository: OrdemAssinaturaRepository = prismaClient.ordemdeServico as unknown as OrdemAssinaturaRepository,
    private storage: StorageProvider = getStorage,
  ) {}

  // Sobe a assinatura (data URL base64) pro S3 e devolve a URL pronta pra exibir.
  async salvar(ordemId: string, assinaturaBase64: string): Promise<string> {
    const ordem = await this.repository.findUnique({ where: { id: ordemId }, select: SELECT });
    if (!ordem) {
      throw new NotFoundError("Ordem de serviço não encontrada");
    }

    const { key, marker } = await uploadAssinaturaDataUrl(ordemId, assinaturaBase64, this.storage);

    await this.repository.update({
      where: { id: ordemId },
      data: { assinaturaDigital: marker, assinaturaDigitalKey: key },
    });

    return this.storage().getSignedUrl(key);
  }

  // URL pra exibir: pré-assinada (S3) ou a do Cloudinary (legado). null se não
  // houver assinatura; lança NotFoundError se a OS não existir.
  async buscar(ordemId: string): Promise<string | null> {
    const ordem = await this.repository.findUnique({ where: { id: ordemId }, select: SELECT });
    if (!ordem) {
      throw new NotFoundError("Ordem não encontrada");
    }
    return (await resolveFileUrl(ordem.assinaturaDigital, ordem.assinaturaDigitalKey, this.storage)) ?? null;
  }
}

const assinaturaService = new AssinaturaService();

export { AssinaturaService, assinaturaService };
export type { OrdemAssinaturaRepository };
