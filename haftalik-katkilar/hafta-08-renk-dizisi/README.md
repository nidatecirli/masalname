# Hafta 8: Diziden kutulara renk

Derste bir dizideki renkleri kutulara veriyorduk. Ben kutulara masal kahramanlarını, renklere sitemin paletini koydum.

[Canlı sayfa](https://nidatecirli.github.io/masalname/haftalik-katkilar/hafta-08-renk-dizisi/)

![Kod ve sonuç](ekran-goruntusu.png)

**Kod nasıl çalışıyor?**

- `masalRenkleri` bir dizidir; her elemanında bir ad ve bir renk kodu var.
- İlk `for` döngüsü dizinin uzunluğu kadar boş kutu oluşturur. Diziye yeni renk eklenirse kutu sayısı kendiliğinden artar.
- İkinci döngü `i` numaralı rengi `i` numaralı kutuya verir. Sayma 0'dan başlar.
- "Karıştır" düğmesi dizideki sırayı rastgele değiştirir, sonra kutuları yeniden boyar.
