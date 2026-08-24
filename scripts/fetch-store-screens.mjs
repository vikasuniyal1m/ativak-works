import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dst = "d:/projects/Dummy/public/images/portfolio";
mkdirSync(dst, { recursive: true });

async function save(url, name) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      "Accept-Language": "en-IN,en;q=0.9",
    },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(join(dst, name), buf);
  console.log("saved", name, buf.length);
}

async function playHtml(id) {
  const url = `https://play.google.com/store/apps/details?id=${id}&hl=en_IN`;
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      "Accept-Language": "en-IN,en;q=0.9",
    },
  });
  const html = await res.text();
  console.log("play", id, res.status, html.length);
  const shots = [...html.matchAll(/https:\/\/play-lh\.googleusercontent\.com\/[^"'\\\s]+/g)].map(
    (m) => m[0].replace(/=w\d+.*/, ""),
  );
  const unique = [...new Set(shots)];
  console.log("shots", unique.length);
  unique.slice(0, 8).forEach((u, i) => console.log(i, u.slice(0, 120)));
  return unique;
}

const fos = await playHtml("com.fruitsofspirit.android");
const adk = await playHtml("com.medongo.cms.maharashtra");

for (const [i, url] of fos.slice(0, 4).entries()) {
  try {
    await save(`${url}=w800-h1600`, i === 0 ? "fos-messenger.jpg" : `fos-messenger-${i + 1}.jpg`);
  } catch (e) {
    console.log("fos fail", e.message);
  }
}

for (const [i, url] of adk.slice(0, 4).entries()) {
  try {
    await save(`${url}=w800-h1600`, i === 0 ? "adk.jpg" : `adk-${i + 1}.jpg`);
  } catch (e) {
    console.log("adk fail", e.message);
  }
}

async function itunes(term) {
  const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=software&limit=8`);
  const json = await res.json();
  console.log(
    "itunes",
    term,
    (json.results || []).map((r) => `${r.trackName} | ${r.bundleId} | ${r.trackViewUrl}`).join("\n"),
  );
}

await itunes("FOS Messenger");
await itunes("Fruits of the Spirit FOS Productions");
await itunes("ADK MedOnGo");
await itunes("MedOnGo Smart Clinics");
await itunes("Medongo CMS Maharashtra");
