# DESIGN.md — Tasarım Sistemi ve Görsel Kimlik Rehberi

Bu belge, **babacan.me** portfolyo sitesinin görsel tasarım dilini, renk paletini, tipografi hiyerarşisini ve boşluk kurallarını tanımlar. Kod tabanında bu değerler doğrudan yazılmaz; `DesignSystem/` dizinindeki merkezi TypeScript enum'ları üzerinden kullanılır.

---

## 1. Marka ve Tasarım Felsefesi

- **Konsept:** "Point Cloud" (nokta bulutu). Sahibinin GitHub profil fotoğrafındaki LiDAR tarama estetiğinden gelir: siyah zemin, yalnızca beyaz noktalardan oluşan biçimler, kenarlarından toz gibi dağılan parçacıklar.
- **Estetik Yaklaşım:** Tek renk (siyah, gri, beyaz); renkli vurgu yoktur, vurgu ışıktan, yani en parlak beyazdan gelir. Hero'da grafik yoktur, sahneyi nokta matris ad taşır; bölüm ayırıcıları ve kayıt satırları noktalı çizgidir (`border-dotted`), katkı takvimi ve dil lejantı yuvarlak noktalardır. Projeler kendi ekranlarıyla görünür (mağaza görselleri ve site görüntüleri); ekranlar kendi renklerinde kalır, sitenin geri kalanı tek renktir. Proje başına paylaşım görseli yoktur.
- **Ton ve Duygu:** Sessiz özgüven; karanlık, teknik ve taranmış bir atmosfer.
- **Hero:** Tam ekran bir tarama sahnesi. Nokta bulutu sağda sahneyi kaplar, nokta matris ad sol altta durur, değerler sağ altta noktalı çizgiyle hizalanmış bir tarama raporu gibi okunur. Dört köşede kadraj işaretleri vardır.
- **Doku:** Sayfa zemininde 24px aralıklı soluk bir nokta ızgarası (`Texture.DotField`) bulunur. Ana sayfadaki proje kayıtları çerçevesiz ve görselsizdir; ekranlar Projeler sayfasında ve proje sayfasında görünür. Doto yazılar (BSB monogramı, Hero adı, bölüm ve sayfa başlıkları) ekrana girince el yazısı gibi noktası noktasına yazılır: harfler soldan sağa, her harfte kalem sol üstten başlayıp en yakın noktaya gider, yeni nokta kısa bir parıltıyla belirir. Yazma, yazı ekranda en az %90 görünür olduğunda başlar (harf başına 300 ms, en fazla 4,5 sn; Hero adı %10 daha kısa); bir kez yazılan yazı kaydırınca silinmez. Sonra birkaç nokta rastgele ve hafifçe söner; sönme sıklığı nokta sayısıyla orantılıdır, küçük yazıda seyrek kalır (`TwinkleDots`, `Utils/dotScan.ts`). Hareketi azaltma açıkken ikisi de çalışmaz ve yazı doğrudan görünür.
- **Hedef Kitle:** Açık kaynak geliştiricileri, ürünleri merak eden kullanıcılar ve teknik yöneticiler. Süsten ziyade netlik ve içerik derinliği ön plandadır.

---

## 2. Renk Paleti

Tüm yüzeyler siyah ve nötr gri tonlar üzerine kuruludur; renk yalnızca hata durumlarında görünür.

