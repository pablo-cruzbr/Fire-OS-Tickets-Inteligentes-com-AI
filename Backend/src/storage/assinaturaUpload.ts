import { assinaturaKey, contentTypeFromFileName, decodeImageDataUrl, getStorage } from "./StorageService";
import type { StorageProvider } from "./storageUrls";

// Upload de assinatura (data URL base64 vinda do canvas, ou arquivo enviado)
// pro S3. Devolve a chave (vai pra coluna *Key) e o marcador s3://bucket/key
// (vai pra coluna de URL, que os clientes leem — na leitura ele é trocado
// pela URL pré-assinada, ver storageUrls.ts).
export interface StoredFile {
  key: string;
  marker: string;
}

export async function uploadAssinaturaDataUrl(
  ordemId: string,
  dataUrl: string,
  storage: StorageProvider = getStorage,
): Promise<StoredFile> {
  const { buffer, contentType } = decodeImageDataUrl(dataUrl);
  const s = storage();
  const { key } = await s.upload(buffer, assinaturaKey(ordemId, contentType), contentType);
  return { key, marker: s.markerFor(key) };
}

interface UploadedFileLike {
  tempFilePath: string;
  mimetype?: string;
  name?: string;
}

export async function uploadAssinaturaFile(
  ordemId: string,
  file: UploadedFileLike,
  storage: StorageProvider = getStorage,
): Promise<StoredFile> {
  const contentType =
    file.mimetype && file.mimetype.startsWith("image/") ? file.mimetype.toLowerCase() : contentTypeFromFileName(file.name, "image/png");
  const s = storage();
  const { key } = await s.upload(file.tempFilePath, assinaturaKey(ordemId, contentType), contentType);
  return { key, marker: s.markerFor(key) };
}
