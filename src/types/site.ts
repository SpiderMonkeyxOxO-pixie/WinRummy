export interface SiteConfig {
  readonly name: string;
  readonly domain: string;
  readonly siteUrl: string;
  readonly language: string;
  readonly locale: string;
  readonly defaultTitle: string;
  readonly defaultDescription: string;
  readonly disclosure: string;
  readonly lastReviewed: `${number}-${number}-${number}`;
}

export type NavGroup = "desktop" | "footer";

export interface NavItem {
  readonly label: string;
  readonly path: `/${string}`;
  readonly group: NavGroup;
}
