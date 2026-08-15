import type { Platform } from "@app-types/content";

/**
 * Other real-money gaming platforms referenced by name only. We have not
 * independently verified publisher, package, or source-domain details for
 * any entry here — see the per-platform page for what remains unresolved.
 *
 * PRE-LAUNCH ACTION REQUIRED
 * `url` on every entry below is a development placeholder (`example.com`),
 * matching the pattern used by `APK_CONFIG` in `src/config/apk.ts`. These are
 * NOT real destination URLs and must not be replaced with third-party
 * referral/affiliate links for platforms that have not been independently
 * verified. Only replace a given `url` once that platform's publisher,
 * package identity and official source have actually been confirmed.
 */
export const PLATFORMS: readonly Platform[] = [
  { slug: "101z", name: "101z", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "101z.webp", url: "https://101z19.com/?code=398FMU1E4UC&t=1781948650" },
  { slug: "567-slots", name: "567 Slots", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "567-slots.webp", url: "https://join567slots.cc/?code=9UXNF2XJ68V&t=1781948821" },
  { slug: "777-game", name: "777 Game", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "777-game.webp", url: "https://www.777game2.com/?code=H53WZ731GKT&t=1781948890www.777game7.com" },
  { slug: "789-jackpot", name: "789 Jackpot", category: "Jackpot / instant game", sourceDomain: "winrummyindia.com", logoFile: "789-jackpot.webp", url: "https://join789jackpots.cc/?code=VJJL7DL96SG&t=1781948943" },
  { slug: "abc-rummy", name: "ABC Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "abc-rummy.webp", url: "https://www.11abcrummy.com/?code=6X4TN4LWGST&t=1781949033" },
  { slug: "bet213", name: "Bet213", category: "Betting-style", sourceDomain: "winrummyindia.com", logoFile: "bet213.webp", url: "https://www.bet213app.com/?code=2QTMHNTC4J9&t=1781949147" },
  { slug: "bingo101", name: "Bingo101", category: "Bingo", sourceDomain: "winrummyindia.com", logoFile: "bingo101.webp", url: "https://bingo101.info/?code=3WFYXGESSL8&t=1781949273" },
  { slug: "boss-rummy", name: "Boss Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "boss-rummy.webp", url: "https://www.bossrummyv.com/?code=9HF54MYMV8X&t=1781969528" },
  { slug: "club-inr", name: "Club INR", category: "Mixed", sourceDomain: "winrummyindia.com", logoFile: "club-inr.webp", url: "https://clubinr2.top/?code=WZJ9KYQMY2X&t=1781949863" },
  // "dhan-game" removed in Phase 3 Wave 2 (see phase3/WINRUMMYINDIA_COM_WAVE1_IMPLEMENTATION.md):
  // confirmed zero-equity entity-trespass conflict against DhanGame.co, the assigned
  // specialist. Distinct from the other unassigned-brand entries below, which remain
  // pending a separate, still-open business decision (phase3/BUSINESS_DECISIONS_PENDING.md #5).
  { slug: "game-rummy", name: "Game Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "game-rummy.webp", url: "https://gamerummyq.com/?code=GAF5Y5CUMVU&t=1781950990" },
  { slug: "gogo-rummy", name: "GoGo Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "gogo-rummy.webp", url: "https://www.gogorummy30.com/?code=V4U7LU1TUDZ&t=1781951275" },
  { slug: "hi-rummy", name: "Hi Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "hi-rummy.webp", url: "https://joinhirummy.cc/?code=RX37ZA9H7G7&t=1781952763" },
  { slug: "hindi777", name: "Hindi 777", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "hindi777.webp", url: "https://www.hindi777agent4.com/?code=7LFAXV7ZFX2&t=1781953691" },
  { slug: "inr-rummy", name: "INR Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "inr-rummy.webp", url: "https://inrrummysvip.net/?code=JMQK62EW7RW&t=1781969140" },
  { slug: "ind-club", name: "IND Club", category: "Mixed", sourceDomain: "winrummyindia.com", logoFile: "ind-club.webp", url: "https://indclub38.com/?code=W231VYT9S4K&t=1781953944" },
  { slug: "ind-rummy", name: "IND Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "ind-rummy.webp", url: "https://indrummyvip30.com/?code=2BAB6MWU1ST&t=1781954340" },
  { slug: "ind-slots", name: "IND Slots", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "ind-slots.webp", url: "https://www.indslotsgame.com/?code=T2QAZY5XRX5&t=1781954995" },
  { slug: "jaiho-777", name: "Jaiho 777", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "jaiho-777.webp", url: "https://jaiho77790.com/?code=RZP8TTL2EXP&t=1781955169" },
  { slug: "jaiho-arcade", name: "Jaiho Arcade", category: "Mixed", sourceDomain: "winrummyindia.com", logoFile: "jaiho-arcade.webp", url: "https://www.jaihoarcade48.com/?code=74SY92P3WEB&t=1781955258" },
  { slug: "jaiho-rummy", name: "Jaiho Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "jaiho-rummy.webp", url: "https://jaihorummyagent.club/?code=3NPMVPS8ECT&t=1781957652" },
  { slug: "jaiho-slots", name: "Jaiho Slots", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "jaiho-slots.webp", url: "https://www.jaihoslots24.com/?code=QJS2Y15LD48&t=1781957788" },
  { slug: "jaiho-spin", name: "Jaiho Spin", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "jaiho-spin.webp", url: "https://7jaihospinagent.com/?code=4168H4BCEUT&t=1781958114" },
  { slug: "jaiho-win", name: "Jaiho Win", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "jaiho-win.webp", url: "https://www.jaihowin11.com/?code=XZD1DCCQ3N4&t=1781958256" },
  { slug: "jaiho-91", name: "Jaiho 91", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "jaiho-91.webp", url: "https://jaiho91agents.com/?code=C42CFSG9NU1&t=1781970545" },
  { slug: "joy-rummy", name: "Joy Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "joy-rummy.webp", url: "https://www.joyrummy8.com/?code=J5KZREFFUG5&t=1781969686" },
  { slug: "love-rummy", name: "Love Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "love-rummy.webp", url: "https://www.loverummy88.com/?code=R6KTL37DEVW&t=1781958746" },
  { slug: "maha-games", name: "Maha Games", category: "Mixed", sourceDomain: "winrummyindia.com", logoFile: "maha-games.webp", url: "https://mahagames-a.com/?code=J245HMNW4C3&t=1781958855" },
  { slug: "max-rummy", name: "Max Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "max-rummy.png", url: "https://www.maxrummy99.com/?code=QUMV1MBQR7L&t=1783566019" },
  { slug: "mbm-bet", name: "MBM Bet", category: "Betting-style", sourceDomain: "winrummyindia.com", logoFile: "mbm-bet.webp", url: "https://www.mbmbet21.com/?code=UPHZHE49PH6&t=1781958952" },
  { slug: "neta-vip", name: "Neta Vip", category: "Mixed", sourceDomain: "winrummyindia.com", logoFile: "neta-vip.webp", url: "https://neta7.vip/?code=DR0TFBX29CG&t=1781959176" },
  { slug: "ok-rummy", name: "OK Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "ok-rummy.webp", url: "https://www.okrummy48.com/?code=H2GNJTTB4TP&t=1781959294" },
  { slug: "rumble-rummy", name: "Rumble Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "rumble-rummy.webp", url: "https://www.rumblerummy333.net/?code=82MDH43NXH9&t=1781961857" },
  { slug: "rummy-91", name: "Rummy 91", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "rummy-91.webp", url: "https://www.rummy91q.bet/?code=UXT67QH88MK&t=1781963162" },
  { slug: "rummy-ludo", name: "Rummy Ludo", category: "Card & board game", sourceDomain: "winrummyindia.com", logoFile: "rummy-ludo.webp", url: "https://www.rummyludo1.com/?code=UWPCL2TP9N3&t=1781963324" },
  { slug: "rummy77", name: "Rummy77", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "rummy77.webp", url: "https://rummy77z.vip/?code=F3VMY7HUKLD&t=1781962775" },
  { slug: "rummy888", name: "Rummy888", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "rummy888.webp", url: "https://rummy888vip37.com/?code=TPUREFESN3G&t=1781963064" },
  { slug: "saga-slots", name: "Saga Slots", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "saga-slots.webp", url: "https://www.sagaslots23.com/?code=0QHQQDQR832&t=1781963464" },
  { slug: "share-slots", name: "Share Slots", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "share-slots.webp", url: "https://share977.com/?code=YAZ4PR9XNK4&t=1781964196" },
  { slug: "slots-spin", name: "Slots Spin", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "slots-spin.webp", url: "https://slotsspiny.com/?code=C1A3LUE98Y9&t=1781964366" },
  { slug: "slots-winner", name: "Slots Winner", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "slots-winner.webp", url: "https://slotswinnerk.com/?code=PGVZ35PE57E&t=1781965038" },                 
  { slug: "spin-crush", name: "Spin Crush", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "spin-crush.webp", url: "https://spincrush61.com/?code=ADE75XVN5W2&t=1782646860" },
  { slug: "spin-gold", name: "Spin Gold", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "spin-gold.webp", url: "https://spingoldvipagent.cc/?code=S9VSKRLMRJB&t=1781965765" },
  { slug: "spin-winner", name: "Spin Winner", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "spin-winner.webp", url: "https://spinwinner-y.com/?code=QVT5YKQQ4ZZ&t=1781966029" },
  { slug: "top-rummy", name: "Top Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "top-rummy.webp", url: "https://www.toprummy.cc/?code=M4GW3PJNE81&t=1781967667" },
  { slug: "yn777", name: "YN777", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "yn777.webp", url: "https://www.y754.com/?code=4SW8P8RDE8P&t=1781968442" },
  { slug: "yono777", name: "Yono777", category: "Casino-style", sourceDomain: "winrummyindia.com", logoFile: "yono777.webp", url: "https://uono777.co/?code=F9MPD4LNMMX&t=1781970461" },
  // "yono-arcade" removed in Phase 3 Wave 2 (see phase3/WINRUMMYINDIA_COM_WAVE1_IMPLEMENTATION.md):
  // confirmed zero-equity entity-trespass conflict against AllYonoArcade.com, the assigned
  // specialist. "yono777" (above) intentionally left untouched — Yono 777 ownership is a
  // separate, still-open portfolio-wide business decision (phase3/BUSINESS_DECISIONS_PENDING.md #3)
  // this pass does not resolve.
  { slug: "yono-games", name: "Yono Games", category: "Mixed", sourceDomain: "winrummyindia.com", logoFile: "yono-games.webp", url: "https://yonogamese.com/?code=GK19NGYEZT2&t=1781968659" },
  { slug: "yono-rummy", name: "Yono Rummy", category: "Card game (Rummy)", sourceDomain: "winrummyindia.com", logoFile: "yono-rummy.webp", url: "https://yonorummy044.com/?code=VIPDW9AGUXM&t=1781968802" },
  { slug: "yono-slots", name: "Yono Slots", category: "Slots", sourceDomain: "winrummyindia.com", logoFile: "yono-slots.webp", url: "https://www.uonoslots.fun/?code=59YLFBFUNDL&t=1781968918" },
  { slug: "yono-vip", name: "Yono Vip", category: "Mixed", sourceDomain: "winrummyindia.com", logoFile: "yono-vip.webp", url: "https://example.com/platforms/yono-vip/" },
] as const;
