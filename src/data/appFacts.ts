import type { AppFact } from "@app-types/content";
import { UNKNOWN_VALUE } from "@app-types/content";

export const APP_FACTS: readonly AppFact[] = [
  {
    label: "App name",
    value: "Win Rummy",
    status: "platform-claim",
  },
  {
    label: "Platform",
    value: "Android (APK, direct install)",
    status: "platform-claim",
  },
  {
    label: "Access method",
    value: "External APK download, not listed on Google Play",
    status: "platform-claim",
  },
  {
    label: "Package ID",
    value: UNKNOWN_VALUE,
    status: "not-independently-verified",
  },
  {
    label: "Publisher",
    value: "WinRummy",
    status: "platform-claim",
    checkedAt: "2026-07-25",
  },
  {
    label: "Version",
    value: "1.0.0",
    status: "platform-claim",
    checkedAt: "2026-07-25",
  },
  {
    label: "File size",
    value: "35–53 MB",
    status: "platform-claim",
    checkedAt: "2026-07-25",
  },
  {
    label: "Android requirement",
    value: "3 GB RAM, 32 GB storage",
    status: "platform-claim",
    checkedAt: "2026-07-25",
  },
  {
    label: "Source domain",
    value: "winrummyindia.com",
    status: "verified",
    checkedAt: "2026-07-25",
  },
  {
    label: "Last checked",
    value: "2026-07-25",
    status: "verified",
    checkedAt: "2026-07-25",
  },
  {
    label: "Verification status",
    value: "Not independently verified beyond page metadata",
    status: "not-independently-verified",
    checkedAt: "2026-07-25",
  },
] as const;
