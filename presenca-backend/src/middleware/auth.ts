import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../types/AuthRequest";
import { Config } from "../config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function autenticar(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ erro: "Token não enviado" });
    return;
  }

  const token = header.slice(7);
  try {
    const decoded = jwt.verify(token, Config.jwtSecret) as { id: number };
    req.funcionarioId = decoded.id;

    const user = await prisma.funcionario.findUnique({
      where: { id: decoded.id },
      select: { role: true },
    });
    req.funcionarioRole = user?.role;
    next();
  } catch {
    res.status(401).json({ erro: "Token inválido" });
  }
}
