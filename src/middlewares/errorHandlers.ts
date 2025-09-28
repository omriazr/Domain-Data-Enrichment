import { Request, Response, NextFunction } from "express";
import { logger } from "../utils/logger";
import mongoose from "mongoose";

export function notFoundHandler(req: Request, res: Response, next: NextFunction) {
  logger.warn(`Route not found: ${req.originalUrl}`);
  res.status(404).json({ error: "Route not found" });
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  logger.error(`${err.message || err}`);

  if (err.isAxiosError) {
    return res.status(502).json({ error: "External API Error", details: err.message });
  }

  if (err instanceof mongoose.Error.ValidationError) {
  return res.status(400).json({ error: "Validation Error", details: err.message });
  }

  res.status(500).json({ error: "Internal Server Error", details: err.message });
}
