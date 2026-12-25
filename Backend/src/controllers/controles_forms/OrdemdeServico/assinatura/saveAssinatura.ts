import { Request, Response } from "express";
import { NotFoundError } from "../../../../errors/AppError";
import { AssinaturaService, assinaturaService } from "../../../../services/controles_forms/OrdemdeServico/assinatura/AssinaturaService";

// Rotas PATCH /assinatura/:id e GET /assinatura/:ordemId. A resposta continua
// sendo { assinatura: <url> } — agora uma URL pré-assinada do S3 para
// assinaturas novas, ou a URL do Cloudinary para as antigas.
export function makeAssinaturaController(service: AssinaturaService = assinaturaService) {
  return {
    // PATCH → criar/atualizar assinatura
    async atualizar(req: Request, res: Response) {
      try {
        const { id } = req.params; // ordemId da URL
        const { assinaturaBase64 } = req.body; // assinatura em base64

        if (!assinaturaBase64) {
          return res.status(400).json({ error: "Assinatura não fornecida" });
        }

        const assinatura = await service.salvar(id, assinaturaBase64);
        return res.json({ assinatura });
      } catch (error: any) {
        console.error("Erro ao atualizar assinatura:", error);
        return res.status(400).json({ error: error.message });
      }
    },

    // GET → buscar assinatura
    async buscar(req: Request, res: Response) {
      try {
        const { ordemId } = req.params;

        if (!ordemId) {
          return res.status(400).json({ error: "ID da ordem não fornecido" });
        }

        const assinatura = await service.buscar(ordemId);
        return res.json({ assinatura });
      } catch (error) {
        if (error instanceof NotFoundError) {
          return res.status(404).json({ error: "Ordem não encontrada" });
        }
        console.error("Erro ao buscar assinatura:", error);
        return res.status(500).json({ error: "Erro ao buscar assinatura" });
      }
    },
  };
}

export const AssinaturaController = makeAssinaturaController();
