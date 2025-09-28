import * as domainDAO from "../dao/domain.dao";
import { analyzeDomain } from "../utils/analyzer";

export const getDomain = async (url: string) => {
  const domain = await domainDAO.findByUrl(url);

  if (!domain) {
    await domainDAO.create({ url, status: "onAnalysis" });
    return { domain: url, status: "onAnalysis" };
  }

  if (domain.status === "ready") return domain;
  return { domain: url, status: domain.status };
};

export const postDomain = async (url: string) => {
  let domain = await domainDAO.findByUrl(url);

  if (!domain) {
    domain = await domainDAO.create({ url, status: "onAnalysis" });
    const data = await analyzeDomain(url);
    await domainDAO.update(url, data);
    return { domain: url, status: "onAnalysis" };
  }

  if (domain.status === "ready") return domain;
  if (domain.status === "onAnalysis") return { domain: url, status: "onAnalysis" };

  return domain;
};
