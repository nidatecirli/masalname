# MASALNAME — Kaybolan Hikâyeler Atlası

MASALNAME, Türk halk anlatılarını deneysel bir yıldız haritası üzerinden keşfetmeye davet eden tek sayfalı bir web projesidir. Vize projesi olarak hazırlanan site, final projesinde **metin analizi, veri görselleştirme ve API entegrasyonu** ile genişletilmiştir.

- **Canlı site:** https://nidatecirli.github.io/masalname/
- **GitHub deposu:** https://github.com/nidatecirli/masalname
- **Final sunum videosu:** _(YouTube bağlantısı buraya eklenecek)_
- **Google Colab analiz defteri:** [final/masal_analizi.ipynb](https://colab.research.google.com/github/nidatecirli/masalname/blob/main/final/masal_analizi.ipynb)
- **Vize sunum videosu:** https://youtu.be/yj3fj8zpzHg

## Final projesi (2026-2027 Güz)

| Bileşen | Ne yapıldı | Sitede nerede? |
|---|---|---|
| Web sayfasının geliştirilmesi | İki yeni bölüm (04 Yıldız tozu, 05 Gökyüzü kütüphanesi), okuma penceresine "yıldız tozu" eki, menüye yeni bağlantılar | `index.html` |
| Metin analizi (Colab) | pandas, NLTK, scikit-learn ile kelime sıklığı, TF-IDF anahtar kelime, kosinüs benzerliği, tür karşılaştırması, tema sözlüğü | [`final/masal_analizi.ipynb`](final/masal_analizi.ipynb) |
| Görselleştirme | Matplotlib, Seaborn, WordCloud ve Plotly ile 10 grafik; sitede kelime çubukları, portal biçimli kelime bulutu, masal galaksisi, tema pusulası | [`assets/analiz/`](assets/analiz/) |
| API entegrasyonu | Vikipedi (MediaWiki) API: masal karakterlerinin ansiklopedi kartları, serbest arama, API günlüğü | "Gökyüzü kütüphanesi" bölümü ve okuma penceresi |

### 1. Siteye eklenenler ve nedenleri

- **04 / Yıldız tozu:** Colab'daki analizin sonuçları sitenin gece-gökyüzü diliyle sunulur. Dört özet sayı (12 masal, 1.755 kelime, 959 farklı sözcük, 10,4 kelimelik ortalama cümle), en sık 12 sözcüğün altın çubukları (bir sözcüğe dokununca arşivde aranır), portal biçimli kelime bulutu.
- **Masal galaksisi:** Her masal, TF-IDF + PCA ile elde edilen konumuna yerleştirilir; ışıklı ipler her masalı en benzer masalına bağlar. Kullanıcıya tür filtresinin dışında **benzerliğe göre gezinme** imkânı verir. Yıldıza dokununca masal açılır.
- **Tema pusulası:** Akıl, İyilik, Korku, Hırs, Aile temalarının her masaldaki yoğunluğu. Vizedeki "Şu an hangi büyüye ihtiyacın var?" ruh hâli seçimini metin verisiyle destekler.
- **Okuma penceresinde yıldız tozu:** Her masalın TF-IDF anahtar sözcükleri, tema izi, karakterlerin Vikipedi kartı ve "Yakın yıldız" (en benzer masal) önerisi. Analiz, okuma deneyiminin içine yerleşir.
- **05 / Gökyüzü kütüphanesi:** 20 masal karakteri için Vikipedi'den canlı bilgi, serbest arama kutusu ve isteklerin durumunu gösteren API günlüğü.

### Gölge oyunu sürümü: etkileşimli eklemeler

Bütün çizimler ve sesler kodla üretilir; harici kütüphane, görsel ya da ses dosyası kullanılmaz.

| Özellik | Ziyaretçi ne yapar? | Nasıl çalışır? (`index.html` içindeki bölüm) |
|---|---|---|
| Gölge perdesi | Masalı okurken üstteki perdede Karagöz tarzı kuklalar sahneyi oynar; kuklaya dokununca konuşur | SVG kuklalar, 11 dekor, paragraf başına bir sahne (1, 2 ve 3/7) |
| Yol ayrımı ve masal burcu | Masalın ortasında bir seçim yapar; 3 seçimden sonra pasaportta burcu çıkar | Seçimler `localStorage` içinde akıl, kalp, cesaret puanına dönüşür (4/7) |
| Ses ve sesli okuma | "Sesi aç" ile hicaz ezgisi ve ortam sesi, "Dinle" ile Türkçe okuma | Web Audio API ve `speechSynthesis` (5/7). Türkçe sesi olmayan tarayıcıda uyarı gösterilir |
| Gökküre | 12 masalı taşıyan küreyi sürükleyip çevirir | Üç boyutlu noktaların döndürülüp Canvas'a izdüşümü; ipler kosinüs benzerliğinden gelir (6/7) |
| Ay perdesi | Giriş ekranında yürüyen kuklaya dokunur, o masal açılır | CSS animasyonu ve Canvas yıldızlar (6/7) |
| Kehanet kartları | Üç kapalı karttan birini çevirir | CSS 3B dönüş, rastgele karıştırma (7/7) |
| Yıldız tozu bilmecesi | Anahtar sözcüklerden masalı tahmin eder, puan toplar | Colab'daki TF-IDF anahtar sözcükleri (7/7) |

Kuklaların sözleri, seçim soruları ve burç yazıları site için eklenmiştir; masal metinleri değişmemiştir. Hareketi azalt ayarı açık olan cihazlarda animasyonlar durur.

### 2. Google Colab ile metin analizi

Defter, masalları doğrudan bu depodaki [`data/masallar.json`](data/masallar.json) dosyasından okur (sitedeki metinle birebir aynı). Adımlar:

1. Türkçeye özel küçük harf dönüşümü, NLTK `RegexpTokenizer` ile sözcüklere ayırma, NLTK Türkçe durak sözcük listesi (+ masala özgü ekler)
2. F5 kök bulma (Türkçe için ilk 5 harf; *orman/ormancı* gibi karakter adlarına istisna listesi)
3. Temel istatistikler: kelime, cümle (NLTK `sent_tokenize`), sözcük çeşitliliği (TTR)
4. Kelime sıklığı (`FreqDist`), genel ve masal bazında kelime bulutları
5. TF-IDF ile anahtar kelime çıkarımı ve ısı haritası
6. Kosinüs benzerliği ile masallar arası karşılaştırma; Zekâ türü ↔ diğer türler ayırt edici sözcükler
7. Karakter haritası ve tema sözlüğü ile tema yoğunluğu
8. PCA ile Plotly etkileşimli "Masal Galaksisi"
9. Sonuçların `analiz_sonuclari.json` olarak siteye aktarılması

Öne çıkan bulgular: en sık sözcük **tilki** (17, iki masalda); en benzer çift *Kaplumbağa ile Tilki ↔ İnatçı Keçi* (0,16, ortak tilki karakteri); zekâ masallarında iki karşıt karakter ve *yalan/söz* sözcükleri, diğer türlerde *yardım, çocuk, aile* öne çıkıyor; **Aile** teması beş masalda baskın.

### 3. API: Vikipedi (MediaWiki Action API)

- **Ne işe yarar?** Vikipedi maddelerinin özetini, görselini ve bağlantısını JSON olarak verir.
- **Neden?** Ücretsiz, anahtar gerektirmez, Türkçe içerik sunar ve `origin=*` parametresiyle tarayıcıdan doğrudan çağrılabilir (CORS). Masal okuyan kişinin hikâyedeki hayvanı ya da kişiyi gerçek dünyada tanımasını sağlar; sitenin "keşif" amacına hizmet eder.
- **Nasıl çalışır?** `fetch()` → `https://tr.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages&titles=Tilki&origin=*…` → JSON'dan özet (3 cümle), görsel ve adres alınır → karakterin geçtiği masallar sitenin kendi verisinden eklenir → kart çizilir. Sonuçlar bellekte saklanır; 8 saniyelik zaman aşımı ve hata mesajı vardır. Madde bulunamazsa ya da anlam ayrımı sayfasıysa arama (`generator=search`) ile yedek istek gönderilir.
- İnternet olmadan site ve masallar çalışmaya devam eder; yalnızca ansiklopedi kartı uyarı gösterir. Vikipedi içerikleri CC BY-SA 4.0 lisanslıdır.

### Dosya yapısı

```
index.html                  Site (içsel CSS + JavaScript, analiz sonuçları gömülü)
data/masallar.json|csv      12 masalın metinleri (analiz girdisi)
final/masal_analizi.ipynb   Google Colab metin analizi defteri (çıktılarıyla)
assets/analiz/              Defterin ürettiği grafikler, kelime bulutları, Plotly HTML, analiz_sonuclari.json
```

## Site özellikleri (vize)

- 12 Türk masalı, yıldız haritası ve okuma penceresi
- Başlık, açıklama ve masal metni içinde arama; tür ve favori filtresi
- Ruh hâline göre masal keşfi, günün masalı ve kehanet kartları
- Favori yıldızlarını ve okunan masalları tarayıcıda saklama; masal pasaportu
- Masaüstü ve mobil ekranlara uyumlu tasarım
- HTML, CSS ve JavaScript tek `index.html` dosyasında; harici kütüphane veya yazı tipi kullanılmıyor (finalde yalnızca Vikipedi API'si için internet gerekir)

## Haftalık çalışmalar

`weekly-submissions/` klasöründe 1–6. haftaların açıklamaları ve görsel kanıtları yer alır. Öğrenci beyanına göre 1., 2. ve 3. haftalarda derse katılım sağlanmış; 4., 5. ve 6. haftalar iş nedeniyle telafi edilmiştir. Rapor, sağlanan görsel kanıtlarla belgelenen bu altı haftayı kapsar.

## Masal kaynakları ve metinler

Masal başlıkları ve yazar/derleyen bilgileri, Atatürk Kültür Merkezi Başkanlığı'nın **Türk Masal Külliyatı I** kapsamındaki sağlanan PDF dosyalarına göre listelenmiştir. 12 masalın metinleri öğrenci tarafından kendi cümleleriyle yazılmıştır.

## Yapay zekâ kullanımı

Tasarım ve kod geliştirme, etkileşim fikirleri, hata ayıklama ve rapor düzenleme süreçlerinde yapay zekâ desteğinden yararlanılmıştır. Final aşamasında Colab defterinin, analiz bölümlerinin ve Vikipedi entegrasyonunun kodlanmasında da yapay zekâ (Claude) desteği alınmıştır. Gölge oyunu sürümündeki kuklalar, sahneler, kukla sözleri, seçim soruları ve etkileşim kodları da yapay zekâ (Claude) desteğiyle hazırlanmıştır. Masal metinleri öğrenci tarafından yazılmıştır. Proje sahibi, kullandığı kodun işleyişini sunumda açıklamalıdır.

## Final teslim öncesi kontrol

- Final videosu 8–12 dakika olmalı, YouTube'da Listelenmemiş ya da Herkese açık olmalı; bağlantı bu README'ye ve teslim belgesine eklenmeli.
- Colab bağlantısı gizli pencerede açılıyor mu, "Çalışma zamanı → Tümünü çalıştır" hatasız bitiyor mu kontrol edilmeli.
- Canlı sitede "Gökyüzü kütüphanesi" bölümünde bir karaktere tıklanınca Vikipedi kartı geliyor mu kontrol edilmeli.

## Vize teslim notları

- Sunum videosu bağlantısı rapor kapağına ve bu README dosyasına eklendi: https://youtu.be/yj3fj8zpzHg. Nihai teslimden önce videonun 12–18 dakika aralığında olduğu, Listelenmemiş veya Herkese açık göründüğü ve bağlantının açıldığı kontrol edilmelidir.
- Haftalık kesin tarihler ekran görüntülerinden doğrulanamayan yerlerde yazılmamıştır; 21.10.2026 tarihi yalnızca 6. hafta ekran görüntüsünde görünür.
- MEBİS'e yalnızca nihai rapor PDF'i yüklenmelidir; ZIP ve HTML yüklenmemelidir.
