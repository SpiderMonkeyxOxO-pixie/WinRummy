import type { ApkConfig } from "@app-types/apk";
import { isValidIsoDate } from "@lib/dates";

export class ApkConfigError extends Error {
  public override readonly name = "ApkConfigError";
}

export function validateApkConfig(config: ApkConfig): void {
  if (!config.url || config.url.trim().length === 0) {
    throw new ApkConfigError("APK URL is missing.");
  }

  if (config.url.includes("REPLACE_WITH")) {
    throw new ApkConfigError("APK URL still contains a REPLACE_WITH placeholder.");
  }

  if (!config.url.startsWith("https://")) {
    throw new ApkConfigError("APK URL must use HTTPS.");
  }

  if (!config.host || config.host.trim().length === 0) {
    throw new ApkConfigError("APK external host is missing.");
  }

  if (!isValidIsoDate(config.lastChecked)) {
    throw new ApkConfigError(`APK lastChecked date is invalid: ${config.lastChecked}`);
  }

  if (config.isAffiliate && config.linkType !== "affiliate") {
    throw new ApkConfigError("isAffiliate is true but linkType is not 'affiliate'.");
  }

  if (!config.isAffiliate && config.linkType === "affiliate") {
    throw new ApkConfigError("linkType is 'affiliate' but isAffiliate is false.");
  }
}
