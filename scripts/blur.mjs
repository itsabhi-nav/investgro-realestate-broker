import sharp from "sharp";
import { readdirSync, writeFileSync } from "node:fs";
const out = {};
for (const f of readdirSync("public/images").filter((f) => /\.(jpg|jpeg|png|webp|gif)$/i.test(f))) {
  const b = await sharp(`public/images/${f}`).resize(24).blur(1).jpeg({ quality: 60 }).toBuffer();
  out[f.replace(".jpg", "")] = "data:image/jpeg;base64," + b.toString("base64");
}
writeFileSync("src/lib/blur.json", JSON.stringify(out));
console.log(Object.keys(out).length, "blur placeholders");
