import { writeFileSync } from "node:fs";

const dst = "d:/projects/Dummy/public/images/portfolio";

async function save(url, name) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${name}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(`${dst}/${name}`, buf);
  console.log("ok", name, buf.length);
}

const fos = [
  "https://play-lh.googleusercontent.com/DxSZ9YqbmxmCTWImQyALv2Axbz-qZ-aOkgZP_MxwBVLAw4RE_NqWk9xSqiacUteEKxjoNKfxgRwf6vICKp=w1242-h2688",
  "https://play-lh.googleusercontent.com/UKWw0msk6TRWJCc6uhqFDeKmRTHYT9t3fmrjstX7SR9pNc9svpqCNwlvn6iRNlix1QlLxhEZn86VWUqTDg=w1242-h2688",
  "https://play-lh.googleusercontent.com/JyuSlIKX4qW_KGXy-JBwd3P5Py3z0NHQyd0O4jRYW1lU0IXMpGRygu1Zfwm4y0kcCdMsqQIzrlsBXrtSdA=w1242-h2688",
];

const adk = [
  "https://play-lh.googleusercontent.com/6rKg_UZGkfijVOudSLEd-kEBu2FoMPNXPYxj1g-5lIFzKEtx5sXvWuvfh5uZ9ztvGEHQhOH0mMsnEO7mjV=w1242-h2688",
  "https://play-lh.googleusercontent.com/I-NFuIQWMbLAPkpU2uXmJf5-q_3wxoy0b00rP6hnixfO9HqvI_fTqhPLZbKtxVIpdDF84wce4jLgnCTuR4=w1242-h2688",
  "https://play-lh.googleusercontent.com/W-LbvyNoUNEEkqQN8sNDp5UMNdUpDKbSjdSbhrDgyeoqmd5wviBUXw9X20mfd2DOd3lqF0L7NLS2TbMlNK=w1242-h2688",
];

await save(fos[0], "fos-messenger.jpg");
await save(fos[1], "fos-messenger-2.jpg");
await save(fos[2], "fos-messenger-3.jpg");
await save(adk[0], "adk.jpg");
await save(adk[1], "adk-2.jpg");
await save(adk[2], "adk-3.jpg");

const itunes = await fetch("https://itunes.apple.com/lookup?id=6757640264");
const json = await itunes.json();
const art = json.results?.[0]?.artworkUrl512;
console.log("fos ios art", art, json.results?.[0]?.trackViewUrl);
if (art) await save(art.replace("512x512bb", "1024x1024bb"), "fos-messenger-icon.jpg");

const adkSearch = await fetch(
  "https://itunes.apple.com/search?term=ADK&entity=software&limit=20&country=IN",
);
const adkJson = await adkSearch.json();
console.log(
  (adkJson.results || [])
    .filter((r) => /adk|medongo|medongo/i.test(`${r.trackName} ${r.sellerName} ${r.bundleId}`))
    .map((r) => `${r.trackName} | ${r.sellerName} | ${r.bundleId} | ${r.trackViewUrl}`)
    .join("\n") || "no adk ios",
);
