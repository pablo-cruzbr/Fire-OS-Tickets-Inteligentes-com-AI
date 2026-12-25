import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl as presign } from "@aws-sdk/s3-request-presigner";

// Arquivos novos (fotos e assinaturas de OS) vão pro S3 num bucket PRIVADO.
// O banco guarda só a chave do objeto; quem lê recebe uma URL pré-assinada
// gerada na hora (ver storageUrls.ts). Arquivos antigos continuam no
// Cloudinary com a URL completa no banco — não foram migrados.

export interface UploadResult {
  key: string;
}

export interface StorageService {
  // `body` pode ser um Buffer (assinatura em base64 já decodificada) ou um
  // caminho de arquivo local (tempFilePath do express-fileupload).
  upload(body: Buffer | string, key: string, contentType: string): Promise<UploadResult>;
  delete(key: string): Promise<void>;
  getSignedUrl(key: string, expiresInSeconds?: number): Promise<string>;
  // Valor estável (s3://bucket/key) gravado nas colunas de URL das linhas novas.
  markerFor(key: string): string;
}

export const DEFAULT_SIGNED_URL_TTL_SECONDS = 60 * 60; // 1h

// Prefixo gravado nas colunas de URL (url / bannerassinatura /
// assinaturaDigital) das linhas novas, já que `url` é NOT NULL. Não é uma
// URL acessível: a leitura sempre troca pela URL pré-assinada a partir da
// coluna *Key. Serve só pra deixar claro, olhando o banco, onde o arquivo mora.
export function s3Marker(bucket: string, key: string) {
  return `s3://${bucket}/${key}`;
}

// Interface mínima do S3Client que a gente usa — permite passar um fake nos testes.
export interface S3ClientLike {
  send(command: unknown): Promise<unknown>;
}

type Presigner = (client: S3ClientLike, command: GetObjectCommand, expiresIn: number) => Promise<string>;

export class S3StorageService implements StorageService {
  constructor(
    private client: S3ClientLike,
    readonly bucket: string,
    private presigner: Presigner = (client, command, expiresIn) =>
      presign(client as S3Client, command, { expiresIn }),
  ) {}

  async upload(body: Buffer | string, key: string, contentType: string): Promise<UploadResult> {
    const content = typeof body === "string" ? await readFile(body) : body;
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: content,
        ContentType: contentType,
      }),
    );
    return { key };
  }

  async delete(key: string): Promise<void> {
    await this.client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
  }

  getSignedUrl(key: string, expiresInSeconds = DEFAULT_SIGNED_URL_TTL_SECONDS): Promise<string> {
    const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
    return this.presigner(this.client, command, expiresInSeconds);
  }

  markerFor(key: string): string {
    return s3Marker(this.bucket, key);
  }
}

// Instância padrão criada só no primeiro uso, pra que importar este módulo
// (em testes, ou no boot da API sem as credenciais AWS no .env) não quebre.
// O SDK lê AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY do ambiente sozinho.
export function createS3StorageFromEnv(env: NodeJS.ProcessEnv = process.env): S3StorageService {
  const bucket = env.S3_BUCKET;
  if (!bucket) {
    throw new Error("S3_BUCKET não configurado: defina S3_BUCKET (e as credenciais AWS_*) no .env.");
  }
  const client = new S3Client({ region: env.AWS_REGION || "sa-east-1" });
  return new S3StorageService(client, bucket);
}

let defaultStorage: StorageService | undefined;

export function getStorage(): StorageService {
  if (!defaultStorage) {
    defaultStorage = createS3StorageFromEnv();
  }
  return defaultStorage;
}

// Só pra testes: troca/zera a instância padrão.
export function setDefaultStorage(storage: StorageService | undefined) {
  defaultStorage = storage;
}

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/heic": "heic",
  "image/heif": "heif",
  "image/svg+xml": "svg",
};

export function extensionFor(contentType: string, fallback = "bin") {
  return EXTENSIONS[contentType.toLowerCase()] ?? fallback;
}

const MIME_BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  heic: "image/heic",
  heif: "image/heif",
};

// Melhor palpite de Content-Type a partir do nome do arquivo (o worker só
// recebe o tempFilePath; o mimetype original vem no job quando disponível).
export function contentTypeFromFileName(fileName: string | undefined, fallback = "image/jpeg") {
  const ext = fileName?.split(".").pop()?.toLowerCase();
  return (ext && MIME_BY_EXTENSION[ext]) || fallback;
}

export function fotoKey(ordemId: string, contentType: string) {
  return `ordens/${ordemId}/fotos/${randomUUID()}.${extensionFor(contentType, "jpg")}`;
}

export function assinaturaKey(ordemId: string, contentType: string) {
  return `ordens/${ordemId}/assinaturas/${randomUUID()}.${extensionFor(contentType, "png")}`;
}

export interface DecodedDataUrl {
  buffer: Buffer;
  contentType: string;
}

const DATA_URL_REGEX = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/;

export function isImageDataUrl(value: unknown): value is string {
  return typeof value === "string" && DATA_URL_REGEX.test(value.trim());
}

// Decodifica `data:image/png;base64,....` em Buffer + Content-Type.
export function decodeImageDataUrl(dataUrl: string): DecodedDataUrl {
  const match = DATA_URL_REGEX.exec(dataUrl.trim());
  if (!match) {
    throw new Error("Assinatura inválida: esperado um data URL 'data:image/...;base64,...'.");
  }
  const [, contentType, base64] = match;
  const buffer = Buffer.from(base64.replace(/\s/g, ""), "base64");
  if (buffer.length === 0) {
    throw new Error("Assinatura inválida: conteúdo base64 vazio.");
  }
  return { buffer, contentType: contentType.toLowerCase() };
}
