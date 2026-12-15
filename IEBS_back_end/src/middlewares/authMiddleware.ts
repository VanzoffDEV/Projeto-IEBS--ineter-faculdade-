import type { NextFunction, Request, Response } from "express";
import { verifyToken, type TokenPayload } from "../utils/authToken.js";

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export function ensureAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Token não fornecido." });
    return;
  }

  const token = authHeader.slice(7).trim();
  const decoded = verifyToken(token);

  if (!decoded || decoded.role !== "admin") {
    res.status(401).json({ message: "Token inválido ou expirado." });
    return;
  }

  req.user = decoded;
  next();
}