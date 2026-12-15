import express from "express";
import cors from "cors";
import morgan from "morgan";
import  {env}  from "./config/env.js";
import { connectDatabase } from "./config/database.js";
import { logger } from "./config/logger.js";
import { router } from "./routes/index.js";
import { ensureDefaultAdmin } from "./controllers/authController.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "IEBS_back_end" });
});

app.use("/api", router);

async function bootstrap(): Promise<void> {
  await connectDatabase();
  await ensureDefaultAdmin();

  app.listen(env.port, () => {
    logger.info(`Servidor IEBS rodando em http://localhost:${env.port}`);
  });
}

bootstrap();