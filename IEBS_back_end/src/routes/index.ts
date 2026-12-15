import { Router } from "express";
import { body } from "express-validator";
import { login, me } from "../controllers/authController.js";
import { ensureAdmin } from "../middlewares/authMiddleware.js";
import {
  createAgenda,
  createCulto,
  createLeitura,
  deleteAgenda,
  deleteCulto,
  deleteLeitura,
  listAgenda,
  listCultos,
  listLeituras,
} from "../controllers/adminController.js";

export const router = Router();

// Autenticação
router.post(
  "/auth/login",
  [
    body("email").isEmail().withMessage("E-mail inválido."),
    body("password").isString().notEmpty().withMessage("Senha obrigatória."),
  ],
  login
);
router.get("/auth/me", ensureAdmin, me);

// Rotas Públicas (leitura)
router.get("/agenda", listAgenda);
router.get("/cultos", listCultos);
router.get("/leitura", listLeituras);

// Rotas Protegidas do Admin
router.post("/admin/agenda", ensureAdmin, createAgenda);
router.delete("/admin/agenda/:id", ensureAdmin, deleteAgenda);

router.post("/admin/cultos", ensureAdmin, createCulto);
router.delete("/admin/cultos/:id", ensureAdmin, deleteCulto);

router.post("/admin/leitura", ensureAdmin, createLeitura);
router.delete("/admin/leitura/:id", ensureAdmin, deleteLeitura);