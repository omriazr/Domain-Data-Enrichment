import { Request, Response, NextFunction, RequestHandler } from "express";

export default function raw(fn: RequestHandler) {
  return async function (req: Request, res: Response, next: NextFunction) {
    try {
      await fn(req, res, next);
    } catch (err) {
      next(err);
    }
  };
}
