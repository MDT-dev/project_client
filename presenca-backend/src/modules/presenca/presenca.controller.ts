import { Router, Response } from "express";
import { PresencaService } from "./presenca.service";
import { AuthRequest } from "../../types/AuthRequest";

const router = Router();

router.post("/", async (req: AuthRequest, res: Response) => {
  const { tipo, justificativa } = req.body;
  const ip = req.ip!;
  const result = await PresencaService.marcar(req.funcionarioId!, tipo, ip, justificativa);
  res.json(result);
});

router.get("/me/:mes", async (req: AuthRequest, res: Response) => {
  const mes = parseInt(req.params.mes);
  const dados = await PresencaService.relatorioFuncionario(req.funcionarioId!, mes);
  res.json(dados);
});

export default router;
