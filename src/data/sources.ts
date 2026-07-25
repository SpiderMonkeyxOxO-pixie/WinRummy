import type { Source } from "@app-types/content";

export const SITE_SOURCES: readonly Source[] = [
  {
    label: "Reviewed Win Rummy app listing and promotional pages",
    url: "https://example.com/",
    checkedAt: "2026-07-25",
    note: "Platform-claim source. Replace with the real reviewed URL before launch.",
  },
  {
    label:
      "Ministry of Electronics and Information Technology (MeitY) — online gaming rules",
    url: "https://www.meity.gov.in/",
    checkedAt: "2026-07-25",
    note: "Public regulatory reference for India online gaming information.",
  },
  {
    label: "Press Information Bureau (PIB) — public policy releases",
    url: "https://pib.gov.in/",
    checkedAt: "2026-07-25",
    note: "Public source for official government statements referenced on legal-information pages.",
  },
];
