# Son hafta: Playwright ile kalite kontrolü

[`kalite_kontrol.js`](kalite_kontrol.js) siteyi dört cihaz boyutunda açar; taşma, hata, SEO etiketi, CSS yapısı ve yüklenme süresine bakar. Ham sonuçlar: [`sonuclar.json`](sonuclar.json).

![Kalite raporu](kalite-raporu.png)
![Hız ve boyut](hiz-ve-boyut.png)
![Bilgi mimarisi](bilgi-mimarisi.png)

**Kontrolden sonra ne değişti?**

- Canonical, `og:title`, `og:description`, `og:image` etiketleri ve sekme simgesi eklendi. Bağlantı paylaşılınca artık kapak görseli çıkar.
- CSS ve JavaScript ayrı dosyalara taşındı.

Süreler yerel sunucuda ölçüldü. Cihazlar gerçek telefon değil, Playwright'ın ekran boyutu ve dokunma simülasyonudur.

Çalıştırmak için: `npm install playwright`, `npx playwright install chromium`, `node kalite_kontrol.js`
