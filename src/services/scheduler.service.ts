import cron from "node-cron";
import * as domainDAO from "../dao/domain.dao";
import { enqueueDomain } from "./queue.service";

export const startScheduler = () => {
  cron.schedule("* * * * *", async () => {
    console.log("Scheduler running...");
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    const domains = await domainDAO.findDomainsOlderThan(monthAgo);
    for (const domain of domains) {
      enqueueDomain(domain.url);
    }
  });
};
