export interface SeoProps {
  readonly title: string;
  readonly description: string;
  readonly canonicalPath: `/${string}`;
  readonly image?: string;
  readonly type?: "website" | "article";
  readonly noindex?: boolean;
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
}

export interface BreadcrumbItem {
  readonly label: string;
  readonly path: `/${string}`;
}
