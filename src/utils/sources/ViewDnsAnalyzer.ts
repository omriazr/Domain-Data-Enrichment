import axios from "axios";
import { IAnalyzer } from "../analyzerFactory";
import { config } from "../../config/config";

export class ViewDnsAnalyzer implements IAnalyzer {
  async analyze(url: string) {
    if (!config.vdApiKey) return null;

    try {
      const resp = await axios.get(
        `https://api.viewdns.info/dnsrecord/?domain=${url}&apikey=${config.vdApiKey}&output=json`
      );
      return resp.data;
    } catch (err) {
      console.error("ViewDNS error:", err);
      return null;
    }
  }
}
