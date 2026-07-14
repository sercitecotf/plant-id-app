const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const LEAF_PATH =
  "M512 120c-180 40-300 180-300 380 0 140 90 260 220 300-10-120 30-230 120-300-70 90-90 190-70 290 150-30 250-160 250-330 0-190-90-320-220-340z";

function leafSvg({ size, bg, leafScale, fg = "#ffffff" }) {
  const leafSize = size * leafScale;
  const offset = (size - leafSize) / 2;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="${bg}"/>
  <g transform="translate(${offset}, ${offset}) scale(${leafScale})">
    <path d="${LEAF_PATH}" fill="${fg}"/>
  </g>
</svg>`;
}

async function main() {
  const assetsDir = path.join(__dirname, "..", "assets");
  fs.mkdirSync(assetsDir, { recursive: true });

  const iconSvg = leafSvg({ size: 1024, bg: "#166534", leafScale: 0.62 });
  await sharp(Buffer.from(iconSvg)).png().toFile(path.join(assetsDir, "icon.png"));

  const splashSvg = leafSvg({ size: 2732, bg: "#166534", leafScale: 0.32 });
  await sharp(Buffer.from(splashSvg)).png().toFile(path.join(assetsDir, "splash.png"));
  await sharp(Buffer.from(splashSvg)).png().toFile(path.join(assetsDir, "splash-dark.png"));

  console.log("Generado assets/icon.png, assets/splash.png, assets/splash-dark.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
