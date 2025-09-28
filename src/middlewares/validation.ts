import { Request, Response, NextFunction } from "express";

export const validateInput = (req: Request, res: Response, next: NextFunction) => {
  const { url } = req.body;
  if (typeof url !== "string" || !url.match(/^[a-zA-Z0-9\.\-]+$/)) {
    return res.status(400).json({ error: "Invalid domain format" });
  }
  next();
};