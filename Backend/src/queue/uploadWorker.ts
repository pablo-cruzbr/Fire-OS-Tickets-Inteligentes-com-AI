import "dotenv/config";
import { Worker } from "bullmq";
import { processarUploadDemo, processarUploadFotoOS } from "./uploadJobs";

// O worker roda separado da API (processo próprio, veja o script "worker"
// no package.json). Ele fica escutando a fila 'upload-imagem' e processa
// um job por vez, no tempo dele — sem travar nenhuma requisição HTTP.
// A lógica de cada job (upload pro S3 + registro no banco) mora em uploadJobs.ts.
const worker = new Worker(
  "upload-imagem",
  async (job) => {
    if (job.name === "upload-foto-os") {
      return processarUploadFotoOS(job);
    }
    return processarUploadDemo(job);
  },
  { connection: { url: process.env.REDIS_URL } }
);

worker.on("completed", (job) => {
  console.log(`[worker] job ${job.id} concluído.`);
});

worker.on("failed", (job, err) => {
  console.error(`[worker] job ${job?.id} falhou:`, err.message);
});

console.log("Worker rodando, esperando jobs na fila 'upload-imagem'... (Ctrl+C pra parar)");
