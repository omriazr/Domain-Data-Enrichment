import axios from "axios";
import { IAnalyzer } from "../analyzerFactory";
import { config } from "../../config/config";

export class VirusTotalAnalyzer implements IAnalyzer {
  async analyze(url: string) {
    if (!config.vtApiKey) return null;
    try {
      const resp = await axios.get(`https://www.virustotal.com/api/v3/domains/${url}`, {
        headers: { "x-apikey": config.vtApiKey },
      });
      return resp.data;
    } catch (err) {
      console.error("VT error:", err);
      return null;
    }
  }
}
