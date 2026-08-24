import { writeFileSync } from "node:fs";

const ua = {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Accept-Language": "en-IN,en;q=0.9",
  },
};
const dst = "d:/projects/Dummy/public/images/portfolio";

async function save(url, name) {
  const res = await fetch(url, ua);
  if (!res.ok) throw new Error(`${res.status} ${name} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(`${dst}/${name}`, buf);
  console.log("ok", name, buf.length);
}

const play = await fetch("https://play.google.com/store/apps/details?id=com.oroos&hl=en_IN", ua);
const html = await play.text();
const bases = [
  ...new Set(
    [...html.matchAll(/https:\/\/play-lh\.googleusercontent\.com\/[-_A-Za-z0-9]+/g)].map((m) => m[0]),
  ),
];
console.log("oro bases", bases.length);
let n = 0;
for (const base of bases) {
  const url = `${base}=w720-h1400-rw`;
  const img = await fetch(url, ua);
  if (!img.ok) continue;
  const buf = Buffer.from(await img.arrayBuffer());
  if (buf.length < 8000) continue;
  n += 1;
  const name = n === 1 ? "oro-os-logo.jpg" : n === 2 ? "oro-os.jpg" : `oro-os-${n}.jpg`;
  writeFileSync(`${dst}/${name}`, buf);
  console.log("play", name, buf.length);
  if (n >= 3) break;
}

const site = await fetch("https://cccwale.com/", ua);
const siteHtml = await site.text();
const og = siteHtml.match(/property=["']og:image["'][^>]*content=["']([^"']+)["']/i)
  || siteHtml.match(/content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
const imgs = [...siteHtml.matchAll(/src=["']([^"']+\.(?:png|jpe?g|webp|svg)[^"']*)["']/gi)].map((m) => m[1]);
console.log("og", og?.[1]);
console.log("imgs", [...new Set(imgs)].slice(0, 15).join("\n"));
const shot = og?.[1] || imgs.find((u) => /logo|banner|hero|header/i.test(u)) || imgs[0];
if (shot) {
  const abs = shot.startsWith("http") ? shot : new URL(shot, "https://cccwale.com/").href;
  try {
    await save(abs, "cccwale.jpg");
  } catch (e) {
    console.log("ccc fail", e.message);
  }
}
