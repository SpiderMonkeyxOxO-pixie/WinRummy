import type { ApkConfig } from "@app-types/apk";

/**
 * Self-hosted APK: the file lives in `public/downloads/` and is served
 * from this same domain, so `url`/`host` point at winrummyindia.com
 * itself rather than a third-party source.
 */
export const APK_CONFIG = {
  url: "https://winrummyindia.com/downloads/winrummy_8JT9D83WCC3.apk",
  host: "winrummyindia.com",
  buttonLabel: "Visit APK Download Source",
  linkType: "external",
  verificationStatus: "not-independently-verified",
  lastChecked: "2026-07-29",
  fileFormat: "Android APK",
  isAffiliate: false,
} satisfies ApkConfig;
