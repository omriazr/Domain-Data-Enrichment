import express from "express";
import domainRoutes from "./routes/domain.routes";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandlers";
import { connectDB } from "./dao/mongo";
import { startScheduler } from "./services/scheduler.service";
import { applySecurityMiddlewares } from "./middlewares/security";
import { config } from "./config/config";
import { startDomainWorker } from "./services/queue.service";

(async () => {
  await connectDB();
  startDomainWorker();
  startScheduler();

  const app = express();
  app.use(express.json());

  // Security middlewares
  applySecurityMiddlewares(app);

  app.use("/domain", domainRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  app.listen(config.port, () => console.log(`Server running on http://localhost:${config.port}`));
})();
