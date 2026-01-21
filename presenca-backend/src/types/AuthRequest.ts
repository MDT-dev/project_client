import { Request } from "express";

export interface AuthRequest extends Request {
  funcionarioId?: number;
  funcionarioRole?: string;
}
