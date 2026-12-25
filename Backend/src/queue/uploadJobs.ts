import { randomUUID } from "node:crypto";
import prismaClient from "../prisma";
import {
  contentTypeFromFileName,
  extensionFor,
  fotoKey,
  getStorage,
  StorageService,
} from "../storage/StorageService";

// Lógica dos jobs da fila 'upload-imagem', separada do uploadWorker.ts (que só
// sobe o Worker do BullMQ) pra poder testar com storage e banco fakes.
const agora = () => new Date().toLocaleTimeString();

export interface UploadFotoOSJob {
  ordemdeServico_id: string;
  tempFilePath: string;
  // Vêm do express-fileupload; opcionais porque jobs enfileirados antes
  // desta versão não têm esses campos.
  mimetype?: string;
  fileName?: string;
}

export interface UploadDemoJob {
  caminhoDoArquivo: string;
}

interface FotoRepositoryLike {
  create(args: { data: { url: string; storageKey: string; ordemdeServico_id: string } }): Promise<{ id: string }>;
}

export interface UploadJobDeps {
  storage?: () => StorageService;
  fotoRepository?: FotoRepositoryLike;
}

function resolveContentType(mimetype: string | undefined, fileName: string | undefined) {
  if (mimetype && mimetype.startsWith("image/")) return mimetype.toLowerCase();
  return contentTypeFromFileName(fileName);
}

// Job real: veio do fotoController.ts (upload de foto de uma OS de verdade).
// Sobe pro S3 e só então grava o registro no Postgres — se o worker cair
// entre as duas coisas, o job fica marcado como não concluído e o BullMQ
// tenta de novo (ver defaultJobOptions em uploadQueue.ts). No pior caso fica
// um objeto órfão no bucket, nunca um registro apontando pra arquivo inexistente.
export async function processarUploadFotoOS(
  job: { id?: string; data: UploadFotoOSJob },
  deps: UploadJobDeps = {},
) {
  const storage = (deps.storage ?? getStorage)();
  const fotoRepository = deps.fotoRepository ?? prismaClient.fotoOrdemServico;
  const { ordemdeServico_id, tempFilePath, mimetype, fileName } = job.data;
  console.log(`[${agora()}] [worker] peguei o job ${job.id}, subindo foto da OS ${ordemdeServico_id}...`);

  const contentType = resolveContentType(mimetype, fileName ?? tempFilePath);
  const { key } = await storage.upload(tempFilePath, fotoKey(ordemdeServico_id, contentType), contentType);

  const foto = await fotoRepository.create({
    data: {
      url: storage.markerFor(key),
      storageKey: key,
      ordemdeServico_id,
    },
  });

  console.log(`[${agora()}] [worker] foto salva no banco: ${foto.id} (${key})`);
  return foto;
}

// Job de demonstração: o que o "npm run queue:demo" dispara, só pra ver o
// mecanismo da fila funcionando isolado, sem tocar no banco real.
export async function processarUploadDemo(job: { id?: string; data: UploadDemoJob }, deps: UploadJobDeps = {}) {
  const storage = (deps.storage ?? getStorage)();
  console.log(`[${agora()}] [worker] peguei o job ${job.id}, subindo ${job.data.caminhoDoArquivo} pro S3...`);

  const contentType = contentTypeFromFileName(job.data.caminhoDoArquivo);
  const { key } = await storage.upload(
    job.data.caminhoDoArquivo,
    `exemplo-fila/${randomUUID()}.${extensionFor(contentType, "jpg")}`,
    contentType,
  );
  const url = await storage.getSignedUrl(key);

  console.log(`[${agora()}] [worker] pronto! URL (pré-assinada, expira em 1h): ${url}`);
  return key;
}
