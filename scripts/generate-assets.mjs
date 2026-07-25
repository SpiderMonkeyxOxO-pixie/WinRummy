import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const brandIcon = resolve(root, "src/assets/brand-icon.png");

await sharp(brandIcon).resize(32, 32).png().toFile(resolve(root, "public/favicon-32.png"));

await sharp(brandIcon)
  .resize(180, 180)
  .png()
  .toFile(resolve(root, "public/apple-touch-icon.png"));

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#14532d" />
  <rect x="60" y="60" width="120" height="120" rx="24" fill="#0f3d22" />
  <path d="M100 156 L112 84 L128 84 L140 132 L152 84 L168 84 L180 84 L168 156 L152 156 L144 116 L136 156 Z" fill="#d4af37" />
  <text x="60" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="72" font-weight="700" fill="#ffffff">Win Rummy India</text>
  <text x="60" y="400" font-family="Arial, sans-serif" font-size="34" fill="#eef6f0">Independent App, APK &amp; Safety Information</text>
  <text x="60" y="560" font-family="Arial, sans-serif" font-size="26" fill="#d4af37">winrummyindia.com — not the official Win Rummy platform</text>
</svg>
`;

await sharp(Buffer.from(ogSvg))
  .jpeg({ quality: 82 })
  .toFile(resolve(root, "public/og-default.jpg"));

console.log("Generated favicon-32.png, apple-touch-icon.png, og-default.jpg");
