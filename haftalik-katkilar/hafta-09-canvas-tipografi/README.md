# Hafta 9: Canvas ile tipografi

Masallarda en sık geçen sözcükler canvas üzerine rastgele yer, açı, renk ve boyutla yazılır.

[Canlı sayfa](https://nidatecirli.github.io/masalname/haftalik-katkilar/hafta-09-canvas-tipografi/)

![Kod ve sonuç](ekran-goruntusu.png)

**Kod nasıl çalışıyor?**

- `getContext("2d")` canvas'ın kalemini verir. Derste olduğu gibi adı `x`.
- `Math.random()` 0 ile 1 arasında sayı üretir. `Math.PI * 2` tam tur (360 derece) olduğu için `x.rotate(Math.random() * Math.PI * 2)` sözcüğü rastgele bir açıya çevirir.
- `save()` ve `restore()` her sözcüğün dönüşünü ötekilerden ayırır. Olmasaydı açılar üst üste eklenirdi.
- Fare hareket ettikçe `pointermove` olayı imlecin yerine yeni bir sözcük yazar.
