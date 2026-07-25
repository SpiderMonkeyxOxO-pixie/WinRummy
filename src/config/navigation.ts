import type { NavItem } from "@app-types/site";

export const NAVIGATION: readonly NavItem[] = [
  { label: "Home", path: "/", group: "desktop" },
  { label: "App Information", path: "/win-rummy-app/", group: "desktop" },
  { label: "APK", path: "/win-rummy-apk/", group: "desktop" },
  { label: "Safety", path: "/win-rummy-safety/", group: "desktop" },
  { label: "Games", path: "/win-rummy-games/", group: "desktop" },
  { label: "India Rules", path: "/win-rummy-legal-india/", group: "desktop" },
  { label: "Updates", path: "/updates/", group: "desktop" },

  { label: "About", path: "/about/", group: "footer" },
  { label: "Editorial Policy", path: "/editorial-policy/", group: "footer" },
  { label: "Corrections Policy", path: "/corrections-policy/", group: "footer" },
  { label: "Sources", path: "/sources/", group: "footer" },
  { label: "Contact", path: "/contact/", group: "footer" },
  { label: "Privacy Policy", path: "/privacy-policy/", group: "footer" },
  { label: "Terms", path: "/terms/", group: "footer" },
] as const;

export function getNavByGroup(group: NavItem["group"]): readonly NavItem[] {
  return NAVIGATION.filter((item) => item.group === group);
}
