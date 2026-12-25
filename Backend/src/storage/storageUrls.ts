import { getStorage, StorageService } from "./StorageService";
import { destroyLegacyCloudinaryFile, legacyFotoPublicId } from "./legacyCloudinary";

// Lado de leitura da migração Cloudinary → S3. Os clientes (Frontend e
// FireOS-App) continuam lendo os MESMOS campos (`url`, `bannerassinatura`,
// `assinaturaDigital`); aqui só trocamos o valor quando o arquivo está no S3:
//   - coluna *Key preenchida → URL pré-assinada do S3 (bucket privado);
//   - coluna *Key vazia      → legado, devolve a URL do Cloudinary intacta.
//
// O storage é resolvido de forma preguiçosa (provider), pra que uma lista só
// com registros legados nunca precise das credenciais AWS.
export type StorageProvider = () => StorageService;

export async function resolveFileUrl(
  url: string | null | undefined,
  key: string | null | undefined,
  storage: StorageProvider = getStorage,
): Promise<string | null | undefined> {
  if (key) {
    return storage().getSignedUrl(key);
  }
  return url;
}

interface FotoLike {
  url: string;
  storageKey?: string | null;
}

export async function withSignedFotoUrl<T extends FotoLike>(foto: T, storage: StorageProvider = getStorage): Promise<T> {
  if (!foto.storageKey) return foto;
  return { ...foto, url: await storage().getSignedUrl(foto.storageKey) };
}

export function withSignedFotoUrls<T extends FotoLike>(fotos: T[], storage: StorageProvider = getStorage): Promise<T[]> {
  return Promise.all(fotos.map((foto) => withSignedFotoUrl(foto, storage)));
}

interface AssinaturaFields {
  bannerassinatura?: string | null;
  bannerassinaturaKey?: string | null;
  assinaturaDigital?: string | null;
  assinaturaDigitalKey?: string | null;
}

// Funciona com qualquer objeto de OS (select parcial ou linha completa): só
// mexe nos campos de assinatura que têm chave do S3.
export async function withSignedAssinaturaUrls<T>(ordem: T, storage: StorageProvider = getStorage): Promise<T> {
  if (!ordem || typeof ordem !== "object") return ordem;
  const fields = ordem as T & AssinaturaFields;
  if (!fields.bannerassinaturaKey && !fields.assinaturaDigitalKey) return ordem;

  const resolved: T & AssinaturaFields = { ...fields };
  if (fields.bannerassinaturaKey) {
    resolved.bannerassinatura = await storage().getSignedUrl(fields.bannerassinaturaKey);
  }
  if (fields.assinaturaDigitalKey) {
    resolved.assinaturaDigital = await storage().getSignedUrl(fields.assinaturaDigitalKey);
  }
  return resolved;
}

export function withSignedAssinaturaUrlsList<T>(ordens: T[], storage: StorageProvider = getStorage): Promise<T[]> {
  return Promise.all(ordens.map((ordem) => withSignedAssinaturaUrls(ordem, storage)));
}

export interface DeleteFotoDeps {
  storage?: StorageProvider;
  destroyLegacy?: (publicId: string) => Promise<void>;
}

// Delete: foto nova (storageKey) → DeleteObject no S3; foto antiga → destroy no Cloudinary.
export async function deleteFotoFile(foto: FotoLike, deps: DeleteFotoDeps = {}) {
  const storage = deps.storage ?? getStorage;
  const destroyLegacy = deps.destroyLegacy ?? destroyLegacyCloudinaryFile;

  if (foto.storageKey) {
    await storage().delete(foto.storageKey);
    return;
  }
  await destroyLegacy(legacyFotoPublicId(foto.url));
}
