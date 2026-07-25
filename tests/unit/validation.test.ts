import { describe, expect, it } from "vitest";
import { validateApkConfig, ApkConfigError } from "@lib/validation";
import type { ApkConfig } from "@app-types/apk";

const baseConfig: ApkConfig = {
  url: "https://example.com/downloads/win-rummy-latest.apk",
  host: "example.com",
  buttonLabel: "Visit APK Download Source",
  linkType: "external",
  verificationStatus: "not-independently-verified",
  lastChecked: "2026-07-25",
  fileFormat: "Android APK",
  isAffiliate: false,
};

describe("validateApkConfig", () => {
  it("accepts a valid non-affiliate config", () => {
    expect(() => validateApkConfig(baseConfig)).not.toThrow();
  });

  it("accepts a valid affiliate config", () => {
    expect(() =>
      validateApkConfig({
        ...baseConfig,
        linkType: "affiliate",
        isAffiliate: true,
      }),
    ).not.toThrow();
  });

  it("rejects a missing URL", () => {
    expect(() => validateApkConfig({ ...baseConfig, url: "" })).toThrow(ApkConfigError);
  });

  it("rejects a REPLACE_WITH placeholder URL", () => {
    expect(() =>
      validateApkConfig({ ...baseConfig, url: "REPLACE_WITH_REAL_APK_URL" }),
    ).toThrow(ApkConfigError);
  });

  it("rejects a non-HTTPS URL", () => {
    expect(() =>
      validateApkConfig({ ...baseConfig, url: "http://example.com/app.apk" }),
    ).toThrow(ApkConfigError);
  });

  it("rejects a missing host", () => {
    expect(() => validateApkConfig({ ...baseConfig, host: "" })).toThrow(ApkConfigError);
  });

  it("rejects an invalid date", () => {
    expect(() => validateApkConfig({ ...baseConfig, lastChecked: "2026-13-40" })).toThrow(
      ApkConfigError,
    );
  });

  it("rejects isAffiliate true with linkType external", () => {
    expect(() =>
      validateApkConfig({ ...baseConfig, isAffiliate: true, linkType: "external" }),
    ).toThrow(ApkConfigError);
  });

  it("rejects linkType affiliate with isAffiliate false", () => {
    expect(() =>
      validateApkConfig({ ...baseConfig, isAffiliate: false, linkType: "affiliate" }),
    ).toThrow(ApkConfigError);
  });
});
