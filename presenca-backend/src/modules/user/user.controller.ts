import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Reset senha padrão por id
export async function resetSenhaPadrao(req: Request<{ id: string }>, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const hash = await bcrypt.hash("123456", 10);
  await prisma.funcionario.update({ where: { id }, data: { senha: hash } });
  res.json({ ok: true });
}

// Promover usuário para admin
export async function promoteAdmin(req: Request<{ id: string }>, res: Response): Promise<void> {
  const id = Number(req.params.id);
  await prisma.funcionario.update({ where: { id }, data: { role: "ADMIN" } });
  res.json({ ok: true });
}
