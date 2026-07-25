const updateImageModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/updates/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

export function getUpdateImage(featuredImage: string): ImageMetadata {
  const match = Object.entries(updateImageModules).find(([path]) =>
    path.endsWith(`/${featuredImage}`),
  );

  if (!match) {
    throw new Error(`Update featured image not found for file: ${featuredImage}`);
  }

  return match[1].default;
}
