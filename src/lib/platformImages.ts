const platformImageModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/platforms/*.{webp,png}",
  { eager: true },
);

export function getPlatformImage(logoFile: string): ImageMetadata {
  const match = Object.entries(platformImageModules).find(([path]) =>
    path.endsWith(`/${logoFile}`),
  );

  if (!match) {
    throw new Error(`Platform image not found for file: ${logoFile}`);
  }

  return match[1].default;
}
