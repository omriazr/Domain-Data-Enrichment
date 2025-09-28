import whois from "whois-json";
import { IAnalyzer } from "../analyzerFactory";

export class WhoisAnalyzer implements IAnalyzer {
  async analyze(url: string) {
    try {
      return await whois(url);
    } catch (err) {
      console.error("Whois error:", err);
      return null;
    }
  }
}
