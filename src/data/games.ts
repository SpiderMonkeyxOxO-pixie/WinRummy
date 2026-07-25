import type { Game } from "@app-types/content";

export const LISTED_GAMES: readonly Game[] = [
  {
    slug: "rummy",
    name: "Rummy",
    category: "Card game",
    description:
      "Classic 13-card rummy variants are the platform's primary listed category, based on the app's own promotional material.",
  },
  {
    slug: "ludo",
    name: "Ludo",
    category: "Board game",
    description:
      "A digital version of the traditional board game, listed alongside the platform's card-game offerings.",
  },
  {
    slug: "poker",
    name: "Poker",
    category: "Card game",
    description:
      "Poker-style card game variants are listed on the platform according to its own descriptions.",
  },
  {
    slug: "andar-bahar",
    name: "Andar Bahar",
    category: "Card game",
    description:
      "A traditional Indian card game format that the platform lists as part of its catalogue.",
  },
  {
    slug: "crash-style-games",
    name: "Crash-style games",
    category: "Casual / instant game",
    description:
      "Fast-round, multiplier-style games are listed in some versions of the platform's catalogue.",
  },
  {
    slug: "other-listed-games",
    name: "Other listed games",
    category: "Mixed",
    description:
      "The platform lists additional casual and card-based titles that may change between app versions without notice.",
  },
];
