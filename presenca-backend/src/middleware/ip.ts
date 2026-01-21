import { Response, NextFunction } from "express";
import { AuthRequest } from "../types/AuthRequest";
import { Config } from "../config";

export function validarIP(req: AuthRequest, res: Response, next: NextFunction): void {
  const forwarded = req.headers["x-forwarded-for"] as string | undefined;
  let ip = forwarded?.split(",")[0].trim()
    || req.socket.remoteAddress
    || req.ip
    || "";
  if (ip.startsWith("::ffff:")) ip = ip.replace("::ffff:", "");
  console.log("IP detectado:", ip);
  if (
    ip === Config.ipPublicoEmpresa ||
    ip.startsWith("192.168.") ||
    ip.startsWith("10.")
  ) {
    next();
  } else {
    res.status(403).json({ erro: "Fora da rede da empresa", ipDetectado: ip });
  }
}
