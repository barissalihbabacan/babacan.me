# Barış Salih Babacan

**Sistem Yazılımı Geliştiricisi — Rust · Swift · TypeScript**

İstanbul, Türkiye (uzaktan çalışmaya açık, AB/ABD saat dilimi örtüşmesi) | +90 543 897 5759 | barissalih@babacan.me
linkedin.com/in/barissalihbabacan | github.com/barissalihbabacan | babacan.me

---

### ÖZET

Rust ile yerel-öncelikli altyapı geliştiren; gömülü sistemler, ağ protokolü tersine mühendisliği ve native uygulamalar alanlarında üretim deneyimi olan sistem yazılımı geliştiricisi. App Store'da 2.3 sürümüne ulaşan oyun temelli öğrenme platformu Sortify dahil birçok ürünü yayına aldı; 10 binden fazla indirilen Android kumanda uygulaması +TV için Philips TV'lerin belgelenmemiş JointSpace API'sini tersine mühendislikle çözdü; üç eğitim-öğretim yılı boyunca günlük 120–150 kullanıcıya hizmet veren donanımlı bir geçiş kontrol sistemi teslim etti.

### YETKİNLİKLER

- **Sistemler & Protokoller:** Rust, içerik-adresli depolama (BLAKE3), Unix domain socket, JSON-RPC, IPC ve sidecar süreçler, HTTP Digest kimlik doğrulama, mDNS/DIAL cihaz keşfi, seri iletişim ve gömülü sistemler (Arduino), Git iç yapısı
- **Diller:** Rust, Swift, TypeScript, JavaScript, Kotlin, C++, Python, SQL
- **Apple & Masaüstü:** SwiftUI, MVVM, Swift Package Manager, Tauri, App Store yayın süreci
- **Arka Uç & Web:** Node.js, Express, React, Next.js, Firebase (Firestore, Functions, Auth), MongoDB, SQLite, D3.js, HTML5 Canvas
- **Pratik & Araçlar:** Git, GitHub Actions CI, code review süreçleri, birim testi ve benchmark, Wireshark, Linux

### İŞ DENEYİMİ

**CTO & Baş Geliştirici** | _garage.ist_ | Eki 2024 – Devam ediyor
_Tüketiciye yönelik iOS ve Android uygulamaları ve web siteleri geliştiren ürün stüdyosu._

- 3–13 yaş arası çocuklar için veli ve öğretmen gözetim araçları içeren oyun temelli öğrenme uygulaması **Sortify**'ın geliştirilmesini yönetiyorum (SwiftUI + MVVM + Firebase); uygulama **App Store'da v2.3** sürümünde ve **550'yi aşkın commit'in 450'den fazlası bana ait**.
- Kod tabanını core, auth, education, games, subscription ve chessboard olmak üzere altı şirket içi Swift paketine ayırdım; Cloud Functions üzerinde sunucu taraflı StoreKit 2 satın alma doğrulaması, veli ve çocuk cihazları arasında yerel ağ (mDNS) eşleştirmesi, push bildirim ve analitik entegrasyonlarını kurdum.
- İki kişilik geliştirici ekibiyle geliştirmeyi yönettim; main dalına doğrudan push'u ve kendi PR'ını merge etmeyi engelleyen CI kuralları ile code review disiplinini işlettim.
- Google Play'de **10 binden fazla indirilen** Android kumanda, yansıtma ve ekran paylaşımı uygulaması **+TV**'yi bir geliştirici arkadaşımla birlikte geliştirdim; Samsung'u Tizen SDK, LG'yi ConnectSDK ile entegre ettim.
- Hazır SDK bulunmayan Philips entegrasyonunu tek başıma yazdım; Philips'in kendi kumanda uygulamasının loglarını CatLog, ağ trafiğini Wireshark ile inceleyerek belgelenmemiş JointSpace API'sini çözdüm: nonce süresi dolmasını da ele alan 401 challenge–response akışı üzerinden HTTP Digest kimlik doğrulama, durum makinesi olarak modellenmiş PIN tabanlı cihaz eşleştirme ve TV'nin kendinden imzalı sertifikası için TLS yönetimi. 2–5 günde çalışır hale getirdim, yaklaşık üç haftada tamamen haritaladım.
- Swift ve SwiftUI ile yazılan, App Store'da yayında olan üç iOS oyununu geliştirdim: **Guess the City** (WorldClock 1.000+ şehir veri setini çevrimdışı Haversine mesafe/yön algoritmalarıyla birleştiren günlük coğrafya oyunu), **Block Nest** (45° döndürülmüş karo tahta ve yerçekimi çarkı olan 8×8 blok bulmacası, Game Center, 13 dile yerelleştirme) ve **Rule Sort** (proje temeli, Firebase, AdMob ve ödüllü reklamlar, Game Center günlük meydan okuması).