| Rol / Token | Değer | Kullanım Amacı |
| :--- | :--- | :--- |
| **Primary** | `#FAFAFA` | Taramanın en parlak noktası. Birincil eylem (beyaz zemin, siyah yazı), durum etiketleri, etkin filtre, hover ve katkı takviminin en yüksek basamağı. |
| **PrimaryContainer** | `#262626` | Dolgulu ikincil butonlar ve etkileşimli kart alanları. |
| **OnPrimaryContainer** | `#D9D9D9` | Koyu butonlar üzerindeki metinler ve vurgu etiketleri. |
| **Background** | `#000000` | Sayfanın siyah zemini. |
| **Surface** | `#0A0A0A` | Ana içerik tuvali ve bölüm zeminleri. |
| **SurfaceContainer** | `#111111` | Kartlar, istatistik kutuları ve içerik blokları. |
| **SurfaceContainerHigh** | `#161616` | Vurgulu katmanlar ve açılır paneller. |
| **SurfaceContainerHighest** | `#202020` | Hover kartları, modallar ve katkı takviminin boş noktaları. |
| **OnSurface** | `#EDEDED` | Ana metinler ve başlıklar. |
| **OnSurfaceVariant** | `#A6A6A6` | İkincil metinler, etiketler ve meta veriler. |
| **OnSurfaceMuted** | `#8F8F8F` | Silik detay metinleri ve tarih bilgileri. |
| **Outline** | `#2E2E2E` | İnce yapısal ayırıcı çizgiler ve kaydırma çubuğu. |
| **Contribution** | `#6B6B6B` / `#8C8C8C` / `#BDBDBD` | Katkı takviminin ara basamakları; boş noktaya karşı en az 3:1 kontrast. |
| **Error** | `#F87171` | Hata durumları ve uyarı mesajları. |
| **ErrorContainer** | `#7F1D1D` | Hata bildirim zeminleri. |
| **OnErrorContainer** | `#FECACA` | Hata bildirim metinleri. |

---

## 3. Tipografi Hiyerarşisi

Sitede üç yazı tipi ailesi kullanılır:
- **Doto:** Nokta matris yazı tipi. Yalnızca Hero'daki ad, ana sayfa bölüm başlıkları ve sayfa başlıkları için (`HeadingVariant.Scan`, `HeadingVariant.PageTitle`), 700 kalınlıkta. next/font/google ile derleme zamanında indirilip siteyle birlikte sunulur.
- **Inter:** Genel iletişim, başlıklar ve gövde metinleri için nötr ve sistemik font.
- **JetBrains Mono:** Etiketler, tarihler, bölüm numaraları ve teknik veriler için terminal fontu.

| Kademe | Yazı Tipi | Boyut | Kalınlık | Satır Yüksekliği | Harf Aralığı |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Large** | Inter | 64px | SemiBold (600) | 1.1 | -0.04em |
| **Display Mobile** | Inter | 40px | SemiBold (600) | 1.2 | -0.02em |
| **Headline Medium** | Inter | 32px | SemiBold (600) | 1.3 | -0.02em |
| **Body Large** | Inter | 18px | Regular (400) | 1.6 | 0 |
| **Body Medium** | Inter | 16px | Regular (400) | 1.6 | 0 |
| **Label Mono** | JetBrains Mono | 14px | Medium (500) | 1.4 | 0.02em |

- Etiketler, butonlar ve başlıklar **cümle düzeninde** yazılır (`Çalışmaları incele`, `Dil dağılımı`). CSS `uppercase` ve geniş harf aralığı (`tracking-widest`) kullanılmaz; metin veride nasıl yazıldıysa öyle görünür.
- Inter ve JetBrains Mono kalınlıkları 400, 500 ve 600 ile sınırlıdır; noktaların okunması için Doto başlıklar 700'dür. İstatistik rakamları 500, başlıklar 600'dür.

---

## 4. Yerleşim ve Boşluk Kuralları (Layout & Spacing)

