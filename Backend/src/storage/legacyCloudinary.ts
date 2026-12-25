import { v2 as cloudinary } from "cloudinary";

// O Cloudinary ficou só pra arquivos LEGADOS (fotos/assinaturas enviadas antes
// da migração pro S3). Leitura não precisa de nada — são URLs públicas
// completas no banco. Só o delete de uma foto antiga ainda chama a API deles,
// por isso as variáveis CLOUDINARY_* continuam no .env.
let configured = false;

function ensureConfigured() {
  if (configured) return;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET,
  });
  configured = true;
}

// Mesma regra que o fotoController usava: as fotos antigas foram enviadas
// com folder "ordens_servico", então o public_id é "ordens_servico/<nome sem extensão>".
export function legacyFotoPublicId(url: string) {
  const urlParts = url.split("/");
  const fileName = urlParts[urlParts.length - 1];
  return "ordens_servico/" + fileName.split(".")[0];
}

export async function destroyLegacyCloudinaryFile(publicId: string) {
  ensureConfigured();
  await cloudinary.uploader.destroy(publicId);
}
