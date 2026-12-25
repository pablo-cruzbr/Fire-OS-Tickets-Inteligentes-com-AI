import { Request, Response } from "express";
import { TimeOrdemdeServicoService } from "../../../../services/controles_forms/OrdemdeServico/time/TimeOrdemdeServicoService";
import { withSignedAssinaturaUrls } from "../../../../storage/storageUrls";

export class TimeOrdemdeServicoController {
  async iniciar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: "ID da ordem é obrigatório." });

      const ordem = await TimeOrdemdeServicoService.iniciarOrdem(id);
      return res.json(await withSignedAssinaturaUrls(ordem));
    } catch (error: any) {
      console.error("Erro ao iniciar OS:", error.message);
      const status = error.message.includes("não encontrada") ? 404 : 400;
      return res.status(status).json({ error: error.message });
    }
  }

  async concluir(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: "ID da ordem é obrigatório." });

      const ordem = await TimeOrdemdeServicoService.concluirOrdem(id);
      return res.json(await withSignedAssinaturaUrls(ordem));
    } catch (error: any) {
      console.error("Erro ao concluir OS:", error.message);
      const status = error.message.includes("não encontrada") ? 404 : 400;
      return res.status(status).json({ error: error.message });
    }
  }

  async pausar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: "ID da ordem é obrigatório." });

      const ordem = await TimeOrdemdeServicoService.pausarOrdem(id);
      return res.json(await withSignedAssinaturaUrls(ordem));
    } catch (error: any) {
      console.error("Erro ao pausar OS:", error.message);
      const status = error.message.includes("não pode ser pausada") ? 400 : 500;
      return res.status(status).json({ error: error.message });
    }
  }

  async retomar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: "ID da ordem é obrigatório." });

      const ordem = await TimeOrdemdeServicoService.retomarOrdem(id);
      return res.json(await withSignedAssinaturaUrls(ordem));
    } catch (error: any) {
      console.error("Erro ao retomar OS:", error.message);
      const status = error.message.includes("não pode ser retomada") ? 400 : 500;
      return res.status(status).json({ error: error.message });
    }
  }

  async atualizarTempo(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { startedAt, endedAt } = req.body;
      if (!id) return res.status(400).json({ error: "ID da ordem é obrigatório." });

      const parsedStartedAt = startedAt ? new Date(startedAt) : undefined;
      const parsedEndedAt = endedAt ? new Date(endedAt) : undefined;

      const ordem = await TimeOrdemdeServicoService.atualizarTempo({
        ordemId: id,
        startedAt: parsedStartedAt,
        endedAt: parsedEndedAt,
      });

      return res.json(await withSignedAssinaturaUrls(ordem));
    } catch (error: any) {
      console.error("Erro ao atualizar tempo:", error.message);
      return res.status(500).json({ error: error.message });
    }
  }

 // Dentro do seu TimeOrdemdeServicoController.ts

async lerTempo(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID da ordem é obrigatório." });

    // Chamada direta ao objeto Service
    const tempo = await TimeOrdemdeServicoService.lerTempo(id);

    // DEBUG: Adicione este log para ver no terminal se o banco está devolvendo os dados
    console.log(`⏱️ Dados de tempo da OS ${id}:`, tempo);

    // Retorna exatamente o que o Frontend precisa para o modal
    return res.json({
      startedAt: tempo?.startedAt || null,
      endedAt: tempo?.endedAt || null,
      duracao: tempo?.duracao || 0
    });
  } catch (error: any) {
    console.error("❌ Erro no Controller lerTempo:", error.message);
    return res.status(500).json({ error: error.message });
  }
}
}