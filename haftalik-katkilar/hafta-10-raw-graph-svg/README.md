# Raw graph svg: önce ve sonra

Veri: on iki masalın türü ve metinlerindeki tema yoğunluğu ([`veri.csv`](veri.csv), final Colab analizinden).

[Canlı sayfa](https://nidatecirli.github.io/masalname/haftalik-katkilar/hafta-10-raw-graph-svg/)

![Önce ve sonra](once-sonra.png)

**Önce:** [`once.svg`](once.svg), RAWGraphs'ın alüvyon grafiği. app.rawgraphs.io arayüzü yerine, aynı grafikleri çizen açık kaynak kütüphaneleriyle (`@rawgraphs/rawgraphs-core`, `@rawgraphs/rawgraphs-charts`) üretildi.

**Sonra:** [`sonra.svg`](sonra.svg), SVG kodu düzenlenmiş hâli:

- `stroke` değerleri değişti. Renk artık temayı gösteriyor; tür tarafı bej kaldı ki göz temaya gitsin.
- Arka plan `fill` değeri sitenin kâğıt rengi oldu, yazı 10 pikselden 12 piksele çıktı.
- Dosyanın içine `<style>` eklendi: bir temanın üzerine gelince öteki çizgiler solar.

**Ne görünüyor?** Aile en yoğun tema. En büyük payı "Hazinenin Kapısını Açan Mercimek Çocuk" ve "Vur Tokmağım Vur" masallarından geliyor.
