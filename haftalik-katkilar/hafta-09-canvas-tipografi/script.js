const tuval = document.getElementById("tuval");
const x = tuval.getContext("2d");

// Colab'daki analizde en sık çıkan masal sözcükleri
const words = ["tilki", "yavru", "aslan", "padişah", "köylü", "kaplumbağa", "yardım", "genç", "bir varmış", "bir yokmuş"];
const colors = ["#d3321d", "#f0a41f", "#473f5c", "#1a633b", "#2b5b7a", "#17130f"];
const sizes = [16, 22, 30, 42, 60];

const rastgele = dizi => dizi[Math.floor(Math.random() * dizi.length)];

function boyutla() {
  tuval.width = tuval.clientWidth;
  tuval.height = tuval.clientHeight;
}

function sozcukYaz(px, py, boyut) {
  x.save();
  x.translate(px, py);
  // Math.random() 0 ile 1 arasında; Math.PI * 2 = 360 derece
  x.rotate(Math.random() * Math.PI * 2);
  x.fillStyle = rastgele(colors);
  x.font = boyut + "px Anton, Impact, sans-serif";
  x.textAlign = "center";
  x.fillText(rastgele(words), 0, 0);
  x.restore();
}

function sac() {
  x.clearRect(0, 0, tuval.width, tuval.height);
  for (let i = 0; i < 140; i++) {
    sozcukYaz(Math.random() * tuval.width, Math.random() * tuval.height, rastgele(sizes));
  }
}

tuval.addEventListener("pointermove", olay => sozcukYaz(olay.offsetX, olay.offsetY, rastgele([14, 18, 24])));
document.getElementById("yenile").addEventListener("click", sac);
document.getElementById("temizle").addEventListener("click", () => x.clearRect(0, 0, tuval.width, tuval.height));
window.addEventListener("resize", () => { boyutla(); sac(); });

boyutla();
document.fonts.load("30px Anton", "tilki ğış").then(sac, sac);
