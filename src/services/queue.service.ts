import { analyzeDomain } from "../utils/analyzer";
import * as domainDAO from "../dao/domain.dao";

const queue: string[] = [];
let isProcessing = false;

export const enqueueDomain = (url: string) => {
  queue.push(url);
  processQueue();
};

const processQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;
  while (queue.length > 0) {
    const url = queue.shift()!;
    console.log(`Re-analyzing: ${url}`);
    await domainDAO.update(url, { status: "onAnalysis" });
    const data = await analyzeDomain(url);
    await domainDAO.update(url, data);
  }
  isProcessing = false;
};

export const startDomainWorker = () => {
  processQueue();
};
