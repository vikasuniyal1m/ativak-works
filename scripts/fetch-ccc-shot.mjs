import { writeFileSync } from "node:fs";

const ua = {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36",
  },
};

async function save(url, name) {
  const res = await fetch(url, ua);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(`d:/projects/Dummy/public/images/portfolio/${name}`, buf);
  console.log("ok", name, buf.length, res.headers.get("content-type"));
}

await save("https://image.thum.io/get/width/1400/noanimate/https://cccwale.com/", "cccwale.jpg");

const play = await fetch("https://play.google.com/store/apps/details?id=com.oroos&hl=en", ua);
const html = await play.text();
const bases = [
  ...new Set(
    [...html.matchAll(/https:\/\/play-lh\.googleusercontent\.com\/[-_A-Za-z0-9]+/g)].map((m) => m[0]),
  ),
];
let n = 0;
for (const base of bases.slice(2)) {
  const img = await fetch(`${base}=w720-h1400-rw`, ua);
  if (!img.ok) continue;
  const buf = Buffer.from(await img.arrayBuffer());
  if (buf.length < 25000) continue;
  n += 1;
  writeFileSync(
    `d:/projects/Dummy/public/images/portfolio/${n === 1 ? "oro-os.jpg" : `oro-os-${n}.jpg`}`,
    buf,
  );
  console.log("screen", n, buf.length);
  if (n >= 2) break;
}
