export type FactStatus =
  "verified" | "platform-claim" | "not-independently-verified" | "not-available";

export interface AppFact {
  readonly label: string;
  readonly value: string;
  readonly status: FactStatus;
  readonly sourceUrl?: string;
  readonly checkedAt?: `${number}-${number}-${number}`;
}

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

export interface Game {
  readonly slug: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
}

export interface Platform {
  readonly slug: string;
  readonly name: string;
  readonly category: string;
  readonly sourceDomain: string;
  readonly logoFile: string;
  /** Placeholder only — see PRE-LAUNCH ACTION REQUIRED note in src/data/platforms.ts. */
  readonly url: string;
}

export interface Source {
  readonly label: string;
  readonly url: string;
  readonly checkedAt: `${number}-${number}-${number}`;
  readonly note?: string;
}

export interface SafetyCheck {
  readonly title: string;
  readonly description: string;
}

export const UNKNOWN_VALUE = "Not independently verified" as const;
