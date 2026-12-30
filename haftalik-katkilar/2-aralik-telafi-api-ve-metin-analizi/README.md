# 2 Aralık telafisi: API ve metin analizi

## Masal kahramanı kartı (API)

[Canlı sayfa](https://nidatecirli.github.io/masalname/haftalik-katkilar/2-aralik-telafi-api-ve-metin-analizi/)

![Canlı sayfada Tilki kartı](api-karti.jpg)

Kahramanın adı yazılır, `fetch()` Vikipedi API'sine istek gönderir, gelen JSON'daki özet ve görsel karta yerleşir. Vikipedi API'si anahtar istemez. İnternet yoksa ya da sayfa bulunamazsa kart bunu söyler.

## Kelime bulutu (Colab)

[Defteri Colab'da aç](https://colab.research.google.com/github/nidatecirli/masalname/blob/main/haftalik-katkilar/2-aralik-telafi-api-ve-metin-analizi/metin_analizi.ipynb)

| Ham metin | Temizlenmiş metin |
|---|---|
| ![Ham bulut](ham-bulut.png) | ![Temiz bulut](temiz-bulut.png) |

Ham bulutta "bir, ve, bu" öne çıkar; bunlar her metinde vardır. Durak sözcükler çıkarılınca "tilki, aslan, adam" görünür.

![En sık 15 sözcük](en-sik-15.png)

Bu defterde "tilki" 10 kez, final defterinde 17 kez sayılır. Çünkü burada yalnızca yalın "tilki" sayılıyor; final defteri "tilkinin, tilkiye" gibi biçimleri de aynı kökte topluyor.
