// MASALNAME kalite kontrolü (Playwright)
// Çalıştırma: node kalite_kontrol.js [adres]
// Ders notundaki başlıklar: mobil uyumluluk, SEO etiketleri, CSS kalitesi, yüklenme hızı.
const { chromium, devices } = require("playwright");
const fs = require("fs");
const path = require("path");
const adres = process.argv[2] || "https://nidatecirli.github.io/masalname/";

const cihazlar = {
  "Masaüstü 1366": { viewport: { width: 1366, height: 768 } },
  "iPad Mini": devices["iPad Mini"],
  "iPhone 13": devices["iPhone 13"],
  "Pixel 7": devices["Pixel 7"]
};

(async () => {
  const tarayici = await chromium.launch();
  const sonuc = { adres, cihazlar: {} };

  for (const [ad, ayar] of Object.entries(cihazlar)) {
    const { defaultBrowserType, ...secenek } = ayar;
    const baglam = await tarayici.newContext(secenek);
    const sayfa = await baglam.newPage();
    const hatalar = [];
    sayfa.on("pageerror", h => hatalar.push(h.message));
    sayfa.on("response", y => { if (y.status() >= 400) hatalar.push(y.status() + " " + y.url()); });
    await sayfa.goto(adres, { waitUntil: "load" });
    await sayfa.waitForTimeout(800);
    sonuc.cihazlar[ad] = {
      ...(await sayfa.evaluate(() => {
        const n = performance.getEntriesByType("navigation")[0];
        return {
          domHazirMs: Math.round(n.domContentLoadedEventEnd),
          yuklenmeMs: Math.round(n.loadEventEnd),
          yatayTasma: document.documentElement.scrollWidth > innerWidth
        };
      })),
      hatalar
    };
    if (ad === "Masaüstü 1366") {
      sonuc.seo = await sayfa.evaluate(() => {
        const icerik = s => document.querySelector(s)?.content || null;
        return {
          dil: document.documentElement.lang,
          baslik: document.title,
          aciklama: icerik('meta[name="description"]'),
          viewport: icerik('meta[name="viewport"]'),
          ogBaslik: icerik('meta[property="og:title"]'),
          ogGorsel: icerik('meta[property="og:image"]'),
          canonical: document.querySelector('link[rel="canonical"]')?.href || null,
          h1: document.querySelectorAll("h1").length,
          h2: document.querySelectorAll("h2").length,
          altsizGorsel: [...document.images].filter(g => !g.hasAttribute("alt")).length,
          gorsel: document.images.length,
          adsizDugme: [...document.querySelectorAll("button,a[href]")].filter(e => !(e.innerText || e.textContent).trim() && !e.getAttribute("aria-label")).length
        };
      });
      sonuc.css = await sayfa.evaluate(() => {
        let kural = 0, medya = 0, onemli = 0;
        const gez = liste => { for (const k of liste) { if (k instanceof CSSStyleRule) { kural++; onemli += (k.cssText.match(/!important/g) || []).length; } if (k instanceof CSSMediaRule) medya++; if (k.cssRules) gez(k.cssRules); } };
        for (const s of document.styleSheets) gez(s.cssRules);
        return { kural, medya, onemli, haricicss: document.querySelectorAll('link[rel="stylesheet"]').length, icStyle: document.querySelectorAll("head style").length };
      });
    }
    await baglam.close();
  }
  await tarayici.close();
  const kok = path.join(__dirname, "../..");
  sonuc.dosyalarKB = Object.fromEntries(["index.html", "style.css", "script.js"].map(d => [d, +(fs.statSync(path.join(kok, d)).size / 1024).toFixed(1)]));
  fs.writeFileSync(path.join(__dirname, "sonuclar.json"), JSON.stringify(sonuc, null, 2));
  console.log(JSON.stringify(sonuc, null, 2));
})();
