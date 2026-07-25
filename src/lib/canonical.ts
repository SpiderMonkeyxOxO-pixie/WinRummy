import { SITE_CONFIG } from "@config/site";

export function getCanonicalUrl(path: `/${string}`): string {
  if (!path.startsWith("/")) {
    throw new Error(`Canonical path must start with '/': ${path}`);
  }

  const normalizedPath = path.endsWith("/") || path.includes(".") ? path : `${path}/`;
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  return `${base}${normalizedPath}`;
}
