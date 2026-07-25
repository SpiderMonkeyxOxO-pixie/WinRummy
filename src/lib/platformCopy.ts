interface CategoryCopy {
  readonly shortLabel: string;
  readonly kindPhrase: string;
  readonly whatIsIt: string;
}

const CATEGORY_COPY: Record<string, CategoryCopy> = {
  "Casino-style": {
    shortLabel: "Casino-Style",
    kindPhrase: "casino-style app",
    whatIsIt:
      "Casino-style apps typically bundle chance-based table and card games — such as roulette-style, blackjack-style or dice formats — where the outcome is set by the operator rather than player skill.",
  },
  Slots: {
    shortLabel: "Slots",
    kindPhrase: "slots app",
    whatIsIt:
      "Slots apps typically offer chance-based spinning-reel games with payout odds set by the operator, not the player.",
  },
  "Jackpot / instant game": {
    shortLabel: "Jackpot",
    kindPhrase: "jackpot app",
    whatIsIt:
      "Jackpot and instant-game apps typically offer fast, chance-based rounds — such as scratch-card or lucky-draw formats — with a randomised payout determined by the operator.",
  },
  "Card game (Rummy)": {
    shortLabel: "Rummy",
    kindPhrase: "rummy app",
    whatIsIt:
      "Rummy apps typically offer 13-card formats such as points rummy, pool rummy and deals rummy, usually alongside a free-practice mode.",
  },
  "Betting-style": {
    shortLabel: "Betting",
    kindPhrase: "betting-style app",
    whatIsIt:
      "Betting-style apps typically let users wager real money on the outcome of sporting or other events, priced by the operator's odds rather than the bettor's skill.",
  },
  Bingo: {
    shortLabel: "Bingo",
    kindPhrase: "bingo app",
    whatIsIt:
      "Bingo apps typically offer number-matching draw games where the outcome is randomised rather than skill-based.",
  },
  Mixed: {
    shortLabel: "Multi-Game",
    kindPhrase: "multi-game app",
    whatIsIt:
      "Platforms in this category typically bundle several formats — for example rummy alongside slots or casino-style games — under one app, so how each game is treated can vary by the specific title played rather than the platform as a whole.",
  },
  "Card & board game": {
    shortLabel: "Card & Board Game",
    kindPhrase: "card & board game app",
    whatIsIt:
      "These apps typically offer digital versions of games such as ludo alongside card formats. Whether a given title counts as a game of skill or a game of chance depends on its specific mechanics.",
  },
};

const DEFAULT_CATEGORY_COPY: CategoryCopy = {
  shortLabel: "Real-Money Gaming",
  kindPhrase: "app",
  whatIsIt:
    "This platform did not map cleanly to one of our standard categories, so treat any category label shown here as approximate.",
};

export interface PlatformCopy {
  readonly title: string;
  readonly description: string;
  readonly intro: string;
  readonly whatIsIt: string;
}

export function getPlatformCopy(name: string, category: string): PlatformCopy {
  const { shortLabel, kindPhrase, whatIsIt } = CATEGORY_COPY[category] ?? DEFAULT_CATEGORY_COPY;

  return {
    title: `${name}: ${shortLabel} App Info & APK Review`,
    description: `Independent, unverified info on ${name} (a ${kindPhrase}): identity facts, unresolved questions and safety checks before you install.`,
    intro: `${name} is listed here by name only, as a ${kindPhrase}. We have not created an account, made a deposit, installed the app, or independently confirmed the publisher, version, package identity or official download source for this platform.`,
    whatIsIt,
  };
}
