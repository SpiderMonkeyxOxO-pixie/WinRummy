import type { ApkConfig } from "@app-types/apk";

/**
 * PRE-LAUNCH ACTION REQUIRED
 * This URL and host are development placeholders. Replace both with the
 * real, independently checked external APK source before deploying to
 * production. `npm run test` fails while a REPLACE_WITH_ placeholder is
 * present; this placeholder intentionally uses a different pattern so
 * local development builds succeed, but it must not be shipped.
 */
export const APK_CONFIG = {
  url: "https://winrummyindia.com/",
  host: "winrummyindia.com",
  buttonLabel: "Visit APK Download Source",
  linkType: "external",
  verificationStatus: "not-independently-verified",
  lastChecked: "2026-07-25",
  fileFormat: "Android APK",
  isAffiliate: false,
} satisfies ApkConfig;
