import type { GuideTranslation } from '../guides';

export const GUIDES: Record<string, GuideTranslation> = {
  index: {
    title: 'pqdock Rehberler | Pratik Dosya Aktarımı ve Şifreleme Rehberleri',
    html: `
        <h1>Dosya Aktarımı ve Güvenlik Rehberleri</h1>
        <p>
          Hesaplarınızı riske atmadan veya dosya kalitesinden ödün vermeden telefonlar, dizüstü bilgisayarlar ve ortak bilgisayarlar arasında güvenli dosya aktarımı için pratik, anlaşılır rehberler.
        </p>

        <div class="guides-list">
          <a class="guide-card" href="/guides/safe-file-transfer-public-computers">
            <h2>Ortak ve Fotokopi Bilgisayarlarında Güvenli Dosya Aktarımı (Giriş Yapmadan)</h2>
            <p>Bir fotokopi merkezinde veya otel bilgisayarında Gmail ya da WhatsApp şifrenizi güvenmediğiniz bir cihaza yazmadan biniş kartı, özgeçmiş veya imzalı sözleşme nasıl yazdırılır?</p>
          </a>

          <a class="guide-card" href="/guides/whatsapp-web-risks-shared-computers">
            <h2>Ortak Bilgisayarlarda WhatsApp Web Kullanmanın Riskleri ve Daha Güvenli Alternatifler</h2>
            <p>Sadece tek bir PDF aktarmak için WhatsApp Web QR kodu okutmanın yıllarca birikmiş özel sohbetleri, oturum belirteçlerini ve önbelleğe alınmış indirmeleri nasıl riske attığı ve bunun yerine ne kullanılabileceği.</p>
          </a>

          <a class="guide-card" href="/guides/what-is-zero-knowledge-encryption">
            <h2>Sıfır Bilgi (Zero-Knowledge) Şifrelemesi Nedir ve Neden Önemlidir?</h2>
            <p>Sıfır bilgi mimarisinin sade bir açıklaması, sunucu taraflı şifrelemenin neden yeterli olmadığı ve bir hizmetin dosyalarınızı gerçekten okuyamadığını nasıl doğrulayabileceğiniz.</p>
          </a>

          <a class="guide-card" href="/guides/post-quantum-cryptography-harvest-now-decrypt-later">
            <h2>Kuantum Sonrası Kriptografi (PQC): "Şimdi Topla, Sonra Çöz" Saldırılarına Karşı Savunma</h2>
            <p>Uzun süre gizli kalması gereken hassas belgelerin neden bugünden kuantuma dayanıklı şifrelemeye ihtiyaç duyduğu ve Hibrit ML-KEM-768 + X25519 yapısının aktarımları hem bugünkü hem gelecekteki tehditlere karşı nasıl koruduğu.</p>
          </a>

          <a class="guide-card" href="/guides/send-uncompressed-photos-design-files">
            <h2>Sıkıştırılmamış Fotoğraf ve Tasarım Dosyalarını Hızlı ve Güvenli Gönderme</h2>
            <p>Mesajlaşma uygulamalarının çözünürlüğü nasıl sessizce düşürdüğü, EXIF verilerini sildiği ve görselleri yeniden kodladığı; ayrıca 2 GB'a kadar tam çözünürlüklü RAW, PSD, Figma ve video dosyalarını kayıpsız aktarmanın yolu.</p>
          </a>

          <a class="guide-card" href="/guides/temporary-file-sharing-without-account">
            <h2>Hesapsız Geçici Dosya Paylaşımı: En İyi Kullanım Alanları</h2>
            <p>Kalıcı bulut klasörlerinin ne zaman gereksiz dağınıklık ve gizlilik riski oluşturduğu ve günlük iş akışlarında otomatik silinen geçici dosya aktarımlarının en iyi nereye uyduğu.</p>
          </a>

          <a class="guide-card" href="/guides/client-side-vs-server-side-encryption">
            <h2>İstemci Taraflı (Tarayıcı) ve Sunucu Taraflı Şifreleme: Temel Farklar</h2>
            <p>Her iki modelde dosyalarınıza aktarım sırasında ve depolamada ne olduğu, şifre çözme anahtarlarını kimin tuttuğu ve tarayıcınızın gerçekte ne yüklediğini nasıl kontrol edebileceğiniz.</p>
          </a>

          <a class="guide-card" href="/guides/instant-phone-to-pc-transfer-qr-code">
            <h2>QR Kod Kullanarak Telefondan Bilgisayara Anında Dosya Aktarımı</h2>
            <p>Kablo, AirDrop kısıtlaması veya bulut senkronizasyonu gecikmesi olmadan iPhone, Android, Windows ve macOS arasında fotoğraf, tarama ve video aktarmanın en hızlı çapraz platform yöntemi.</p>
          </a>
        </div>
      `,
  },

  'safe-file-transfer-public-computers': {
    title: 'Ortak ve Fotokopi Bilgisayarlarında Güvenli Dosya Aktarımı | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>Ortak ve Fotokopi Bilgisayarlarında Güvenli Dosya Aktarımı (Giriş Yapmadan)</h1>
        <p>
          Hemen herkes aynı can sıkıcı anı yaşamıştır: yerel bir fotokopi merkezinde, kütüphanede veya otelin iş merkezinde bir biniş kartı, üniversite tezi, vergi formu ya da imzalı sözleşme yazdırmanız gerekir. Dosya telefonunuzdadır, yazıcı ortak bir Windows bilgisayara bağlıdır ve görevli size "e-postanızı veya WhatsApp'ınızı açın, oradan alalım" der. Bunu yapmak, birincil hesaplarınızın kontrolünü kaybetmenin en kolay yollarından biridir.
        </p>

        <h2>Ortak Bilgisayarlarda Kişisel Hesaplara Giriş Yapmak Neden Risklidir?</h2>
        <p>
          Ortak bilgisayarlar her hafta onlarca yabancı tarafından kullanılır ve güvenlik açısından nadiren denetlenir. İşletme sahibi tamamen dürüst olsa bile sizden önceki bir müşteri virüslü bir USB bellek takmış ya da zararlı bir tarayıcı eklentisi bırakmış olabilir.
        </p>
        <ul>
          <li><strong>Kayıtlı parolalar ve oturum çerezleri:</strong> Ortak makinelerdeki tarayıcılar sık sık giriş bilgilerini kaydetmeyi teklif eder veya Çıkış Yap'a tıklamadan sekmeyi kapattığınızda oturumunuzu açık bırakır.</li>
          <li><strong>Tek bir PDF için tüm hesabın açığa çıkması:</strong> İki sayfalık bir belge yazdırmak için Gmail, iCloud veya Google Drive'a giriş yapmak, sahip olduğunuz tüm e-postaları, banka bildirimlerini, parola sıfırlama bağlantılarını ve bulut klasörlerini geçici olarak erişime açar.</li>
          <li><strong>Tuş kaydediciler (keylogger) ve ekran yakalama araçları:</strong> Birincil e-posta parolanızı ve iki faktörlü doğrulama kodlarınızı kontrol etmediğiniz bir makineye yazmak, siz oradan ayrıldıktan çok sonra bile sürecek kimlik bilgisi hırsızlığı riski doğurur.</li>
          <li><strong>USB bellek zararlıları:</strong> Kişisel flash belleğinizi bir fotokopi bilgisayarına takmak, sonradan evdeki dizüstü bilgisayarınıza da bulaşan kısayol solucanları ve fidye yazılımları için klasik bir bulaşma yoludur.</li>
        </ul>

        <h2>6 Haneli Kod ile Hesapsız Aktarım Akışı</h2>
        <p>
          Ortak bilgisayarlar için en güvenli kural basittir: tek bir dosya aktarmak için asla kişisel bir hesabınızla oturum açmayın. Bunun yerine ortak bilgisayarı geçici ve güvenilmeyen bir alıcı olarak görün; yalnızca ihtiyaç duyulan dosyayı <a href="/">pqdock</a> gibi geçici kod tabanlı bir aktarımla gönderin.
        </p>
        <ol>
          <li>Ortak veya fotokopi bilgisayarında bir Gizli (Incognito / Private) tarayıcı penceresi açın ve <a href="/">pqdock.com</a> adresine gidin.</li>
          <li>Ortak bilgisayar otomatik olarak geçici bir 6 haneli alım kodu (örneğin <code>215-345</code>) ve bir QR kod gösterir. Giriş veya kayıt gerekmez.</li>
          <li>Kendi telefonunuzda <a href="/">pqdock.com</a> adresini açın (veya bilgisayar ekranındaki QR kodu okutun), yalnızca yazdırmak istediğiniz PDF ya da görseli seçin ve <strong>Gönder</strong> düğmesine dokunun.</li>
          <li>Telefonunuz dosyayı yüklemeden önce Hibrit ML-KEM-768 + X25519 ile yerel olarak şifreler.</li>
          <li>Ortak bilgisayarda <strong>Kabul et ve indir</strong> düğmesine tıklayın. Dosya bellekte çözülür, İndirilenler klasörüne kaydedilir ve aktarım sunucusundan anında silinir.</li>
        </ol>

        <h2>Yazdırma Sonrasında Önemli Temizlik Adımları</h2>
        <p>
          Uçtan uca şifreleme dosyanızı aktarım sırasında korur ve hesaplarınızın ortak bilgisayara hiç dokunmamasını sağlar; ancak bir dosya yazdırılmak üzere ortak bilgisayarın sabit diskine kaydedildiğinde, silinene kadar yerelde kalır. Ayrılmadan önce otuz saniyenizi ayırıp şu temizliği yapın:
        </p>
        <ul>
          <li><strong>İndirilen dosyayı kalıcı olarak silin:</strong> İndirilenler klasöründe PDF dosyanızı seçin ve Geri Dönüşüm Kutusu'nda kalmaması için Windows'ta <code>Shift + Delete</code> tuşlarına basın (macOS'ta Çöp Sepeti'ni boşaltın).</li>
          <li><strong>Gizli pencereyi tamamen kapatın:</strong> Gizli tarayıcı oturumunu kapatmak tarama geçmişini, önbellekteki veri parçalarını ve geçici cihaz oturum çerezini temizler.</li>
          <li><strong>Yazdırma kuyruğunu kontrol edin:</strong> Yazıcı kağıt sıkıştırdıysa veya durakladıysa bekleyen işinizi iptal edin; böylece sonraki müşteri kimlik fotokopinizin ya da sözleşmenizin ikinci bir kopyasını yanlışlıkla yazdırmaz.</li>
        </ul>

        <h2>Çok Gizli Belgeler İçin Ne Yapılmalı?</h2>
        <p>
          Gerçekçi bir tehdit modelini aklınızda tutun. Hiçbir hesaba giriş yapmasanız bile aktif ekran kaydı yapan zararlı yazılıma sahip bir ortak bilgisayar, yazdırmak için ekranda açtığınız şifresiz herhangi bir belgeyi yine görebilir. Hassas hukuki, tıbbi veya kurumsal belgeler için mümkün olduğunca ortak fotokopi merkezlerinden kaçının. Bir dosyanın şifreli kopyasını orada açmadan ortak bir USB bellekte saklamanız gerekiyorsa önce kendi cihazınızda %100 çevrimdışı çalışan <a href="/encrypt">pqdock Şifrele</a> aracını kullanın.
        </p>

        <div class="guide-cta">
          <strong>Şu an bir dosya yazdırmanız mı gerekiyor?</strong>
          <p>Bilgisayarda <a href="/">pqdock Aktar</a> sayfasını açın, telefonunuzdan QR kodu okutun ve hiç giriş yapmadan yalnızca ihtiyacınız olan dosyayı gönderin.</p>
        </div>
      `,
  },

  'whatsapp-web-risks-shared-computers': {
    title: 'Ortak Bilgisayarlarda WhatsApp Web Riskleri ve Daha Güvenli Alternatifler | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>Ortak Bilgisayarlarda WhatsApp Web Kullanmanın Riskleri ve Daha Güvenli Alternatifler</h1>
        <p>
          Telefondan bilgisayara bir fotoğraf, fiş veya PDF aktarmak için WhatsApp'ta kendinize mesaj atmak yaygın bir refleks haline geldi. Kendi kişisel dizüstü bilgisayarınızda bu alışkanlık yalnızca zahmetlidir ve görselleri sıkıştırır. Ancak ortak bir ofis bilgisayarında, üniversite laboratuvarında, iş arkadaşınızın dizüstü bilgisayarında veya bir fotokopi merkezinde WhatsApp Web bağlamak, aktarmak istediğiniz tek bir dosyanın çok ötesinde ciddi gizlilik riskleri doğurur.
        </p>

        <h2>1. Kalıcı Bağlı Cihaz Oturumları</h2>
        <p>
          WhatsApp'ın çoklu cihaz mimarisi, bağlı tarayıcıların telefonunuz çevrimdışı olsa bile 14 güne kadar bağımsız olarak oturum açık tutmasına izin verir. Aceleyle menüyü açıp <strong>Çıkış yap</strong> demek yerine yalnızca tarayıcı sekmesini kapatırsanız, o bilgisayarda <code>web.whatsapp.com</code> adresine giren bir sonraki kişi doğrudan canlı gelen kutunuza erişir.
        </p>

        <h2>2. Tüm Sohbet Geçmişinizin Yerel Senkronizasyonu</h2>
        <p>
          WhatsApp Web QR kodunu okuttuğunuzda tarayıcı yalnızca tek bir eki çekmez. Son mesaj geçmişinizi, kişi adlarınızı, grup başlıklarınızı ve medya küçük resimlerinizi tarayıcının yerel IndexedDB depolamasına indirir ve dizinler. Ekran yüklenirken birisi omzunuzun üzerinden kısaca baksa bile özel aile mesajları, tek kullanımlık doğrulama (OTP) kodları, iş konuşmaları ve gelen bildirimler anında ekranda görünür.
        </p>

        <h2>3. Tarayıcı Eklentileri ve Kurumsal İzleme</h2>
        <p>
          Yönetilen iş yeri bilgisayarlarında BT departmanları genellikle uç nokta izleme araçları, DLP ajanları veya tam sayfa okuma iznine sahip tarayıcı eklentileri kullanır. Ortak bilgisayarlarda ise zararlı eklentiler DOM içeriğini sessizce okuyabilir ya da yerel depolama belirteçlerini çalabilir. Kişisel bir mesajlaşma uygulamasına giriş yapmak, tüm özel konuşmalarınızı izlenen veya güvenilmeyen bir ortama taşır.
        </p>

        <h2>4. Görsel Sıkıştırma ve Dosya Boyutu Sürtünmesi</h2>
        <p>
          Güvenliğin ötesinde, mesajlaşma uygulamaları dosya aktarımı için zayıf araçlardır. Her fotoğrafı özellikle "Belge" olarak göndermeyi hatırlamadığınız sürece WhatsApp çözünürlüğü agresif biçimde düşürür ve JPEG dosyalarını yeniden kodlar. Tasarımcılar, fotoğrafçılar, yüksek DPI'lı PDF teslim eden öğrenciler veya arşiv taşıyan mühendisler için bu gizli sıkıştırma önlenebilir bir zaman kaybına yol açar.
        </p>

        <h2>Sohbetlerinizi Hiç Açığa Çıkarmayan Daha Güvenli Alternatifler</h2>
        <p>
          Telefonunuz ile bir bilgisayar arasında temiz bir şekilde dosya taşımak için aktarımı kimliğinizden ayırın:
        </p>
        <ul>
          <li><strong>Geçici 6 haneli kod / QR aktarımı (<a href="/">pqdock</a>):</strong> Bilgisayarda <a href="/">pqdock.com</a> adresini açın, telefonunuzdan QR kodu okutun veya 6 haneli kodu girin ve orijinal kalitede 2 GB'a kadar dosya gönderin. Hiçbir hesap bağlanmaz, ekranda hiçbir mesaj görünmez ve şifreli paket indirme bittiği anda aktarım sunucusundan silinir.</li>
          <li><strong>Yerel kablo aktarımı:</strong> Güvendiğiniz bir bilgisayarda elinizin altında USB kablosu varsa doğrudan MTP veya dosya paylaşımı ağı tamamen devre dışı bırakır. Güvenilmeyen halka açık şarj istasyonlarında veya fotokopi bilgisayarlarında kablo kullanmaktan kaçının.</li>
          <li><strong>Çevrimdışı şifreli arşivler (<a href="/encrypt">pqdock Şifrele</a>):</strong> Hassas dosyaları makineler arasında USB bellekle taşımanız gerekiyorsa, kaybolan bir belleğin hiçbir şey sızdırmaması için kopyalamadan önce bunları yerelde bir <code>.pqe</code> dosyasına şifreleyin.</li>
        </ul>

        <h2>Ortak Bir Bilgisayarda WhatsApp Web'i Zaten Bağladınız mı?</h2>
        <p>
          Yakın zamanda başka bir bilgisayarda WhatsApp Web kullandıysanız ve çıkış yapıp yapmadığınızdan emin değilseniz, telefonunuzda WhatsApp'ı açın, <strong>Ayarlar → Bağlı Cihazlar</strong> bölümüne gidin, tüm aktif tarayıcı oturumlarını inceleyin ve tanımadığınız ya da artık önünde oturmadığınız her cihazda <strong>Çıkış yap</strong> seçeneğine dokunun.
        </p>

        <div class="guide-cta">
          <strong>Kendinize dosya mesajı atmayı bırakın.</strong>
          <p>Geçici 6 haneli kod ve sıfır sohbet riskiyle telefon ve bilgisayar arasında 2 GB'a kadar sıkıştırılmamış dosya taşımak için <a href="/">pqdock</a> kullanın.</p>
        </div>
      `,
  },

  'what-is-zero-knowledge-encryption': {
    title: 'Sıfır Bilgi Şifrelemesi Nedir ve Neden Önemlidir? | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>Sıfır Bilgi (Zero-Knowledge) Şifrelemesi Nedir ve Neden Önemlidir?</h1>
        <p>
          Neredeyse her bulut depolama ve dosya paylaşım sitesi "banka düzeyinde şifreleme" sunduğunu iddia eder. Pratikte bu ifade genellikle aktarım sırasında HTTPS ve sağlayıcının sunucularında disk şifrelemesi anlamına gelir; üstelik şifre çözme anahtarları sağlayıcının elindedir. Sıfır bilgi (zero-knowledge) şifrelemesi bu ilişkiyi kökten değiştirir: sunucu şifreli veriyi (ciphertext) iletir veya depolar, ancak onu çözmek için gereken anahtara matematiksel olarak sahip değildir.
        </p>

        <h2>Sıfır Bilgi ve Standart "Şifreli" Hizmetler Arasındaki Fark</h2>
        <p>
          Standart bir dosya paylaşım web sitesinde tarayıcınız ham dosyanızı TLS üzerinden yükler. Sunucu HTTPS akışını çözer, dosyayı tarayabilir veya inceleyebilir, diske kaydeder ve sağlayıcının kendi ana anahtarıyla yeniden şifreler. Bu yöntem Wi-Fi ağınızı dinleyen bir yabancıya karşı koruma sağlar, ancak dosyalarınızı şunlara karşı korumaz:
        </p>
        <ul>
          <li><strong>Sunucu ihlalleri:</strong> Bir saldırgan sağlayıcının depolama alanını (bucket) veya API anahtarlarını ele geçirirse, depolanan her belgenin şifresini çözebilir.</li>
          <li><strong>İçeriden erişim veya yanlış yapılandırma:</strong> Çalışanlar, yükleniciler veya hatalı günlükleme (logging) sistemleri şifresiz dosya adlarını ve dosyaları yanlışlıkla açığa çıkarabilir.</li>
          <li><strong>Otomatik içerik tarama ve veri madenciliği:</strong> Şifre çözme anahtarına sahip sağlayıcılar dosya adlarını dizinleyebilir, küçük resimler oluşturabilir veya yüklenen belgeleri üçüncü taraf işlemcilere gönderebilir.</li>
          <li><strong>Geniş kapsamlı yasal talepler veya celpler:</strong> Bir sunucu anahtarlarınızı tuttuğunda, okunabilir dosyaları teslim etmeye zorlanabilir.</li>
        </ul>

        <h2>Gerçek Sıfır Bilgi Dosya Aktarımı Nasıl Görünür?</h2>
        <p>
          Sıfır bilgi sisteminde şifreleme, tek bir bayt bile tarayıcıdan ayrılmadan <em>önce</em> göndericinin cihazında gerçekleşir; şifre çözme ise yalnızca alıcının cihazında yapılır. <a href="/">pqdock</a> üzerinde bu yapı üç somut katmanda çalışır:
        </p>
        <ol>
          <li><strong>Geçici alıcı anahtarları:</strong> Alıcı cihaz bellekte yeni bir <code>ML-KEM-768 + X25519</code> anahtar çifti oluşturur. Kısa ömürlü 6 haneli kod altında yalnızca açık anahtar kaydedilir; özel anahtar tarayıcıdan asla çıkmaz.</li>
          <li><strong>Şifrelenmiş üst veriler (metadata):</strong> Dosya adları ve MIME türleri, dosya verisiyle birlikte <a href="/post-quantum">PQE1 başlığı</a> içinde şifrelenir. Birisi depolama alanını incelese bile yalnızca rastgele bir nesne kimliği ve şifreli baytlar görür; asla <code>passport-scan.pdf</code> veya <code>q4-salaries.xlsx</code> gibi bir ad görmez.</li>
          <li><strong>Kimliği doğrulanmış parçalar:</strong> Her 4 MiB parça AES-256-GCM ile mühürlenir ve sıra numarasına ile son parça bayrağına bağlanır; böylece kötü niyetli bir aktarım sunucusu, şifre çözmenin anında başarısız olmasına yol açmadan aktarımı yeniden sıralayamaz, değiştiremez veya kırpamaz.</li>
        </ol>

        <h2>Sıfır Bilgi İddialarını Kendiniz Nasıl Doğrulayabilirsiniz?</h2>
        <p>
          Pazarlama metinleri kolay yazılır; önemli olan doğrulanabilirliktir. Bir web aracı sıfır bilgi şifrelemesi sunduğunu iddia ettiğinde şu üç noktayı kontrol edin:
        </p>
        <ul>
          <li><strong>Açık kaynak kod:</strong> Bağımsız denetçiler hem istemci kriptografisini hem sunucu kodunu inceleyebiliyor mu? pqdock'un her satırını GitHub üzerinde AGPL-3.0 lisansı altında inceleyebilirsiniz.</li>
          <li><strong>Tarayıcı Ağ (Network) sekmesi:</strong> Yükleme sırasında DevTools → Network sekmesini açın. Yüklenen veri paketi şifreli bir zarf başlığıyla (örneğin <code>PQE1</code>) başlamalı ve hiçbir düz metin dosya adı veya okunabilir dize içermemelidir.</li>
          <li><strong>Kısa doğrulama kodları (SAS):</strong> Her iki cihazda gösterilen 8 karakterlik parmak izini karşılaştırmak, aktarım sunucusunun anahtar değişimi sırasında alıcının açık anahtarını değiştirmediğini doğrular.</li>
        </ul>

        <h2>Sıfır Bilgi En Çok Nerede İşe Yarar?</h2>
        <p>
          Sıfır bilgi aktarımı kullanıcılardan ekstra çaba beklemez. İster kimlik belgeleri, vergi kayıtları, kaynak kod ister aile fotoğrafları gönderin, yüklemeden önce tarayıcıda şifrelemek gizliliği bir sözle değil mimariyle garanti altına alır. Hiç ağ isteği olmadan yerel arşivleme yapmak için <a href="/encrypt">pqdock Şifrele</a> aracını çevrimdışı olarak da kullanabilirsiniz.
        </p>

        <div class="guide-cta">
          <strong>Sıfır bilgi dosya aktarımını saniyeler içinde deneyin.</strong>
          <p><a href="/">pqdock.com</a> üzerine bir dosya bırakın; şifreli dosya adları ve indirme sonrası otomatik silme ile 2 GB'a kadar gönderim yapın.</p>
        </div>
      `,
  },

  'post-quantum-cryptography-harvest-now-decrypt-later': {
    title: 'Kuantum Sonrası Kriptografi: Şimdi Topla, Sonra Çöz | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>Kuantum Sonrası Kriptografi (PQC): "Şimdi Topla, Sonra Çöz" Saldırılarına Karşı Savunma</h1>
        <p>
          Kuantum bilişim hakkındaki yaygın bir yanılgı, şifrelemeyi yükseltmek için kriptografik açıdan güçlü bir kuantum bilgisayarın gerçekten ortaya çıkmasını bekleyebileceğimizdir. Anlık sohbet mesajları için belki bu düşünülebilir. Ancak on veya yirmi yıl boyunca gizli kalması gereken hukuki sözleşmeler, tıbbi kayıtlar, fikri mülkiyet, kimlik taramaları ya da özel anahtarlar için beklemek şimdiden çok geçtir.
        </p>

        <h2>"Şimdi Topla, Sonra Çöz" Nedir?</h2>
        <p>
          "Şimdi Topla, Sonra Çöz" (Harvest Now, Decrypt Later, HNDL) pasif bir dinleme stratejisidir: güçlü kaynaklara sahip saldırganlar bugün şifreli ağ trafiğini kaydeder ve ucuz soğuk depolama ortamlarında arşivler. RSA ve Eliptik Eğri Diffie-Hellman (X25519, P-256) gibi bugünkü açık anahtar algoritmaları klasik bilgisayarların milyarlarca yılda çözemeyeceği matematiksel problemlere dayanır; ancak Shor algoritmasını çalıştıran yeterince büyük, hata toleranslı bir kuantum bilgisayar bunları saatler içinde kırabilir.
        </p>
        <p>
          Bu yetenek ortaya çıktığında, yalnızca klasik anahtar değişimiyle korunmuş tüm arşivlenmiş trafik geriye dönük olarak okunabilir hale gelir. Buna karşılık <strong>AES-256-GCM</strong> gibi simetrik şifreleme, Grover'ın kuantum arama algoritmasına karşı bile 128 bit etkin güvenlik düzeyini korur; bu da acil zayıf halkanın <em>anahtar değişimi</em> adımı olduğu anlamına gelir.
        </p>

        <h2>NIST FIPS 203 (ML-KEM-768) Anahtar Değişimini Nasıl Çözer?</h2>
        <p>
          Sekiz yıllık küresel bir standartlaştırma sürecinin ardından NIST, <strong>ML-KEM</strong> (Modül Kafes Tabanlı Anahtar Kapsülleme Mekanizması, eski adıyla CRYSTALS-Kyber) algoritmasını FIPS 203 olarak kesinleştirdi. Tam sayı çarpanlarına ayırma veya ayrık logaritma yerine ML-KEM, yapılandırılmış kafesler üzerinde gürültülü doğrusal sistemleri çözmenin zorluğuna dayanır; bu problemin hem klasik süper bilgisayarlara hem de kuantum algoritmalarına karşı dirençli olduğu kabul edilir.
        </p>

        <h2>Hibrit Şifreleme (ML-KEM-768 + X25519) Neden En İyi Uygulamadır?</h2>
        <p>
          Modern güvenlik mühendisleri, yıllarca sınanmış bir klasik algoritmayı bir gecede tamamen kenara bırakmaz. Bunun yerine önde gelen tarayıcılar, mesajlaşma protokolleri ve <a href="/post-quantum">pqdock'un PQE1 belirtimi</a> her ikisini bir <strong>hibrit anahtar değişiminde</strong> birleştirir:
        </p>
        <ul>
          <li><strong>ML-KEM-768 (kuantum sonrası):</strong> Gelecekteki kuantum şifre çözme saldırılarına dayanıklı bir ortak sır kapsüller.</li>
          <li><strong>X25519 (klasik):</strong> On yılı aşkın süredir internette güvenilen, kanıtlanmış bir eliptik eğri Diffie-Hellman değişimi gerçekleştirir.</li>
          <li><strong>HKDF-SHA-256 anahtar birleştirici:</strong> Tek bir 256 bit AES-GCM anahtarı türetmek için her iki ortak sırrı bir SHA-256 oturum özeti (transcript hash) ve yeni bir rastgele tuz (salt) ile harmanlar.</li>
        </ul>
        <p>
          Hibrit bir oturumu kırmak için bir saldırganın <em>hem</em> ML-KEM-768 <em>hem de</em> X25519 algoritmasını aynı anda kırması gerekir. Gelecekte bir kuantum bilgisayar X25519'u kırarsa ML-KEM-768 korumaya devam eder. ML-KEM içinde beklenmedik bir klasik zafiyet keşfedilirse X25519 korumaya devam eder.
        </p>

        <h2>Tarayıcınızda Sıfır Performans Kaybı</h2>
        <p>
          Megabayt boyutunda anahtarlar gerektiren eski kuantum sonrası adayların aksine ML-KEM-768 açık anahtarları yalnızca 1.184 bayt, şifreli metinleri ise 1.088 bayttır. Anahtar üretimi ve kapsülleme doğrudan JavaScript/WebCrypto içinde 3 milisaniyenin altında çalışır; yığın dosya verisi ise yerel donanım hızında AES-256-GCM ile şifrelenir.
        </p>
        <p>
          Bu sayede her <a href="/">pqdock aktarımında</a> ve <a href="/encrypt">pqdock Şifrele</a> ile oluşturulan her çevrimdışı anahtar çifti arşivinde, hissedilebilir hiçbir gecikme olmadan kuantuma dayanıklı korumayı otomatik olarak elde edersiniz.
        </p>

        <div class="guide-cta">
          <strong>Hassas dosyalarınızı bugünden geleceğe hazırlayın.</strong>
          <p><a href="/post-quantum">PQE1 belirtiminin</a> tamamını okuyun veya <a href="/encrypt">pqdock Şifrele</a> içinde dosyalarınızı ML-KEM-768 + X25519 ile çevrimdışı kilitleyin.</p>
        </div>
      `,
  },

  'send-uncompressed-photos-design-files': {
    title: 'Sıkıştırılmamış Fotoğraf ve Tasarım Dosyalarını Hızlı ve Güvenli Gönderme | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>Sıkıştırılmamış Fotoğraf ve Tasarım Dosyalarını Hızlı ve Güvenli Gönderme</h1>
        <p>
          Fotoğrafçılar, grafik tasarımcılar ve video kurgucular her hafta aynı hayal kırıklığını yaşar: bir dizi RAW fotoğrafın renk düzenlemesi, baskıya hazır bir CMYK PDF dışa aktarımı veya bir 4K ProRes klibin çıktısı için saatler harcarsınız, ardından birisi bunu sohbet uygulamasından göndermenizi ister. Bir fotoğraf standart bir mesajlaşma uygulamasından geçtiği anda orijinal dosya sessizce yok edilir ve yerine daha küçük, daha düşük kaliteli bir kopya konur.
        </p>

        <h2>Mesajlaşma Uygulamaları Medyanıza Gerçekte Ne Yapar?</h2>
        <p>
          Tüketici odaklı sohbet platformları master kalitesini korumak için değil, zayıf mobil bağlantılarda küçük resimleri hızlı yüklemek için tasarlanmıştır. Bir sohbet uygulaması "HD" seçeneği sunsa bile neredeyse her durumda görselinizi veya videonuzu yeniden kodlar.
        </p>
        <ul>
          <li><strong>Çözünürlük küçültme:</strong> Yüksek megapikselli telefon çekimleri ve 40+ MP kamera çıktıları genellikle uzun kenarda 1600px veya 2048px boyutuna düşürülür, bu da ince baskı detaylarını bozar.</li>
          <li><strong>Agresif JPEG ve H.264 yeniden sıkıştırması:</strong> Bir görseli yeniden sıkıştırmak renk geçişlerinde, cilt tonlarında ve tipografide bloklanmalara yol açar; dosya her iletildiğinde nesil kaybı katlanarak artar.</li>
          <li><strong>Renk profili ve bit derinliği kaybı:</strong> Geniş renk uzaylı Display P3, Adobe RGB ve 16 bit TIFF veya PNG dosyaları rutin olarak 8 bit sRGB formatına düzleştirilir; bu da dosya Photoshop'ta açıldığında ya da matbaaya gönderildiğinde gözle görülür renk kaymalarına neden olur.</li>
          <li><strong>EXIF ve kamera üst verilerinin silinmesi:</strong> Enstantane hızı, lens bilgisi, telif hakkı alanları ve kamera kalibrasyon üst verileri yeniden kodlama sırasında atılır.</li>
          <li><strong>Katı ek boyutu sınırları:</strong> E-posta sunucuları hala 20 MB ile 25 MB üzerindeki ekleri reddederken, çoğu sohbet uygulaması yüzlerce megabaytlık PSD, AI, Blender veya ZIP arşivlerini doğrudan engeller.</li>
        </ul>

        <h2>2 GB'a Kadar Birebir (Bit Düzeyinde) Teslimat</h2>
        <p>
          <a href="/">pqdock</a> dosyanızı yükleme başlamadan önce tarayıcınızda ham ikili baytlar olarak şifrelediği için aktarım sunucusu medyanızı asla incelemez, küçük resim oluşturmaz veya yeniden kodlamaz. Göndericinin seçtiği dosya, alıcının kaydettiği dosyayla bayt bazında birebir aynıdır ve bu bütünlük her şifreli parçadaki AES-256-GCM kimlik doğrulama etiketleriyle kanıtlanır.
        </p>
        <p>
          Bu da yaratıcı ekiplerin güvendiği tüm formatlarda sıfır yeniden sıkıştırma ve sıfır üst veri müdahalesi anlamına gelir:
        </p>
        <ul>
          <li><strong>Kamera RAW ve sıkıştırılmamış fotoğraflar:</strong> DNG, CR3, NEF, ARW, HEIC, 16 bit PNG ve TIFF dosyaları orijinal pikselleri, EXIF etiketleri ve ICC renk profilleri bozulmadan ulaşır.</li>
          <li><strong>Tasarım ve mizanpaj kaynak dosyaları:</strong> PSD, AI, INDD, FIG, Sketch ve baskıya hazır CMYK PDF dosyaları bozulan yazı tipleri veya düzleştirilmiş katmanlar olmadan temiz biçimde aktarılır.</li>
          <li><strong>4K video klipler ve ses kanalları:</strong> 2,00 GB'a kadar MOV, MP4, WAV ve FLAC dosyaları bit hızı düşmeden doğrudan taşınır.</li>
        </ul>

        <h2>Büyük Medya Aktarımlarını Sorunsuz Yönetme</h2>
        <p>
          Çok büyük tasarım klasörlerinin veya 4K kliplerin tarayıcı tabanlı aktarımlarında sekmenin çökmemesi için akıllı bellek yönetimi gerekir. <a href="/">pqdock</a> üzerinde 150 MB'a kadar olan dosyalar en yüksek hız için doğrudan RAM'de şifrelenirken, 150 MB ile 2 GB arasındaki büyük dosyalar otomatik olarak OPFS (Origin Private File System) parçalı akışına geçer.
        </p>
        <ol>
          <li><strong>Çoklu çekimleri tek arşivde toplayın:</strong> 80 adet RAW fotoğraf veya yazı tipleri ile bağlantıları içeren paketlenmiş bir InDesign klasörü gönderiyorsanız önce bunları sıkıştırın (hız önemliyse Store / sıkıştırmasız modu kullanın) ya da otomatik paketlenmesi için birden fazla dosyayı doğrudan pqdock üzerine bırakın.</li>
          <li><strong>1 GB üzeri dosyalar için boş disk alanı bırakın:</strong> OPFS üzerinden 150 MB'tan büyük dosyaları şifrelerken veya çözerken, tarayıcının geçici şifreli parçalar için yeri olması adına dosya boyutunun yaklaşık iki katı kadar boş disk alanı bulundurun.</li>
          <li><strong>Büyük varlıklar için kararlı bir bağlantı kullanın:</strong> Yükleme ilerleme çubuğu %100'e ulaşana kadar tarayıcı sekmesini açık tutun, ardından 6 haneli kodu veya sıfır bilgi tek kullanımlık bağlantıyı müşterinizle ya da ekip arkadaşınızla paylaşın.</li>
        </ol>

        <h2>Yayımlanmamış Müşteri Çalışmalarını Koruma</h2>
        <p>
          Yaratıcı teslimatlar çoğu zaman henüz tanıtılmamış ürün render'larını, ambargolu marka kampanyalarını veya özel etkinlik fotoğraflarını içerir. Bu dosyaları kalıcı bulut bağlantılarına yüklemek, eski bağlantıların aylar sonra başkalarına iletilebileceği paylaşılan sürücülerde süresiz kopyalar bırakır. pqdock ile şifreli dosyalar indirildiği anda aktarım sunucusundan silinir (veya 1 saat sonra otomatik olarak kalkar); bir müşteri teslimatını harici diskte ya da bulut alanında uzun süreli arşivlemeniz gerekiyorsa önce <a href="/encrypt">pqdock Şifrele</a> ile çevrimdışı olarak kilitleyebilirsiniz.
        </p>

        <div class="guide-cta">
          <strong>Bugün yüksek çözünürlüklü dosyalar mı gönderiyorsunuz?</strong>
          <p>Birebir, sıkıştırmasız teslimat için 2 GB'a kadar RAW fotoğraflarınızı, PSD'lerinizi veya 4K kliplerinizi <a href="/">pqdock Aktar</a> ekranına bırakın.</p>
        </div>
      `,
  },

  'temporary-file-sharing-without-account': {
    title: 'Hesapsız Geçici Dosya Paylaşımı: En İyi Kullanım Alanları | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>Hesapsız Geçici Dosya Paylaşımı: En İyi Kullanım Alanları</h1>
        <p>
          Çoğu kişi bulut depolama sürücülerini evrensel bir pano gibi kullanır. Taranmış bir pasaportu dizüstü bilgisayara taşımak, bir sunumu iş arkadaşına vermek veya bir kurulum dosyasını test makinesine göndermek mi gerekiyor? Varsayılan alışkanlık dosyayı Google Drive, Dropbox veya OneDrive'a yüklemek, "Bağlantıya sahip olan herkes görüntüleyebilir" ayarını açmak ve sonradan sileceğinize söz vermektir. Neredeyse hiç kimse dönüp o dosyayı silmez.
        </p>

        <h2>Kalıcı Bulut Bağlantılarının Gizli Maliyeti</h2>
        <p>
          Bulut sürücüleri hızlı ve tek seferlik teslimatlar için değil, uzun süreli depolama ve ekip iş birliği için tasarlanmıştır. Bunları geçici aktarımlar için kullanmak üç önlenebilir soruna yol açar:
        </p>
        <ul>
          <li><strong>Unutulan erişim izinleri:</strong> Bir sohbet veya e-posta zincirinde bir kez paylaşılan bağlantı, proje bittikten veya alıcı şirketten ayrıldıktan yıllar sonra bile herkese açık kalabilir.</li>
          <li><strong>Depolama kotasının şişmesi:</strong> Eski video çıktıları, tanılama günlükleri ve kopya ZIP arşivleri ücretli bulut depolama planlarını sessizce doldurur.</li>
          <li><strong>Alıcı için hesap engelleri:</strong> Birçok bulut hizmeti, alıcıların tek bir dosyayı indirebilmesi için bile giriş yapmasını, erişim istemesini veya kurumsal kiracı kısıtlamalarıyla uğraşmasını zorunlu kılar.</li>
        </ul>

        <h2>Geçici ve Hesapsız Aktarım Ne Zaman Doğru Araçtır?</h2>
        <p>
          <a href="/">pqdock</a> gibi geçici dosya aktarım araçları tam tersi bir sorunu çözer: bir dosyayı A noktasından B noktasına hızla taşıyın, uçtan uca şifreleyin ve sonrasında geride hiçbir iz kalmadığından emin olun. Geçici paylaşımın en iyi uyduğu günlük senaryolar şunlardır:
        </p>

        <h3>1. Tek Seferlik Kimlik ve Finansal Evraklar</h3>
        <p>
          Mali müşavirler, ev sahipleri, İK ekipleri ve vize acenteleri düzenli olarak vergi beyannameleri, banka dökümleri veya kimlik taramaları ister. Bu belgeleri e-posta eki olarak göndermek hem Gönderilenler klasörünüzde hem de alıcının gelen kutusunda sonsuza dek kalıcı ve şifresiz kopyalar bırakır. Bunları 6 haneli bir kod veya tek kullanımlık bağlantı ile göndermek, şifreli aktarım paketinin indirildiği anda silinmesini veya 1 saat sonra otomatik olarak süresinin dolmasını sağlar.
        </p>

        <h3>2. Kendi Cihazlarınız Arasında Çapraz Platform Aktarımları</h3>
        <p>
          Bir dosyayı iPhone'dan kurumsal bir Windows dizüstü bilgisayara veya Linux test makinesinden kişisel Mac'inize taşımak için bir senkronizasyon istemcisi kurmanız ya da şirket bilgisayarında kişisel Apple veya Google hesabınıza giriş yapmanız gerekmemelidir. Her iki ekranda <a href="/">pqdock</a> açın, QR kodu okutun veya 6 haneli kodu yazın; dosya saniyeler içinde karşıya ulaşır.
        </p>

        <h3>3. Geliştirici Günlükleri, Yapılandırmalar ve Derleme Çıktıları</h3>
        <p>
          Geliştiricilerin sık sık bir ekip arkadaşına yerel bir <code>.env</code> şablonu, çökme dökümü (crash dump), veritabanı başlangıç verisi veya mobil APK derlemesi vermesi gerekir. Gizli anahtarları Slack'e yapıştırmak veya ortak bir sürücüde saklamak hassas belirteçlerin şirket sohbet geçmişinde dizinlenmesine neden olur. Sıfır bilgi destekli, otomatik silinen bir aktarım geçici gizli verileri kalıcı kayıtlardan uzak tutar.
        </p>

        <h3>4. Kurumlar Arası Müşteri ve Tedarikçi Teslimatları</h3>
        <p>
          Dış fotokopi merkezleri, serbest çalışanlar veya yüklenicilerle çalışırken kurumsal SharePoint ya da Drive bağlantıları harici paylaşım politikaları yüzünden sıkça hata verir. <a href="/">pqdock</a> üzerinde tek kullanımlık şifreli bir bağlantı oluşturmak (şifre çözme anahtarının yalnızca URL'deki <code>#fragment</code> kısmında kaldığı ve sunucuya asla ulaşmadığı yapı) herhangi bir alıcının hesap açmadan modern bir tarayıcıda dosyayı indirmesini sağlar.
        </p>

        <h3>5. Sınıf, Atölye ve Konferans Sunumları</h3>
        <p>
          Bir konferans salonu projektöründe veya laboratuvar bilgisayarında sunum mu yapacaksınız? Dinleyicilerin önünde bulut hesabınıza giriş yapmak yerine kürsü bilgisayarında alım kodunu açın ve konuşmaya başlamadan hemen önce slaytlarınızı telefonunuzdan veya dizüstü bilgisayarınızdan gönderin.
        </p>

        <h2>Kalıcı Depolamayı Ne Zaman Kullanmaya Devam Etmelisiniz?</h2>
        <p>
          Geçici paylaşımın ne için tasarlanmadığı konusunda gerçekçi olun. Geçici aktarımlar yedekleme çözümü değildir, sürüm kontrollü klasörler değildir ve yüzlerce alıcıya haftalarca hizmet verecek indirme portalları değildir. Hassas bir dosyayı gizliliğini koruyarak bir bulut sürücüsünde veya harici diskte kalıcı olarak saklamanız gerekiyorsa, önce tarayıcınızda %100 çevrimdışı çalışan <a href="/encrypt">pqdock Şifrele</a> ile yerelde şifreleyin ve ardından oluşan <code>.pqe</code> dosyasını normal bulut depolamanıza yükleyin.
        </p>

        <div class="guide-cta">
          <strong>Bulut sürücünüzü temiz tutun.</strong>
          <p>Hesap gerektirmeyen, 2 GB'a kadar hızlı ve kendi kendini silen teslimatlar için <a href="/">pqdock Aktar</a> kullanın.</p>
        </div>
      `,
  },

  'client-side-vs-server-side-encryption': {
    title: 'İstemci Taraflı (Tarayıcı) ve Sunucu Taraflı Şifreleme: Temel Farklar | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>İstemci Taraflı (Tarayıcı) ve Sunucu Taraflı Şifreleme: Temel Farklar</h1>
        <p>
          Neredeyse her modern dosya paylaşım sitesi ana sayfasında "AES-256 şifreleme" ifadesini öne çıkarır. Bu iddia, gizliliğinizi gerçekte belirleyen tek soruyu sorana kadar kulağa güven verici gelir: <strong>şifreleme nerede gerçekleşiyor ve şifre çözme anahtarını kim kontrol ediyor?</strong> Sunucu taraflı şifreleme ile istemci taraflı şifreleme arasındaki fark, bir evi kilitleyip ev sahibine yedek anahtar vermekle tek anahtarı kendi cebinizde tutmak arasındaki fark gibidir.
        </p>

        <h2>Sunucu Taraflı Şifreleme Nasıl Çalışır?</h2>
        <p>
          Geleneksel sunucu taraflı mimaride (çoğu ana akım e-posta sağlayıcısı, bulut sürücüsü ve büyük dosya aktarım sitesi tarafından kullanılır) dosyanız sağlayıcının sunucularına bir HTTPS/TLS tüneli üzerinden ulaşır. Yükleme sunucuya vardığında sunucu HTTPS akışını çözer, şifresiz dosyanızı bellekte tutar, isteğe bağlı olarak küçük resim veya dizinleme için tarar ve ardından diske yazmadan önce sağlayıcının kendi depolama anahtarıyla şifreler.
        </p>
        <ul>
          <li><strong>Neye karşı korur:</strong> Yükleme sırasında sıradan Wi-Fi dinlemelerine veya birinin veri merkezinden fiziksel olarak sabit disk çalmasına karşı.</li>
          <li><strong>Neye karşı korumaz:</strong> Ele geçirilmiş sunucu kimlik bilgilerine, yanlış yapılandırılmış bulut depolama politikalarına, kötü niyetli yöneticilere, otomatik içerik taramasına veya sağlayıcıdan dosyalarınızı talep eden yasal celplere karşı.</li>
          <li><strong>Anahtar emaneti:</strong> Şifre çözme anahtarlarını hizmet sağlayıcı üretir, saklar ve yönetir. Bir kullanıcı indir düğmesine tıkladığında sunucu dosyanızı çözebildiği için, sizin bilginiz olmadan da çözebilir.</li>
        </ul>

        <h2>İstemci Taraflı (Tarayıcı) Şifreleme Nasıl Çalışır?</h2>
        <p>
          İstemci taraflı şifrelemede tarayıcınız, dosyanın tek bir baytı bile ağa değmeden <em>önce</em> JavaScript, WebAssembly ve tarayıcının yerleşik Web Crypto API'sini kullanarak kriptografik işlemleri yerel olarak gerçekleştirir.
        </p>
        <ul>
          <li><strong>Düz metin cihazınızdan asla çıkmaz:</strong> Dosya adı, MIME türü ve dosya içeriği tarayıcı sekmenizin içinde yerel olarak paketlenir ve okunamaz şifreli metne dönüştürülür.</li>
          <li><strong>Sunucuda sıfır anahtar emaneti:</strong> <a href="/">pqdock</a> üzerinde alıcının özel anahtarı (ML-KEM-768 + X25519) yalnızca alıcının tarayıcı belleğinde yaşar; tek kullanımlık paylaşım bağlantılarında ise simetrik anahtar yalnızca tarayıcıların HTTP isteklerinde asla sunucuya göndermediği URL <code>#fragment</code> kısmında kalır.</li>
          <li><strong>Güvenilmeyen aktarım modeli:</strong> Birisi tüm aktarım veritabanını ve nesne depolama alanını kopyalasa bile yalnızca uç noktalardaki geçici anahtar olmadan çözülemeyecek kimliği doğrulanmış şifreli veri elde eder.</li>
        </ul>

        <h2>Yan Yana Karşılaştırma</h2>
        <ul>
          <li><strong>Şifreleme nerede çalışır:</strong> Sunucu taraflı şifreleme sağlayıcının bulut sunucularında çalışır; istemci taraflı şifreleme yüklemeden önce kendi tarayıcınızda çalışır.</li>
          <li><strong>Sağlayıcı dosya adlarını okuyabilir veya görselleri önizleyebilir mi?</strong> Sunucu taraflı: evet. İstemci taraflı (pqdock gibi): hayır, dosya adları ve içerikler yük paketinin içinde şifrelenir.</li>
          <li><strong>Sağlayıcı kayıp bir parolayı veya süresi dolan bir anahtarı kurtarabilir mi?</strong> Sunucu taraflı: genellikle evet. İstemci taraflı: hayır, çünkü anahtar sağlayıcıda hiç bulunmamıştır.</li>
          <li><strong>Bir sunucu ihlalinin etkisi:</strong> Sunucu taraflı ihlaller sunucu anahtarları ele geçirilirse okunabilir dosyaları açığa çıkarabilir; istemci taraflı ihlaller yalnızca şifreli veri yığınlarını açığa çıkarır.</li>
        </ul>

        <h2>Tarayıcı Tabanlı Kriptografinin Dürüst Sınırları</h2>
        <p>
          İstemci taraflı tarayıcı şifrelemesi sunucu taraflı şifrelemeye göre çok daha güçlüdür, ancak sihirli bir çözüm değildir. Sorumlu bir güvenlik tasarımı kendi sınırları konusunda şeffaftır:
        </p>
        <ul>
          <li><strong>Kod dağıtım güveni:</strong> Herhangi bir web uygulamasında tarayıcınız sayfayı her yüklediğinizde JavaScript paketini sunucudan indirir. Kötü niyetli bir sunucu kurcalanmış kod gönderirse anahtarları çalabilir. Bu nedenle <a href="https://github.com/pqdock/pqdock" target="_blank" rel="noopener noreferrer">pqdock AGPL-3.0 altında %100 açık kaynaklıdır</a>, kendi sunucunuzda barındırmayı (self-hosting) destekler ve katı <code>connect-src 'none'</code> İçerik Güvenliği Politikası (Content Security Policy) ile kilitlenmiş tamamen çevrimdışı bir <a href="/encrypt">Şifrele</a> sayfası sunar.</li>
          <li><strong>Uç nokta güvenliği hala önemlidir:</strong> Dizüstü bilgisayarın veya telefonun kendisinde zararlı yazılım ya da kötü niyetli bir tarayıcı eklentisi varsa, şifresiz dosyayı o cihazda açtığınız anda hiçbir şifreleme protokolü onu koruyamaz.</li>
        </ul>

        <h2>İstemci Taraflı Şifrelemeyi Kendiniz Nasıl Doğrulayabilirsiniz?</h2>
        <p>
          Bir web sitesinin pazarlama metnine körü körüne inanmak zorunda değilsiniz. Tarayıcınızın DevTools aracını (<code>F12</code>) açın, <strong>Network</strong> (Ağ) sekmesine geçin ve içinde <code>VERIFY_TEST_123</code> gibi benzersiz bir sözcük bulunan küçük bir düz metin dosyası yükleyin. Giden yükleme paketini inceleyin: <a href="/">pqdock</a> gibi gerçek bir istemci taraflı şifreli hizmette yalnızca <code>PQE1</code> başlığıyla başlayan rastgele şifreli baytlar görürsünüz; asla dosya adınızı veya metninizi görmezsiniz.
        </p>

        <div class="guide-cta">
          <strong>İstemci taraflı şifrelemeyi iş başında görmek ister misiniz?</strong>
          <p><a href="/">pqdock Aktar</a> sayfasını DevTools ile inceleyin veya Wi-Fi bağlantınızı tamamen kapatarak <a href="/encrypt">pqdock Şifrele</a> aracını deneyin.</p>
        </div>
      `,
  },

  'instant-phone-to-pc-transfer-qr-code': {
    title: 'QR Kod ile Telefondan Bilgisayara Anında Dosya Aktarımı | pqdock Rehberler',
    html: `
        <p class="guide-crumb"><a href="/guides">← Tüm rehberler</a></p>
        <h1>QR Kod Kullanarak Telefondan Bilgisayara Anında Dosya Aktarımı</h1>
        <p>
          Bir fotoğrafı veya PDF dosyasını iPhone'dan Windows bilgisayara ya da bir Android telefondan MacBook'a taşımak hala şaşırtıcı derecede zahmetlidir. Apple AirDrop yalnızca Apple ekosistemi içinde çalışır, Nearby Share ve Quick Share farklı işletim sistemleri arasında sorun çıkarır, USB kabloları nadiren elinizin altındadır (ve çoğu zaman yalnızca şarj içindir), tek bir fişin iCloud veya Google Fotoğraflar ile senkronize olmasını beklemek ise dakikalar sürebilir.
        </p>

        <h2>Tarayıcı QR Aktarımları Neden Kablolardan ve Senkronizasyon Uygulamalarından İyidir?</h2>
        <p>
          Her modern telefon kamerası QR kodları yerel olarak okur ve her masaüstü bilgisayarda bir web tarayıcısı vardır. Geçici bir tarayıcı oturumunu QR eşleştirme bağlantısıyla birleştirmek, çapraz platform aktarımlarındaki neredeyse tüm engelleri ortadan kaldırır:
        </p>
        <ul>
          <li><strong>Her işletim sistemi kombinasyonunda çalışır:</strong> iPhone'dan Windows'a, Android'den macOS'a, iPad'den Linux'a veya Android'den Chromebook'a kadar hepsi birebir aynı üç dokunuşluk akışı izler.</li>
          <li><strong>Aynı Wi-Fi şartı yoktur:</strong> Misafir ağlarında, AP izolasyonlu üniversite Wi-Fi ağlarında veya kurumsal VPN'lerde bozulan yerel LAN paylaşım araçlarının aksine şifreli bir aktarım sunucusu telefonunuz 5G'de, bilgisayarınız ofis Ethernet bağlantısında olsa bile çalışır.</li>
          <li><strong>Kurulacak uygulama yoktur:</strong> Bir iş arkadaşınızdan veya müşterinizden masaüstü yardımcı uygulaması kurmasını ya da Bluetooth cihazı eşleştirmesini istemeniz gerekmez.</li>
          <li><strong>Yazım hatası sıfırdır:</strong> QR kodu okutmak alıcının 6 haneli eşleştirme kodunu otomatik olarak doldurur; yanlış girilen rakamları veya bağlantıları ortadan kaldırır.</li>
        </ul>

        <h2>Adım Adım: 15 Saniyenin Altında Telefondan Bilgisayara Aktarım</h2>
        <ol>
          <li>Windows, Mac veya Linux bilgisayarınızda herhangi bir tarayıcıda <a href="/">pqdock.com</a> adresini açın.</li>
          <li><strong>Al</strong> tarafında bilgisayarınız canlı bir 6 haneli kod ve bir <strong>QR</strong> düğmesi gösterir. <strong>QR</strong> düğmesine tıklayın.</li>
          <li>iPhone veya Android kameranızı monitörünüzdeki QR koda doğrultun ve ekranda çıkan bağlantı bildirimine dokunun.</li>
          <li><a href="/">pqdock</a> telefonunuzda bilgisayarınızın alım kodu hazır şekilde doldurulmuş olarak açılır.</li>
          <li>Fotoğraflarınızı, videolarınızı veya belgelerinizi (2 GB'a kadar) seçin ve <strong>Gönder</strong> düğmesine dokunun. Telefonunuz dosyaları bilgisayarınızın oturumundan alınan kuantum sonrası Hibrit ML-KEM-768 + X25519 anahtarlarıyla yerel olarak şifreler.</li>
          <li>Bilgisayarınızda <strong>Kabul et ve indir</strong> düğmesine tıklayın. Orijinal sıkıştırılmamış dosya doğrudan İndirilenler klasörüne kaydedilir ve şifreli aktarım kopyası anında silinir.</li>
        </ol>

        <h2>Ters Yönde Aktarım: Bilgisayardan Telefona</h2>
        <p>
          Masaüstünüzden telefonunuza bir biniş kartı, MP3 veya tasarım önizlemesi göndermek istediğinizde aynı akış ters yönde de birebir çalışır:
        </p>
        <ul>
          <li><strong>Seçenek 1 (6 haneli kod):</strong> Telefonunuzda <a href="/">pqdock.com</a> adresini açın, ekranda görünen 6 haneli Al kodunu okuyun, bilgisayarınızdaki Gönder paneline yazın ve Gönder'e tıklayın.</li>
          <li><strong>Seçenek 2 (Tek kullanımlık bağlantı):</strong> Dosyanızı bilgisayarınıza bırakın ve <strong>Link oluştur</strong> düğmesine tıklayın. Oluşan sıfır bilgi bağlantısını paylaşın veya indirmeyi doğrudan telefonunuzda açmak için tarayın.</li>
        </ul>

        <h2>QR Eşleştirmesi Neden Bir Sohbet Giriş QR Kodu Okutmaktan Daha Güvenlidir?</h2>
        <p>
          <a href="/">pqdock</a> eşleştirmek için bir QR kodu okutmak, WhatsApp Web veya Telegram Web giriş QR kodu okutmaktan temelden farklıdır. Bir sohbet giriş QR kodu bilgisayara tüm hesap geçmişinize ve gelecek mesajlarınıza erişim yetkisi verir. Bir pqdock QR kodu ise yalnızca dakikalar içinde süresi dolan kısa ömürlü bir alım adresi (örneğin <code>pqdock.com/?to=085-007</code>) içerir ve göndermeyi seçtiğiniz tek dosya dışında hiçbir şeye erişim sağlamaz.
        </p>

        <h2>Daha Hızlı Mobil Aktarımlar İçin İpuçları</h2>
        <ul>
          <li><strong>Büyük videolarda ekranı açık tutun:</strong> Mobil tarayıcılar ekran kilitlendiğinde arka plan sekmelerini duraklatabilir; bu nedenle canlı MB ve Mbps ilerleme çubuğu tamamlanana kadar sekmeyi görünür tutun.</li>
          <li><strong>iOS'ta "Orijinal" veya "Gerçek Boyut" seçeneğini belirleyin:</strong> iOS dosya seçicide fotoğraf boyutu sorduğunda Apple'ın HEIC veya JPEG fotoğrafları tarayıcıya vermeden önce küçültmemesi için Gerçek Boyut seçeneğinin seçili olduğundan emin olun.</li>
        </ul>

        <div class="guide-cta">
          <strong>Hemen telefonunuzda deneyin.</strong>
          <p>Bilgisayarınızda <a href="/">pqdock Aktar</a> sayfasını açın, <strong>QR</strong> düğmesine tıklayın ve telefon kameranızla okutun.</p>
        </div>
      `,
  },
};
