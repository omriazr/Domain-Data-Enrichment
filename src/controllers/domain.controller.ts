import { Request, Response } from "express";
import * as domainService from "../services/domain.service";
import raw from "../middlewares/raw";

export const getDomain = raw(async (req: Request, res: Response) => {
  const url = req.query.url as string;
  const result = await domainService.getDomain(url);
  res.json(result);
});

export const postDomain = raw(async (req: Request, res: Response) => {
  const { url } = req.body;
  const result = await domainService.postDomain(url);
  res.json(result);
});
