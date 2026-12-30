// Dizi: her eleman bir nesne (ad + renk). Renkler MASALNAME'nin paletinden.
const masalRenkleri = [
  { ad: "Tilki", renk: "#d3321d", koyu: true },
  { ad: "Aslan", renk: "#f0a41f" },
  { ad: "Padişah", renk: "#473f5c", koyu: true },
  { ad: "Orman", renk: "#1a633b", koyu: true },
  { ad: "Kuş", renk: "#e9a2a0" },
  { ad: "Deniz kızı", renk: "#2b5b7a", koyu: true },
  { ad: "Kâğıt", renk: "#efe2c4" },
  { ad: "Kaplumbağa", renk: "#8fb7a0" }
];
const kutular = document.getElementById("kutular");

// 1. Döngü: dizinin uzunluğu kadar boş kutu oluştur
for (let i = 0; i < masalRenkleri.length; i++) {
  const kutu = document.createElement("div");
  kutu.className = "kutu";
  kutular.appendChild(kutu);
}

// 2. Döngü: i. rengi i. kutuya ver
function renkleriVer() {
  for (let i = 0; i < masalRenkleri.length; i++) {
    const kutu = kutular.children[i];
    kutu.style.background = masalRenkleri[i].renk;
    kutu.textContent = masalRenkleri[i].ad;
    kutu.classList.add("dolu");
    kutu.classList.toggle("koyu", Boolean(masalRenkleri[i].koyu));
  }
}

// Diziyi karıştır (Fisher-Yates), sonra kutuları yeniden boya
function karistir() {
  for (let i = masalRenkleri.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [masalRenkleri[i], masalRenkleri[j]] = [masalRenkleri[j], masalRenkleri[i]];
  }
  renkleriVer();
}

document.getElementById("renkVer").addEventListener("click", renkleriVer);
document.getElementById("karistir").addEventListener("click", karistir);
