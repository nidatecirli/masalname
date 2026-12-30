# MASALNAME — Kaybolan Hikâyeler Atlası

MASALNAME, Türk halk anlatılarını kesilip yapıştırılmış bir kolaj dünyasında keşfetmeye davet eden tek sayfalı bir web projesidir. Vize projesi olarak hazırlanan site, final projesinde **metin analizi, veri görselleştirme ve API entegrasyonu** ile genişletilmiştir.

- **Canlı site:** https://nidatecirli.github.io/masalname/
- **GitHub deposu:** https://github.com/nidatecirli/masalname
- **Final sunum videosu:** _(YouTube bağlantısı buraya eklenecek)_
- **Google Colab analiz defteri:** [final/masal_analizi.ipynb](https://colab.research.google.com/github/nidatecirli/masalname/blob/main/final/masal_analizi.ipynb)
- **Vize sunum videosu:** https://youtu.be/yj3fj8zpzHg

## Final projesi (2026-2027 Güz)

| Bileşen | Ne yapıldı | Sitede nerede? |
|---|---|---|
| Web sayfasının geliştirilmesi | İki yeni bölüm (Yıldız tozu, Gökyüzü kütüphanesi), okuma penceresine "yıldız tozu" eki, menüye yeni bağlantılar; kod üç dosyaya ayrıldı | `index.html`, `style.css`, `script.js` |
| Metin analizi (Colab) | pandas, NLTK, scikit-learn ile kelime sıklığı, TF-IDF anahtar kelime, kosinüs benzerliği, tür karşılaştırması, tema sözlüğü | [`final/masal_analizi.ipynb`](final/masal_analizi.ipynb) |
| Görselleştirme | Matplotlib, Seaborn, WordCloud ve Plotly ile 10 grafik; sitede kelime çubukları, portal biçimli kelime bulutu, masal galaksisi, tema pusulası | [`assets/analiz/`](assets/analiz/) |
| API entegrasyonu | Vikipedi (MediaWiki) API: masal karakterlerinin ansiklopedi kartları, serbest arama, API günlüğü | "Gökyüzü kütüphanesi" bölümü ve okuma penceresi |

### 1. Siteye eklenenler ve nedenleri

- **Yıldız tozu:** Colab'daki analizin sonuçları sitenin kolaj diliyle sunulur. Dört özet sayı (12 masal, 1.755 kelime, 959 farklı sözcük, 10,4 kelimelik ortalama cümle), en sık 12 sözcüğün yırtık kâğıt çubukları (bir sözcüğe dokununca arşivde aranır), portal biçimli kelime bulutu.
- **Masal galaksisi:** Her masal, TF-IDF + PCA ile elde edilen konumuna yerleştirilir; kesik çizgiler her masalı en benzer masalına bağlar. Kullanıcıya tür filtresinin dışında **benzerliğe göre gezinme** imkânı verir. Bir kareye dokununca masal açılır.
- **Tema pusulası:** Akıl, İyilik, Korku, Hırs, Aile temalarının her masaldaki yoğunluğu. Vizedeki ruh hâli seçimini metin verisiyle destekler.
- **Okuma penceresinde yıldız tozu:** Her masalın TF-IDF anahtar sözcükleri, tema izi, karakterlerin Vikipedi kartı ve en benzer masal önerisi. Analiz, okuma deneyiminin içine yerleşir.
- **Gökyüzü kütüphanesi:** 20 masal karakteri için Vikipedi'den canlı bilgi, serbest arama kutusu ve isteklerin durumunu gösteren API günlüğü.

### Kolaj sürümü: tasarım ve etkileşim

Site yırtık kâğıt, bant, polaroid, kırmızı ip ve gazeteden kesilmiş harflerle el yapımı bir kolaj gibi kuruldu. Kuklalar ve sahneler SVG olarak kodla çizilir; harici JavaScript kütüphanesi kullanılmaz.

| Özellik | Ziyaretçi ne yapar? | Nasıl çalışır? (`script.js` içindeki bölüm) |
|---|---|---|
| Yırtılan afiş | Girişteki afişi yukarıdan tutup aşağı doğru yırtar, arkasından masal alayı çıkar | İki yarının `clip-path` çokgeni imlecin konumundan her karede yeniden hesaplanır (6/8) |
| Masal panosu | Polaroidleri sürükler, fırlatır; kırmızı ipleri çeker, her ip kendi notasını çalar | İpler Verlet yöntemiyle hesaplanan 13 noktalı zincirlerdir; çoğu ip Colab'daki kosinüs benzerliğinden gelir, üçü panonun köşelerini birbirine bağlar (7/8) |
| Hangisiyim? | Baş, gövde ve ayak şeritlerini kaydırıp masallarda olmayan melez bir kahraman yapar | Kuklalar üç parçaya ayrılır, hecelerden yeni bir ad ve tanıtım cümlesi üretilir (7/8) |
| Makas masası | Bir sahneden istediği parçayı çizerek keser, sayfaya yapıştırır, söz ekler, parçalardan masal uydurur, kolajını PNG indirir | Sahne SVG'den Canvas'a çevrilir, çizilen yol kırpma maskesi olur (8/8) |
| Kolaj kukla sahnesi | Masalı okurken kuklalar sahneyi oynar; dokununca konuşur | SVG kuklalar, 11 dekor, paragraf başına bir sahne (1, 2 ve 3/8) |
| Yol ayrımı ve masal burcu | Masalın ortasında seçim yapar; 3 seçimden sonra burcu çıkar | Seçimler `localStorage` içinde akıl, kalp, cesaret puanına dönüşür (4/8) |
| Ses ve sesli okuma | "Sesi aç" ile hicaz ezgisi, "Dinle" ile masalın okunması | Ezgi ve efektler Web Audio API ile üretilir. Masalları, hazır anlatıcı kayıtları (`assets/ses/`) okur; kayıt açılmazsa `speechSynthesis` cihazdaki en doğal Türkçe sesle, cümle cümle okur (5/8) |
| Kehanet kartları ve bilmece | Kapalı kart çevirir; anahtar sözcüklerden masalı tahmin eder | CSS 3B dönüş; Colab'daki TF-IDF anahtar sözcükleri (8/8) |

Kuklaların sözleri, seçim soruları, burç ve melez kahraman yazıları site için eklenmiştir; masal metinleri değişmemiştir. Hareketi azalt ayarı açık olan cihazlarda animasyonlar durur.

Yazı tipleri depoda durur: Anton, Caveat ve Inter (SIL Open Font License 1.1). Kâğıt dokuları bu proje için kodla üretilmiştir (`assets/kolaj/`).

**Anlatıcı sesi yapaydır.** 48 kayıt (12 masal × 4 bölüm), [Gece-1](https://huggingface.co/baranyalcin/Gece-1) Türkçe konuşma modeliyle (Baran Yalçın, CC BY 4.0) bilgisayarda üretilmiştir. Her cümle üç kez okutulmuş, tonu en canlı okuma seçilmiş, aralara nefes payı konmuştur.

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
index.html                  Sayfanın iskeleti ve metinleri (HTML)
style.css                   Bütün görünüm: renkler, yerleşim, mobil uyum (harici CSS)
script.js                   Bütün etkileşim: masallar, kuklalar, ipler, API (harici JavaScript)
haftalik-katkilar/          8. haftadan son haftaya telafi çalışmaları
weekly-submissions/         1-6. hafta çalışmaları
data/masallar.json|csv      12 masalın metinleri (analiz girdisi)
final/masal_analizi.ipynb   Google Colab metin analizi defteri (çıktılarıyla)
assets/ses/                 Masalların yapay anlatıcı kayıtları (MP3)
assets/kolaj/               Yazı tipleri ve kâğıt dokuları
assets/analiz/              Defterin ürettiği grafikler, kelime bulutları, Plotly HTML, analiz_sonuclari.json
```

### Harici CSS ve JavaScript

Vizede bütün kod tek `index.html` dosyasındaydı. Finalde üçe ayrıldı: HTML içeriği, CSS görünümü, JavaScript davranışı taşır. `index.html` ötekileri şu iki satırla çağırır:

```html
<link rel="stylesheet" href="style.css">
<script src="script.js"></script>
```

Böylece renk değiştirmek için yalnızca `style.css`, bir etkileşimi düzeltmek için yalnızca `script.js` açılır. `script` satırı sayfanın sonundadır, çünkü kod çalıştığında HTML öğelerinin hazır olması gerekir.

### Kalite kontrolü

Site Playwright ile masaüstü, iPad Mini, iPhone 13 ve Pixel 7 boyutlarında denendi: yatay taşma, JavaScript hatası ve kırık dosya çıkmadı. Eksik olan canonical ve paylaşım (Open Graph) etiketleri eklendi. Rapor ve kod: [`haftalik-katkilar/son-hafta-kalite-kontrol/`](haftalik-katkilar/son-hafta-kalite-kontrol/).

## Site özellikleri (vize)

- 12 Türk masalı, masal panosu (vizede yıldız haritası) ve okuma penceresi
- Başlık, açıklama ve masal metni içinde arama; tür ve favori filtresi
- Ruh hâline göre masal keşfi, günün masalı ve kehanet kartları
- Favori masalları ve okunan masalları tarayıcıda saklama; masal pasaportu
- Masaüstü ve mobil ekranlara uyumlu tasarım
- HTML, CSS ve JavaScript üç ayrı dosyada (`index.html`, `style.css`, `script.js`); harici kütüphane kullanılmıyor, yazı tipleri depodan yüklenir (finalde yalnızca Vikipedi API'si için internet gerekir)

## Haftalık çalışmalar

8. haftadan son haftaya kadarki telafi çalışmaları, "Raw graph svg" ödevi ve kalite kontrolü [`haftalik-katkilar/`](haftalik-katkilar/) klasöründedir. Her çalışma kendi klasöründe, kısa açıklamasıyla durur.

`weekly-submissions/` klasöründe 1–6. haftaların açıklamaları ve görsel kanıtları yer alır. Öğrenci beyanına göre 1., 2. ve 3. haftalarda derse katılım sağlanmış; 4., 5. ve 6. haftalar iş nedeniyle telafi edilmiştir. Rapor, sağlanan görsel kanıtlarla belgelenen bu altı haftayı kapsar.

## Masal kaynakları ve metinler

Masal başlıkları ve yazar/derleyen bilgileri, Atatürk Kültür Merkezi Başkanlığı'nın **Türk Masal Külliyatı I** kapsamındaki sağlanan PDF dosyalarına göre listelenmiştir. 12 masalın metinleri öğrenci tarafından kendi cümleleriyle yazılmıştır.

## Yapay zekâ kullanımı

Projenin yaratıcı yönü ve son kararlar bana aittir. Kolaj yaklaşımını ben belirledim, görsel dil kendi portfolyomdaki kolaj çalışmalarımdan yola çıktı. Yıldız haritası yerine daha özgün etkileşimler ve daha insani bir anlatıcı sesi istedim, sürümleri deneyip geri bildirim verdim ve yayına onay verdim. Masal metinlerini kendi cümlelerimle yazdım.

Yapay zekâdan (Claude) bu yönü uygulamaya dökerken destek aldım: kodlama, Colab defteri, API entegrasyonu, etkileşim önerileri, kukla ve sahne çizimleri, kukla sözleri, seçim soruları, belge düzenleme. Anlatıcı sesi Gece-1 modeliyle üretilmiştir.

## Final teslim öncesi kontrol

- Final videosu 8–12 dakika olmalı, YouTube'da Listelenmemiş ya da Herkese açık olmalı; bağlantı bu README'ye ve teslim belgesine eklenmeli.
- Colab bağlantısı gizli pencerede açılıyor mu, "Çalışma zamanı → Tümünü çalıştır" hatasız bitiyor mu kontrol edilmeli.
- Canlı sitede "Gökyüzü kütüphanesi" bölümünde bir karaktere tıklanınca Vikipedi kartı geliyor mu kontrol edilmeli.

## Vize teslim notları

- Sunum videosu bağlantısı rapor kapağına ve bu README dosyasına eklendi: https://youtu.be/yj3fj8zpzHg. Nihai teslimden önce videonun 12–18 dakika aralığında olduğu, Listelenmemiş veya Herkese açık göründüğü ve bağlantının açıldığı kontrol edilmelidir.
- Haftalık kesin tarihler ekran görüntülerinden doğrulanamayan yerlerde yazılmamıştır; 21.10.2026 tarihi yalnızca 6. hafta ekran görüntüsünde görünür.
- MEBİS'e yalnızca nihai rapor PDF'i yüklenmelidir; ZIP ve HTML yüklenmemelidir.
