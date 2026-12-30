const kart = document.getElementById("kart");
const giris = document.getElementById("ad");

async function kahramanGetir(ad) {
  kart.textContent = ad + " aranıyor…";
  const adres = "https://tr.wikipedia.org/w/api.php?" + new URLSearchParams({
    action: "query", format: "json", origin: "*", redirects: "1", titles: ad,
    prop: "extracts|pageimages|info", inprop: "url",
    exintro: "1", explaintext: "1", exsentences: "3", piprop: "thumbnail", pithumbsize: "400"
  });
  try {
    const yanit = await fetch(adres);                    // 1. isteği gönder
    if (!yanit.ok) throw new Error("Sunucu yanıtı: " + yanit.status);
    const veri = await yanit.json();                     // 2. JSON'a çevir
    const sayfa = Object.values(veri.query.pages)[0];    // 3. ilk sayfayı al
    if (!sayfa.extract) { kart.textContent = ad + " için bir sayfa bulunamadı."; return; }
    kartiCiz(sayfa);                                     // 4. ekrana yaz
  } catch (hata) {
    kart.textContent = "Vikipedi'ye ulaşılamadı. İnternet bağlantını kontrol edip yeniden dene. (" + hata.message + ")";
  }
}

function kartiCiz(sayfa) {
  kart.textContent = "";
  if (sayfa.thumbnail) {
    const resim = document.createElement("img");
    resim.src = sayfa.thumbnail.source;
    resim.alt = sayfa.title;
    kart.append(resim);
  }
  const baslik = document.createElement("h2");
  baslik.textContent = sayfa.title;
  const ozet = document.createElement("p");
  ozet.textContent = sayfa.extract;
  const kaynak = document.createElement("a");
  kaynak.href = sayfa.fullurl;
  kaynak.textContent = "Vikipedi'de oku (CC BY-SA 4.0)";
  kart.append(baslik, ozet, kaynak);
}

document.getElementById("ara").addEventListener("submit", olay => {
  olay.preventDefault();
  kahramanGetir(giris.value.trim());
});

["Tilki", "Aslan", "Kaplumbağa", "Padişah", "Keçi"].forEach(ad => {
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.textContent = ad;
  dugme.addEventListener("click", () => { giris.value = ad; kahramanGetir(ad); });
  document.getElementById("oneriler").append(dugme);
});