- **Temel Ölçek:** 8px doğrusal ızgara (linear scale).
- **Maksimum Kapsayıcı Genişliği:** 1530px.
- **Kenar Boşlukları (Margins):** Mobilde 12px, masaüstünde 20px (akışkan ölçekle geniş ekranlarda 40px'e kadar genişler).
- **Bölüm Boşlukları (Section Gap):** 120px (~10vh dinamik boşluk).
- **Hero Başlık Ölçeği:** Akışkan (`clamp(48px, 8.5vw, 128px)`).
- **Minimum Dokunma Hedefi:** Erişilebilirlik (a11y) gereği tüm buton ve bağlantılar en az 36px dokunma alanına sahip olmalıdır.

---

## 5. Katmanlama ve Derinlik (Elevation & Depth)

Ağır gölgeler yerine **tonlama katmanları (tonal layering)** ile derinlik oluşturulur. Renkli gölge, glow, hover'da yukarı kalkma (`translateY`) ve büyüme (`scale`) kullanılmaz; hover yalnızca renk ve zemin değişimidir (`transition-colors`). Kart içi kenarlıklar metin renginin %10'u (`border-on-surface/10`) olan nötr ince çizgilerdir; bölüm ayırıcıları ve kayıt satırları %25 opaklıkta noktalı çizgidir (`border-dotted border-on-surface/25`), proje dizini satırı hover'da düz çizgiye döner:

1. **Zemin (Base):** `#000000` — Sayfa gövdesi.
2. **Yüzey (Surface):** `#0A0A0A` — Bölüm zeminleri.
3. **Kapsayıcı (Container):** `#111111` — Kartlar ve istatistik blokları.
4. **Yükseltilmiş (Raised):** `#202020` — Üzerine gelinen kartlar ve modal panelleri.
5. **Gezinme:** Çubuk yoktur. Logo, dil ve CV, zeminsiz ve kenarlıksız bir mono HUD satırıdır; sabitlenmez, sayfayla birlikte kayar. Her sayfada aynı iç boşlukla durur, logo sayfa değişince kaymaz: ana sayfada Hero'nun kadraj köşelerinin içine girer, alt sayfaların içeriği de aynı hizadan başlar.

---

## 6. Biçim ve Köşe Yuvarlaklığı (Shapes & Radii)

Mimari ve ızgara odaklı havayı korumak için köşe yuvarlaklıkları kasıtlı olarak minimal tutulur:
- **Varsayılan Köşe Yuvarlaklığı:** `0.125rem` (2px). Kartlar, butonlar, etiketler ve görsel çerçeveleri bu değeri kullanır.
- **İç içe köşeler:** İç yarıçap, dış yarıçaptan aradaki boşluk çıkarılarak bulunur (ekran görüntüsü çerçevesi `rounded-2xl`, içindeki görsel `rounded-lg`).
- **İmza:** Madde işaretleri 6px beyaz karedir (`size-1.5 bg-primary`). Veri hücreleri de köşesiz karedir: katkı takvimi kartı doldurana kadar büyüyen kare hücrelerden oluşur; dil dağılımı her dil için ayrı satırda 50 karelik (dar ekranda 25) bir terminal histogramıdır, en küçük pay da en az bir kare alır.

---

## 7. Temel Bileşen Standartları

- **Üst Gezinme (Navigation):** Çubuksuz HUD satırı; solda Doto `BSB` monogramı, sağda `EN · CV indir` düz mono bağlantılar (en az 36px dokunma yüksekliği).
- **Yayınlar:** Her kitap noktalı çizgilerle ayrılmış bir katalog kaydı satırıdır; kapak görseli yoktur. Geniş ekranda üç sütun: solda başlık ve `Status` etiketi, ortada özet ve kare işaretli temalar, sağda Hero'daki okuma değerleri gibi noktalı çizgiyle hizalı `Tür / Biçim / Başvuru` satırları ve sağ alt köşede `Outline` dış bağlantı. 1024px altında tek sütuna iner.
- **Hakkımda:** Aynı üç sütunlu kayıt, bağlantısız: solda büyük tek cümle, ortada kısa giriş ve üç kare madde (stüdyo, kendi zamanı, roman), sağda `Görev / Başlangıç / Okul / Bölüm` okuma satırları. Konum İletişim'de olduğu için burada yoktur.
- **Alt Bilgi (Footer):** Üst gezinmeyle aynı çubuksuz HUD satırı, üst kenarlık yok: solda aynı `BSB` monogramı (görününce yazılır), sağda `Projeler · CV · İletişim · © 2026` düz mono bağlantılar. İletişim bölümü ana sayfada hemen üstte olduğu için İletişim bağlantısı yalnızca diğer sayfalarda görünür.
- **Seçilmiş Çalışmalar:** Tek öne çıkan proje (Mythos) Yayınlar'la aynı üç sütunlu katalog kaydıdır: başlık ve `Status`, özet ve üç kare işaretli madde, `Rol / Yıl / Teknoloji` okuma satırları, sağ altta `GitHub'da gör` ve `İncele`. Diğerleri aynı üç sütuna oturan tek satırlık dizindir (ad · özet · `durum · yıl`); satırın tamamı bağlantıdır, hover'da ad beyazlaşır ve üst çizgi düzleşir. Kategori ve teknoloji etiketi gösterilmez. Bölüm, Hero okumasıyla aynı noktalı çizgili satırlarla biter (`garage.ist projeleri / Yayınlanan ürünler / Tüm projeler`); sayılar veriden hesaplanır. Yükselme, gölge ve ışıma yoktur.
- **Projeler Sayfası (ekran duvarı):** Doto başlık (`Projeler`, ana sayfa bölüm başlıklarıyla aynı akışkan ölçek) ve tek cümlelik giriş. Altında ana sayfadaki okumanın aynısı üç noktalı çizgili satır (`garage.ist projeleri / Yayınlanan ürünler / Tüm projeler`) filtre işi görür: seçili satırın yazısı en parlak beyaza döner, çizgisi düzleşir; seçim adrese `?filter=` olarak yazılır. Projeler 1 / 2 / 3 sütunlu bir ızgarada kendi ekranlarıyla durur: 16:9 çerçevede telefon projelerinde ilk üç mağaza görseli yan yana ve alttan kesik, web projelerinde site görüntüsü üstten hizalı; ekranı olmayan projede çerçevede yalnızca Doto ad yazar (diyagram kart boyutunda okunmadığı için proje sayfasındadır). Çerçevenin altında ad, sağda mono durum ve chevron, altında tek cümlelik özet. Hover'da yalnızca çerçeve çizgisi ve ad aydınlanır; gölge ve büyüme yoktur. Sıra: telefon ekranlı, site görüntülü, diyagramlı, yalnızca adlı; aynı türde öne çıkan proje (Mythos) ve yayınlananlar önce (`DIRECTORY_ORDER`).
- **Proje Sayfası:** Ekranlarla açılır, metin altta ve kısadır. Doto başlığın altında `Status` etiketi ve mono tür, Lead boyutunda tek cümlelik özet; sağda (dar ekranda altında) `GitHub'da gör` ve mağaza ya da site bağlantısı. Hemen ardından sahne: telefon projelerinde mağaza görselleri karuseli, web projelerinde tam genişlikte site görüntüsü, ekranı olmayan projede mimari diyagram; yalnızca adı olan projede sahne yoktur. Noktalı çizginin altında iki kısım: solda yapışkan künye (`Rol / Yıl`, stüdyo projelerinde `Stüdyo` okuma satırları ve `·` ile ayrılmış teknoloji listesi), sağdaki iki sütunda açıklama ve okuma genişliğinde 16px bölümler (`Öne çıkanlar`, `Genel bakış`, `Problem`, `Yaklaşım`, `Mimari`, `Ödünleşimler`); ekranı olan projede diyagram mimari metninin altındadır. Sayfa, solda `Tüm projeler` dönüşü ve sağda ekran duvarındaki kartıyla `Sonraki proje` ile biter; sıra Projeler sayfasındaki sıradır.
- **Hareket:** Tek ivmelenme eğrisi (`MotionEasing.OutExpo`), hover ve geri bildirim 150ms (`MotionDuration.Fast`). Kaydırma tamamen tarayıcınındır: JS kaydırma kütüphanesi yoktur; sayfa içi bağlantılar `<html>` üzerindeki `motion-safe:scroll-smooth` ile tarayıcının yerel yumuşak kaydırmasıyla gider, fare tekerleği ve dokunmatik kaydırma tarayıcının kendi ayarına göre davranır. Bölümler kaydırırken 8px yükselerek belirir. Hero'daki kaydırma göstergesi (nokta matris çift ok) ve nokta matris yazıların yanıp sönmesi sürekli döner; ikisi de yalnızca hareketi azaltma tercihiyle durur.
- **Mimari Diyagramlar:** Önceden üretilmiş optimize SVG formatında satır içi sunum. Renkler paletten gelir: kutu zemini `SurfaceContainer` (`#111111`), yazı `OnSurface` (`#EDEDED`), kenarlık, ok ve çizgiler `OnSurfaceVariant` (`#A6A6A6`); gölge yoktur. Bir diyagram Mermaid'den yeniden üretilirse bu renkler korunmalıdır.
- **Görseller:** WebP formatı, tembel yükleme (lazy loading), kayma engelleme için sabit en-boy oranı.
- **Modal Panelleri:** Ekranı kaplayan yarı saydam zemin, en fazla 672px panel genişliği, dışına tıklamayla veya ESC tuşuyla kapanma.
- **İletişim Bölümü:** Kenarlıklı doğrudan bağlantı kartları ızgarası (form içermez).
