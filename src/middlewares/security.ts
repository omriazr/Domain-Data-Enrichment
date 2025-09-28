import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import { Request, Response, NextFunction } from "express";

export const applySecurityMiddlewares = (app: any) => {
  app.use(helmet());
  app.use(mongoSanitize());
};
