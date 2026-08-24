import { writeFileSync } from "node:fs";

const ua = {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Accept-Language": "en-IN,en;q=0.9",
  },
};

async function screens(id, prefix) {
  const res = await fetch(`https://play.google.com/store/apps/details?id=${id}&hl=en`, ua);
  const html = await res.text();
  const raw = [...html.matchAll(/https:\/\/play-lh\.googleusercontent\.com\/[-_A-Za-z0-9]+(?:=[^"'\\\s]+)?/g)].map(
    (m) => m[0],
  );
  const normalized = raw.map((u) => u.replace(/=.*/, "")).filter((u, i, a) => a.indexOf(u) === i);
  console.log(id, "unique bases", normalized.length);
  const picked = normalized.slice(0, 10);
  let n = 0;
  for (const base of picked) {
    for (const suffix of ["=w720-h1400-rw", "=s1024-rw", "=s512"]) {
      const url = base + suffix;
      const img = await fetch(url, ua);
      if (!img.ok) continue;
      const buf = Buffer.from(await img.arrayBuffer());
      if (buf.length < 20000) continue;
      n += 1;
      const name = n === 1 ? `${prefix}.jpg` : `${prefix}-${n}.jpg`;
      writeFileSync(`d:/projects/Dummy/public/images/portfolio/${name}`, buf);
      console.log("saved", name, buf.length, suffix);
      break;
    }
    if (n >= 3) break;
  }
}

await screens("com.fruitsofspirit.android", "fos-messenger");
await screens("com.medongo.cms.maharashtra", "adk");
