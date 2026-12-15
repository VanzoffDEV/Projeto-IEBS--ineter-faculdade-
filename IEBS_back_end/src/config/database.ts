import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "./logger.js";

const config = env;

export async function connectDatabase(): Promise<void> {
  const uri = (config as { mongoUri?: string }).mongoUri;

  if (!uri || typeof uri !== "string") {
    logger.error("MONGO_URI não definida ou inválida no arquivo .env.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    logger.info("Conectado ao MongoDB com sucesso.");
  } catch (error) {
    logger.error(`Erro ao conectar ao MongoDB: ${String(error)}`);
    process.exit(1);
  }
}