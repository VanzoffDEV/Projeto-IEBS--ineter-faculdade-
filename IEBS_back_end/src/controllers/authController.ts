import type { Request, Response } from "express";
import { validationResult } from "express-validator";
import { AdminUser } from "../models/AdminUser.js";
import  {env}  from "../config/env.js";
import { hashPassword, signToken, verifyPassword } from "../utils/authToken.js";
import type { AuthenticatedRequest } from "../middlewares/authMiddleware.js";

export async function ensureDefaultAdmin(): Promise<void> {
  const email = env.adminEmail.toLowerCase();
  const exists = await AdminUser.findOne({ email });

  if (!exists) {
    await AdminUser.create({
      name: "Administrador IEBS",
      email,
      passwordHash: hashPassword(env.adminPassword),
      role: "admin",
    });
  } else if (!verifyPassword(env.adminPassword, exists.passwordHash)) {
    exists.passwordHash = hashPassword(env.adminPassword);
    await exists.save();
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: "Dados inválidos.", errors: errors.array() });
    return;
  }

  const { email, password } = req.body as { email: string; password: string };
  const user = await AdminUser.findOne({ email: email.trim().toLowerCase() });

  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ message: "E-mail ou senha incorretos." });
    return;
  }

  const token = signToken({
    sub: String(user._id),
    email: user.email,
    role: user.role,
  });

  res.status(200).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

export function me(req: AuthenticatedRequest, res: Response): void {
  res.status(200).json({ user: req.user });
}