export type ApkLinkType = "external" | "affiliate";

export type VerificationStatus =
  "verified" | "partially-verified" | "not-independently-verified" | "needs-rechecking";

export interface ApkConfig {
  readonly url: string;
  readonly host: string;
  readonly buttonLabel: string;
  readonly linkType: ApkLinkType;
  readonly verificationStatus: VerificationStatus;
  readonly lastChecked: `${number}-${number}-${number}`;
  readonly fileFormat: "Android APK";
  readonly isAffiliate: boolean;
}
