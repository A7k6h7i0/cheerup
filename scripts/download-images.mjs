import fs from "fs";
import path from "path";

const images = [
  ["hero-phone", 1400, 800],
  ["hero-partner", 1400, 800],
  ["hero-scarf", 1400, 800],
  ["hero-shoes", 1400, 800],
  ["hero-music", 1400, 800],
  ["popular-room", 900, 700],
  ["popular-lawn", 800, 600],
  ["popular-glasses", 800, 600],
  ["popular-cars", 800, 600],
  ["shop-dress", 600, 780],
  ["shop-bag", 600, 780],
  ["shop-jeans", 600, 780],
  ["shop-heel", 600, 780],
  ["grid-camera", 800, 600],
  ["grid-wind", 800, 600],
  ["grid-boat", 800, 600],
  ["grid-markets", 800, 600],
  ["grid-culture", 800, 600],
  ["grid-travel", 800, 600],
  ["travel-beach", 900, 650],
  ["travel-mountain", 600, 450],
  ["travel-city", 600, 450],
  ["tech-ai", 900, 650],
  ["tech-smart-home", 600, 450],
  ["tech-wearable", 600, 450],
  ["lifestyle-morning", 900, 650],
  ["lifestyle-minimal", 600, 450],
  ["lifestyle-wellness", 600, 450],
  ["instagram-1", 500, 500],
  ["instagram-2", 500, 500],
  ["instagram-3", 500, 500],
  ["instagram-4", 500, 500],
  ["instagram-5", 500, 500],
  ["instagram-6", 500, 500],
];

const outDir = path.join(process.cwd(), "public", "images");
fs.mkdirSync(outDir, { recursive: true });

async function download(name, w, h) {
  const url = `https://picsum.photos/seed/cheerup-${name}/${w}/${h}.jpg`;
  const file = path.join(outDir, `${name}.jpg`);

  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    throw new Error(`${name}: HTTP ${res.status}`);
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(file, buffer);
  console.log(`OK ${name}.jpg (${Math.round(buffer.length / 1024)} KB)`);
}

async function main() {
  for (const [name, w, h] of images) {
    await download(name, w, h);
  }
  console.log(`\nDownloaded ${images.length} images to public/images/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
