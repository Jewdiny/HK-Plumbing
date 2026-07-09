/* One-time image optimization for HK Plumbing.
   - Downscales oversized project images (1600px -> 1200px) and the hero.
   - Shrinks the logo PNG to display size.
   - Generates a branded 1200x630 og-default.jpg social card.
   - Removes the unreferenced duplicate logo.
   Run: node scripts/optimize-images.js  (re-run sparingly — re-encodes JPEGs). */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const imgDir = path.join(__dirname, "..", "src", "assets", "img");
const projDir = path.join(imgDir, "projects");
const kb = (n) => Math.round(n / 1024) + "KB";

async function recompressJpeg(file, width) {
  const before = fs.statSync(file).size;
  const input = fs.readFileSync(file); // read first so sharp holds no handle on the path (OneDrive lock)
  const buf = await sharp(input).resize({ width, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  fs.writeFileSync(file, buf);
  console.log(path.basename(file), kb(before), "->", kb(buf.length));
}

(async () => {
  for (const f of fs.readdirSync(projDir).filter((f) => /\.jpe?g$/i.test(f))) {
    await recompressJpeg(path.join(projDir, f), 1200);
  }
  await recompressJpeg(path.join(imgDir, "dallas-skyline.jpg"), 1600);

  // Logo -> 240px, keep transparency
  {
    const p = path.join(imgDir, "hk-logo.png");
    const before = fs.statSync(p).size;
    const input = fs.readFileSync(p);
    const buf = await sharp(input).resize({ width: 240, height: 240, fit: "inside", withoutEnlargement: true }).png({ compressionLevel: 9, palette: true }).toBuffer();
    fs.writeFileSync(p, buf);
    console.log("hk-logo.png", kb(before), "->", kb(buf.length));
  }

  // Branded 1200x630 OG card
  {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0A1B4D"/><stop offset="0.6" stop-color="#06123a"/><stop offset="1" stop-color="#0c63ad"/>
      </linearGradient></defs>
      <rect width="1200" height="630" fill="url(#g)"/>
      <rect x="0" y="0" width="1200" height="14" fill="#1690E6"/>
      <text x="80" y="250" font-family="Poppins, Arial, sans-serif" font-size="94" font-weight="700" fill="#ffffff">HK Plumbing</text>
      <text x="80" y="330" font-family="Open Sans, Arial, sans-serif" font-size="40" fill="#cfe0f7">Commercial &amp; Residential Plumbing</text>
      <text x="80" y="392" font-family="Open Sans, Arial, sans-serif" font-size="36" fill="#9fc4ec">Fort Worth &#183; Dallas &#183; DFW Metroplex</text>
      <text x="80" y="505" font-family="Poppins, Arial, sans-serif" font-size="54" font-weight="700" fill="#ffffff">(817) 439-9157</text>
      <text x="80" y="562" font-family="Open Sans, Arial, sans-serif" font-size="28" fill="#9fc4ec">Licensed &amp; Insured &#183; 24/7 Emergency Service</text>
    </svg>`;
    const p = path.join(imgDir, "og-default.jpg");
    const buf = await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toBuffer();
    fs.writeFileSync(p, buf);
    console.log("og-default.jpg created", kb(buf.length));
  }

  // Remove unreferenced duplicate logo
  const dup = path.join(imgDir, "HK-Plumbing.png");
  if (fs.existsSync(dup)) { fs.unlinkSync(dup); console.log("deleted HK-Plumbing.png"); }
})().catch((e) => { console.error(e); process.exit(1); });
