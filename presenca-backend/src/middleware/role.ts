import { Response, NextFunction } from "express";
import { AuthRequest } from "../types/AuthRequest";

export function adminOnly(req: AuthRequest, res: Response, next: NextFunction): void {
  if (req.funcionarioRole === "ADMIN") next();
  else res.status(403).json({ erro: "Somente admins" });
}
