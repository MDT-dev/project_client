import { Request, Response, Router } from "express";
import { AuthService } from "./auth.service";
import { LoginDto, ResetRequestDto, ResetPasswordDto } from "./auth.types";

const router = Router();

router.post("/login", async (req: Request, res: Response) => {
  try {
    const token = await AuthService.login((req.body as LoginDto).email, (req.body as LoginDto).senha);
    res.json({ token });
  } catch (e: unknown) {
    if (e instanceof Error) {
      res.status(401).json({ erro: e.message });
    } else {
      res.status(500).json({ erro: "Erro desconhecido" });
    }
  }
});

router.post("/reset-request", async (req: Request, res: Response) => {
  try {
    await AuthService.resetRequest((req.body as ResetRequestDto).email);
    res.json({ ok: true });
  } catch (e: unknown) {
    if (e instanceof Error) {
      res.status(401).json({ erro: e.message });
    } else {
      res.status(500).json({ erro: "Erro desconhecido" });
    }
  }
});

router.post("/reset-password", async (req: Request, res: Response) => {
  try {
    const { token, novaSenha } = req.body as ResetPasswordDto;
    await AuthService.resetPassword(token, novaSenha);
    res.json({ ok: true });
  } catch (e: unknown) {
    if (e instanceof Error) {
      res.status(401).json({ erro: e.message });
    } else {
      res.status(500).json({ erro: "Erro desconhecido" });
    }
  }
});

// Rota de registro
router.post("/register", async (req: Request, res: Response) => {
  try {
    const { nome, email, senha } = req.body as { nome: string; email: string; senha: string };
    await AuthService.register(nome, email, senha);
    res.json({ ok: true });
  } catch (e: unknown) {
    if (e instanceof Error) res.status(400).json({ erro: e.message });
    else res.status(500).json({ erro: "Erro desconhecido" });
  }
});


export default router;
