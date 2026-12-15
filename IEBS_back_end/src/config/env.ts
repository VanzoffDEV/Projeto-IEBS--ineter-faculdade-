import "dotenv/config";

export const env = {
  port: Number(process.env.PORT) || 3333,
  mongoUri: process.env.MONGO_URI || "",
  tokenSecret: process.env.TOKEN_SECRET || "iebs_chave_secreta_2026",
  adminEmail: process.env.ADMIN_EMAIL || "admin@iebs.com.br",
  adminPassword: process.env.ADMIN_PASSWORD || "123456",
};