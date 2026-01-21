import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { Config } from "../../config";

const prisma = new PrismaClient();

export class AuthService {
  static async login(email: string, senha: string): Promise<string> {
    const user = await prisma.funcionario.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(senha, user.senha))) {
      throw new Error("Credenciais inválidas");
    }
    return jwt.sign({ id: user.id }, Config.jwtSecret, { expiresIn: "1d" });
  }

  static async resetRequest(email: string): Promise<void> {
    const user = await prisma.funcionario.findUnique({ where: { email } });
    if (!user) throw new Error("Funcionário não encontrado");
    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = await bcrypt.hash(token, 10);
    const expireAt = new Date(Date.now() + 3600000); // 1h
    await prisma.resetToken.create({
      data: { tokenHash, expireAt, funcionarioId: user.id },
    });
    console.log("ENVIAR EMAIL COM TOKEN:", token);
  }

  static async resetPassword(token: string, novaSenha: string): Promise<void> {
    const tokens = await prisma.resetToken.findMany({
      where: { expireAt: { gt: new Date() } },
    });
    const valid = tokens.find((t) => bcrypt.compareSync(token, t.tokenHash));
    if (!valid) throw new Error("Token inválido");
    const senhaHash = await bcrypt.hash(novaSenha, 10);
    await prisma.funcionario.update({
      where: { id: valid.funcionarioId },
      data: { senha: senhaHash },
    });
    await prisma.resetToken.deleteMany({
      where: { funcionarioId: valid.funcionarioId },
    });
  }

  static async register(
    nome: string,
    email: string,
    senha: string
  ): Promise<void> {
    const existing = await prisma.funcionario.findUnique({ where: { email } });
    if (existing) throw new Error("Email já cadastrado");
    const senhaHash = await bcrypt.hash(senha, 10);
    await prisma.funcionario.create({
      data: { nome, email, senha: senhaHash },
    });
  }
}
