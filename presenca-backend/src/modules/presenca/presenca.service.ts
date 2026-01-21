import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class PresencaService {
  static async marcar(funcionarioId: number, tipo: string, ip: string, justificativa?: string) {
    return prisma.presenca.create({
      data: { funcionarioId, tipo, ip, justificativa },
    });
  }

  static async relatorioFuncionario(funcionarioId: number, mes: number) {
    const ano = new Date().getFullYear();
    return prisma.presenca.findMany({
      where: { funcionarioId, dataHora: { gte: new Date(ano, mes - 1, 1), lte: new Date(ano, mes, 0) } },
      orderBy: { dataHora: "asc" },
    });
  }
}
