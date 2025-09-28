import { AnalyzerFactory, SourceType } from "./analyzerFactory";

const sources: SourceType[] = ["VirusTotal", "Whois", "ViewDns"];

export const analyzeDomain = async (url: string) => {
  const results: any = {};

  await Promise.all(
    sources.map(async (source) => {
      const analyzer = AnalyzerFactory.create(source);
      try {
        results[source] = await analyzer.analyze(url);
      } catch (err) {
        results[source] = null;
      }
    })
  );

  return {
    vtData: results["VirusTotal"],
    whoisData: results["Whois"],
    vdData: results["ViewDns"],
    status: "ready" as const,
    lastScannedAt: new Date(),
  };
};