- Stüdyonun web ürünlerinin Next.js ve Firebase temelini kurdum ve bakımını yapıyorum: **Gayrimenkul Dünyası** (Playwright tabanlı veri toplama hattıyla derlenen gayrimenkul haberleri), **Spor Sayfası** (canlı skor API'si entegre spor haberleri) ve **Sortify Web** (Sortify'ın Swift oyun mantığının React 19 ve HTML5 Canvas'a taşınması). **World Clock**'un ilk sürümünü ortak lider olarak geliştirdim (D3.js ile küre–harita dönüşümü, gerçek zamanlı gece–gündüz sınırı, SEO için Vite ön derleme).

**IT ve Sistem Entegrasyon Stajyeri** | _ENLOG, İstanbul_ | Eyl 2023 – Haz 2024

- Lise öğrenimimle birlikte ağ operasyonları, teknik destek ve kurum içi BT altyapısı süreçlerine destek verdim.

### PROJELER

- **Osmos — yerel-öncelikli sürüm kontrol motoru** | _Rust, Tauri, React_ | github.com/Osmos-App/osmos-core
  Üç crate'lik bir Rust workspace tasarladım: BLAKE3 ile anahtarlanan içerik-adresli nesne deposu ve akış tabanlı dosya hash'leme, SQLite destekli ağaç indeksi ve init, status, branch, switch, merge ve commit dahil on komutu UUID ile eşleştirilen tipli bir istek/yanıt protokolü üzerinden sunan bir Unix-socket daemon'ı. **Sıfır `unsafe` blok.** Tauri 2 + React 19 masaüstü istemcisi erken aşamada; mDNS ve QUIC üzerinden eşler arası senkronizasyon tasarlandı, transport crate'i hazırlandı ancak henüz uygulanmadı.

- **Mythos — romancılar için yerel-öncelikli IDE** | _Rust, Tauri, TypeScript_ | github.com/mythoside/mythoside-core
  Altı crate'e yayılan, çok kitaplı taslakları (Seri → Kitap → Bölüm → Sahne) diskte Markdown + YAML olarak modelleyen ve stdio üzerinden 13 JSON-RPC metodu sunan bağımsız bir Rust motoru geliştirdim; Tauri/React istemcisi bu motoru sidecar süreç olarak yönetiyor. Tipler Rust'tan TypeScript'e üretiliyor, böylece IPC sınırı tip güvenli kalıyor. **82 test.**

- **Q-PASS — RFID geçiş kontrol sistemi** | _C++, Arduino, Python, PHP, MySQL_
  Mezun olduğum meslek lisesi için uçtan uca donanım-yazılım sistemi teslim ettim: özel tasarım 3D baskı okuyucu üniteleri içinde, özel bir seri iletişim protokolüyle PHP/MySQL web paneline bağlanan C++ mikrodenetleyici yazılımı ve Python servisleri. **Üç eğitim-öğretim yılı boyunca günlük 120–150 kişiye hizmet vererek** giriş kaydı, yemekhane geçişi ve yemek kotası takibini sağladı.

- **IT-RMS — BT kaynak yönetim sistemi** | _PHP, MySQL, Node.js, Express, MongoDB_
  Mezun olduğum meslek lisesinin BT bölümü için varlık yönetim sistemini, lise 3. sınıfta 2023'te başlayarak 249 commit boyunca geliştirdim: çok şubeli envanter, 2B laboratuvar yerleşim haritası, QR kod üretimi, kritik stok uyarıları, PDF raporlama, denetim kaydı ve beş rollü kullanıcı modeli. 2026'da projeye döndüm ve **üretimdeki kod tabanını PHP/MySQL'den Express 5 + MongoDB'ye (Mongoose) taşıyorum**; eski sürümü ayrı bir dalda koruyarak yapıyı lint, girdi doğrulama ve güvenlik başlıkları içeren MVC mimarisine dönüştürüyorum.

### EĞİTİM

**İstanbul Üniversitesi** (Açık ve Uzaktan Eğitim Fakültesi) | _Bilgisayar Programcılığı, Önlisans_ | 2024 – Devam ediyor

**Haydarpaşa Mesleki ve Teknik Anadolu Lisesi** | _Ağ İşletmenliği ve Siber Güvenlik_ | 2020 – 2024
