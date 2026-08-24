import fs from "fs";
import path from "path";

const sites = [
  ["tophills-travels", "https://tophillstravels.com/"],
  ["cpctwale", "https://cpctwale.com/"],
  ["yogkulam", "https://www.yogkulam.org/"],
  ["shivalik-classes", "https://shivalikclasses.com/"],
  ["bwe", "https://bwe.co.in/"],
  ["cccwale", "https://cccwale.com/"],
  ["dsoult", "https://dsoult.com/"],
  ["polat-global", "https://polatglobal.com/"],
  ["polat-global-ru", "https://polatglobal.ru/"],
  ["polat-global-cafe", "https://polatglobalcafe.com/"],
  ["drishti-yogshala", "https://drishtiyogshala.com/"],
  ["toolweb", "https://toolweb.in/"],
  ["ontario-glass", "https://ontarioglasssupplies.ca/"],
  ["oroos", "https://oroos.org/"],
  ["jaambu", "https://jaambu.in/"],
  ["sangyaan", "https://sangyaan.in/"],
  ["ayurveda-heritage", "https://www.ayurvedaheritage.org/"],
  ["the-thekedaar", "https://thethekedaar.in/"],
  ["mugafi", "https://mugafi.com/"],
  ["crossbridge", "https://www.crossbridge.estate/"],
  ["mawahib", "https://mawahib.ai/"],
  ["slideit", "https://slideitapp.com/"],
  ["crafted-vacays", "https://craftedvacays.com/"],
];

const outDir = path.join(process.cwd(), "public/images/portfolio");
fs.mkdirSync(outDir, { recursive: true });

function absUrl(base, u) {
  if (!u) return null;
  try {
    return new URL(u, base).href;
  } catch {
    return null;
  }
}

async function ogImage(pageUrl) {
  try {
    const res = await fetch(pageUrl, {
      redirect: "follow",
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36",
      },
      signal: AbortSignal.timeout(20000),
    });
    const html = await res.text();
    const og =
      html.match(/property=["']og:image["'][^>]*content=["']([^"']+)["']/i) ||
      html.match(/content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
    const tw = html.match(
      /name=["']twitter:image["'][^>]*content=["']([^"']+)["']/i,
    );
    return absUrl(res.url, (og && og[1]) || (tw && tw[1]));
  } catch (e) {
    console.log("og fail", pageUrl, e.message);
    return null;
  }
}

async function saveImage(url, dest) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: { "user-agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error("http " + res.status);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 2000) throw new Error("too small " + buf.length);
  fs.writeFileSync(dest, buf);
  return buf.length;
}

for (const [slug, url] of sites) {
  const dest = path.join(outDir, slug + ".jpg");
  let ok = false;
  const og = await ogImage(url);
  if (og) {
    try {
      const n = await saveImage(og, dest);
      console.log("OG", slug, n);
      ok = true;
    } catch (e) {
      console.log("og save fail", slug, e.message);
    }
  }
  if (!ok) {
    const shot =
      "https://api.microlink.io/?url=" +
      encodeURIComponent(url) +
      "&screenshot=true&meta=false&waitForTimeout=3000";
    try {
      const r = await fetch(shot, { signal: AbortSignal.timeout(45000) });
      const j = await r.json();
      const img = j?.data?.screenshot?.url;
      if (!img) throw new Error(JSON.stringify(j).slice(0, 200));
      const n = await saveImage(img, dest);
      console.log("SHOT", slug, n);
      ok = true;
    } catch (e) {
      console.log("shot fail", slug, e.message);
    }
  }
  if (!ok) console.log("MISS", slug);
}
