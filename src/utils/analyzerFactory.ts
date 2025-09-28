import { VirusTotalAnalyzer } from "./sources/VirusTotalAnalyzer";
import { WhoisAnalyzer } from "./sources/WhoisAnalyzer";
import { ViewDnsAnalyzer } from "./sources/ViewDnsAnalyzer";

export type SourceType = "VirusTotal" | "Whois" | "ViewDns";

export interface IAnalyzer {
  analyze(url: string): Promise<any>;
}

export class AnalyzerFactory {
  static create(source: SourceType): IAnalyzer {
    switch (source) {
      case "VirusTotal":
        return new VirusTotalAnalyzer();
      case "Whois":
        return new WhoisAnalyzer();
      case "ViewDns":
        return new ViewDnsAnalyzer();
      default:
        throw new Error(`Unknown source type: ${source}`);
    }
  }
}
