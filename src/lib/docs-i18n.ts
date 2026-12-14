import type { Lang } from './i18n';

export type DocPage = 'how-it-works' | 'post-quantum' | 'faq' | 'privacy';

const PQE1_SPEC_BLOCK = `<pre>Magic:             4 bytes   "PQE1" (0x50 0x51 0x45 0x31)
Mode:              1 byte    0x01 = Hybrid ML-KEM-768 + X25519
                             0x02 = Passphrase PBKDF2-HMAC-SHA-256

[Mode 0x01]
  kemCiphertext:   1088 bytes (ML-KEM-768 ciphertext)
  ephX25519Pub:      32 bytes (sender ephemeral X25519 public key)
  hkdfSalt:          32 bytes (CSPRNG salt)

[Mode 0x02]
  pbkdf2Salt:        32 bytes (CSPRNG salt)
  iterations:         4 bytes (uint32 big-endian, 600000)

[Envelope]
  baseNonce:         12 bytes (chunk i uses baseNonce XOR uint64BE(i))
  encMetaLen:         4 bytes (uint32 big-endian)
  encMeta:        encMetaLen  (AES-256-GCM of JSON {name, type, size}, idx=0)

[Chunks: idx = 1..N, 4 MiB plaintext]
  encChunkLen:        4 bytes (uint32 big-endian)
  encChunk:       encChunkLen (AES-256-GCM, AAD="PQE1-CHUNK:&lt;i&gt;:&lt;isFinal&gt;")</pre>`;

export const DOC_TRANSLATIONS: Record<DocPage, Partial<Record<Lang, { title: string; html: string }>>> = {
  'how-it-works': {
    tr: {
      title: 'PQdock | Nasıl Çalışır',
      html: `<h1>Nasıl çalışır</h1>
<p>pqdock, cihazlar arasında 6 haneli bir alım koduyla dosya aktarır. Hesap yok, mesajlaşma uygulaması yok, ekranlar arasında kopyalanacak uzun linkler yok.</p>

<h2>1. Oturum cihaz kimliği</h2>
<p>Tarayıcınıza HMAC ile imzalanmış bir <code>HttpOnly</code> çerez içinde <code>joker-2134</code> gibi rastgele bir cihaz adı atanır. E-posta veya telefon numarası istenmez ve cihaz adını istediğiniz zaman tek tıkla yenileyebilirsiniz.</p>

<h2>2. Geçici 6 haneli kod</h2>
<p>Alıcı tarayıcı bellekte tek kullanımlık bir kuantum sonrası anahtar çifti (<code>ML-KEM-768 + X25519</code>) üretir ve yalnızca açık anahtarı <code>215-345</code> gibi geçici bir 6 haneli koda kaydeder. Özel anahtar asla cihazdan çıkmaz.</p>
<p>6 haneli kod hiçbir zaman şifreleme parolası olarak kullanılmaz. Yalnızca göndericiyi alıcının tam açık anahtarına yönlendiren, hız sınırlamalı bir eşleştirme belirtecidir.</p>

<h2>3. İstemci tarafında şifreleme ve otomatik silinen aktarım</h2>
<ol>
  <li>Gönderici bir veya birden fazla dosya bırakır (aktarım başına en fazla 50 dosya / toplam 2 GB) ve <code>215-345</code> kodunu girer (veya QR kodu taratır).</li>
  <li>Göndericinin tarayıcısı hem dosya bilgilerini (dosya adları ve türleri) hem de içeriği yerel olarak tek bir <code>.pqe</code> şifreli bloğuna dönüştürür.</li>
  <li>Şifreli blok, tam bayt boyutuna kilitlenmiş 1 saatlik imzalı bir URL ile doğrudan özel nesne depolamasına yüklenir.</li>
  <li>Alıcı gelen isteği onaylar, şifreli veriyi akış halinde indirip yerelde çözer ve depolamadan anında silinmesini tetikler.</li>
  <li>Teslim alınmayan veya reddedilen dosyalar en geç 1 saat içinde otomatik olarak silinir.</li>
</ol>

<h2>4. Çoklu dosya, ayrı indirme (.zip gerekmez)</h2>
<p>Birden fazla dosyayı aynı anda gönderdiğinizde pqdock bunları şifreli bir liste ile tek bir <code>PQE1</code> paketinde birleştirip tek seferde aktarır (sunucu ve depolama yükü tek dosyayla aynıdır). Alıcı onaylayıp yerelde çözdüğünde tarayıcı paketi her bir orijinal dosyaya ayırır; arşiv açmadan dosyaları tek tek veya hepsini birden kaydedebilirsiniz.</p>

<h2>5. Büyük dosyalar ve OPFS akışı (2 GB'a kadar)</h2>
<p>150 MB'a kadar olan dosyalar hız ve Gizli Sekme uyumluluğu için doğrudan RAM'de işlenir. Daha büyük dosyalarda (150 MB – 2 GB) pqdock, tüm dosyayı belleğe yüklemek yerine 4 MiB şifreli parçaları tarayıcınızın özel yerel depolaması (Origin Private File System / OPFS) üzerinden akar şekilde işler.</p>
<p>500 MB üzerindeki dosyalarda cihazınızda <strong>dosya boyutunun yaklaşık 2 katı</strong> boş disk alanı bulunması, normal (gizli olmayan) tarayıcı penceresi kullanılması ve kararlı bir bağlantıda sekmenin açık tutulması gerekir — kesilen büyük yüklemeler kaldığı yerden devam edemez ve yeniden başlatılır. Geçici OPFS dosyaları aktarım biter bitmez veya pqdock yeniden açıldığında otomatik olarak silinir.</p>

<h2>6. Doğrulama parmak izi</h2>
<p>Her iki tarafta da hibrit ortak sırdan türetilen 8 karakterlik bir doğrulama kodu (ör. <code>A7F2-9C1E</code>) görünür. Hassas dosyalarda bu kodu karşılaştırarak araya girme saldırısı olmadığından emin olabilirsiniz.</p>`,
    },
    de: {
      title: "PQdock | So funktioniert's",
      html: `<h1>So funktioniert's</h1>
<p>pqdock überträgt Dateien zwischen Geräten mit einem 6-stelligen Empfangscode — ohne Konto, ohne Messenger und ohne lange Links abtippen zu müssen.</p>

<h2>1. Sitzungs-Gerätename</h2>
<p>Ihr Browser erhält einen zufälligen Namen wie <code>joker-2134</code>, gespeichert in einem HMAC-signierten <code>HttpOnly</code>-Cookie. Keine E-Mail-Adresse, keine Telefonnummer — der Name lässt sich jederzeit neu erzeugen.</p>

<h2>2. Temporärer 6-stelliger Code</h2>
<p>Das empfangende Gerät erzeugt im Arbeitsspeicher ein flüchtiges Post-Quanten-Schlüsselpaar (<code>ML-KEM-768 + X25519</code>) und registriert ausschließlich den öffentlichen Schlüssel unter einem temporären Code wie <code>215-345</code>. Der private Schlüssel verlässt das Gerät nie.</p>
<p>Der 6-stellige Code wird niemals als Passwort zur Verschlüsselung verwendet. Er dient lediglich als kurzlebiger, ratenbegrenzter Verweis auf den vollständigen öffentlichen Schlüssel.</p>

<h2>3. Lokale Verschlüsselung &amp; automatische Löschung</h2>
<ol>
  <li>Der Absender wählt eine oder mehrere Dateien aus (bis zu 50 Dateien / 2 GB gesamt) und gibt <code>215-345</code> ein (oder scannt den QR-Code).</li>
  <li>Der Browser des Absenders verschlüsselt Dateinamen, MIME-Typen und Inhalte lokal in einen einzigen <code>.pqe</code>-Ciphertext-Block.</li>
  <li>Der verschlüsselte Block wird über eine 1 Stunde gültige, auf die exakte Byte-Größe signierte URL direkt in den privaten Objektspeicher hochgeladen.</li>
  <li>Der Empfänger bestätigt den Empfang, streamt und entschlüsselt den Block lokal und löst die sofortige Löschung im Speicher aus.</li>
  <li>Nicht abgeholte oder abgelehnte Dateien werden spätestens nach 1 Stunde automatisch entfernt.</li>
</ol>

<h2>4. Mehrere Dateien, einzelne Downloads (ohne .zip)</h2>
<p>Wenn Sie mehrere Dateien gleichzeitig senden, bündelt pqdock sie samt verschlüsseltem Inhaltsverzeichnis in einen einzigen <code>PQE1</code>-Upload (identischer Relay-Aufwand wie bei einer einzelnen Datei). Nach der Freigabe entschlüsselt der Empfänger-Browser den Block und teilt ihn wieder in jede Originaldatei auf — einzeln oder alle zusammen speicherbar, ohne Entpacken.</p>

<h2>5. Große Dateien &amp; OPFS-Streaming (bis 2 GB)</h2>
<p>Dateien bis 150 MB werden direkt im RAM verschlüsselt und entschlüsselt — maximal schnell und voll kompatibel mit dem privaten Modus. Bei größeren Dateien (150 MB bis 2 GB) streamt pqdock verschlüsselte 4-MiB-Blöcke automatisch über den lokalen Browserspeicher (Origin Private File System / OPFS), statt die gesamte Datei in den Arbeitsspeicher zu laden.</p>
<p>Für Dateien über 500 MB sollte auf dem Gerät etwa die <strong>doppelte Dateigröße</strong> an freiem Speicherplatz verfügbar sein, ein normales Browserfenster verwendet und der Tab bei stabiler Verbindung geöffnet bleiben — abgebrochene große Uploads können nicht fortgesetzt werden. Temporäre OPFS-Dateien werden nach Abschluss oder beim nächsten Besuch automatisch gelöscht.</p>

<h2>6. Prüfcode (Fingerabdruck)</h2>
<p>Beide Seiten zeigen einen 8-stelligen Prüfcode (z. B. <code>A7F2-9C1E</code>) aus dem gemeinsamen Hybrid-Geheimnis an, um bei sensiblen Dateien einen Man-in-the-Middle-Angriff auszuschließen.</p>`,
    },
    fr: {
      title: 'PQdock | Fonctionnement',
      html: `<h1>Comment ça fonctionne</h1>
<p>pqdock transfère des fichiers entre appareils à l'aide d'un simple code à 6 chiffres. Sans compte, sans messagerie et sans lien à recopier.</p>

<h2>1. Identité de session de l'appareil</h2>
<p>Votre navigateur reçoit un nom aléatoire tel que <code>joker-2134</code>, enregistré dans un cookie <code>HttpOnly</code> signé par HMAC. Aucun e-mail ni numéro n'est demandé, et vous pouvez en générer un nouveau à tout moment.</p>

<h2>2. Code éphémère à 6 chiffres</h2>
<p>L'appareil récepteur génère en mémoire une paire de clés post-quantiques éphémère (<code>ML-KEM-768 + X25519</code>) et enregistre uniquement la clé publique sous un code temporaire comme <code>215-345</code>. La clé privée ne quitte jamais votre appareil.</p>
<p>Le code à 6 chiffres n'est jamais utilisé comme mot de passe de chiffrement : c'est un jeton de correspondance éphémère et limité en tentatives pointant vers la clé publique complète.</p>

<h2>3. Chiffrement local et suppression automatique</h2>
<ol>
  <li>L'expéditeur choisit un ou plusieurs fichiers (jusqu'à 50 fichiers / 2 Go au total) et saisit <code>215-345</code> (ou scanne le QR code).</li>
  <li>Son navigateur chiffre localement les métadonnées (noms et types des fichiers) ainsi que les contenus en un seul bloc chiffré <code>.pqe</code>.</li>
  <li>Le bloc chiffré est envoyé directement vers un stockage objet privé via une URL signée valable 1 heure et verrouillée sur la taille exacte en octets.</li>
  <li>Le destinataire accepte le transfert, télécharge et déchiffre le flux localement, puis déclenche la suppression immédiate du stockage.</li>
  <li>Tout fichier refusé ou non récupéré est purgé automatiquement sous 1 heure.</li>
</ol>

<h2>4. Plusieurs fichiers, téléchargements séparés (sans .zip)</h2>
<p>Lorsque vous envoyez plusieurs fichiers à la fois, pqdock les regroupe avec un manifeste chiffré dans un unique envoi <code>PQE1</code> (même coût relais qu'un seul fichier). Une fois accepté et déchiffré localement, le navigateur sépare le bloc en chaque fichier d'origine pour les enregistrer individuellement ou tous ensemble, sans aucune décompression.</p>

<h2>5. Fichiers volumineux et flux OPFS (jusqu'à 2 Go)</h2>
<p>Les fichiers jusqu'à 150 Mo sont chiffrés et déchiffrés directement en RAM pour une vitesse instantanée et une compatibilité totale en navigation privée. Au-delà (de 150 Mo à 2 Go), pqdock traite automatiquement les blocs de 4 Mio via le stockage local privé du navigateur (Origin Private File System / OPFS) afin de garder la consommation mémoire très faible.</p>
<p>Pour les fichiers de plus de 500 Mo, prévoyez environ <strong>2× la taille du fichier</strong> en espace libre sur l'appareil, utilisez une fenêtre normale et gardez l'onglet ouvert sur une connexion stable — un envoi interrompu doit être relancé depuis le début. Les fichiers temporaires OPFS sont supprimés automatiquement dès la fin du transfert ou à la visite suivante.</p>

<h2>6. Empreinte de vérification</h2>
<p>Les deux appareils affichent un code de vérification à 8 caractères (ex. <code>A7F2-9C1E</code>) dérivé du secret hybride partagé afin de confirmer l'absence d'interception sur les fichiers sensibles.</p>`,
    },
  },

  'post-quantum': {
    tr: {
      title: 'PQdock | Kuantum Sonrası',
      html: `<h1>Kuantum Sonrası Şartname (PQE1)</h1>
<p>Hem dosya aktarımları hem de çevrimdışı <a href="/encrypt">Şifrele</a> aracı aynı açık <code>PQE1</code> ikili dosya biçimini kullanır.</p>

<h2>Kriptografik Bileşenler</h2>
<ul>
  <li><strong>Hibrit KEM:</strong> NIST FIPS 203 <code>ML-KEM-768</code> + klasik <code>X25519</code> ECDH.</li>
  <li><strong>Anahtar türetme:</strong> <code>HKDF-SHA-256</code> (hibrit) veya 600.000 yinelemeli <code>PBKDF2-HMAC-SHA-256</code> (parola).</li>
  <li><strong>Simetrik şifreleme:</strong> Tarayıcının yerleşik Web Crypto API'si ile 4 MiB doğrulamalı parçalar halinde <code>AES-256-GCM</code>.</li>
</ul>

<h2>Neden hibrit?</h2>
<p>Bir saldırganın oturum anahtarını ele geçirebilmesi için hem ML-KEM-768 hem de X25519 algoritmasını aynı anda kırması gerekir. Bu yaklaşım, hem gelecekteki kuantum bilgisayarlara ("şimdi topla, sonra çöz") hem de olası klasik zafiyetlere karşı çift katmanlı koruma sağlar.</p>

<h2>İkili dosya düzeni</h2>
${PQE1_SPEC_BLOCK}`,
    },
    de: {
      title: 'PQdock | Post-Quanten',
      html: `<h1>Post-Quanten-Spezifikation (PQE1)</h1>
<p>Sowohl Übertragungen als auch das Offline-Werkzeug <a href="/encrypt">Verschlüsseln</a> verwenden dasselbe offene <code>PQE1</code>-Binärformat.</p>

<h2>Primitive</h2>
<ul>
  <li><strong>Hybrides KEM:</strong> NIST FIPS 203 <code>ML-KEM-768</code> + klassisches <code>X25519</code> ECDH.</li>
  <li><strong>Schlüsselableitung:</strong> <code>HKDF-SHA-256</code> (Hybrid) oder <code>PBKDF2-HMAC-SHA-256</code> mit 600.000 Iterationen (Passphrase).</li>
  <li><strong>Datenverschlüsselung:</strong> <code>AES-256-GCM</code> über die native Web Crypto API in authentifizierten 4-MiB-Blöcken.</li>
</ul>

<h2>Warum hybrid?</h2>
<p>Ein Angreifer müsste sowohl ML-KEM-768 als auch X25519 brechen, um den Sitzungsschlüssel wiederherzustellen — Schutz gegen künftige Quantencomputer („Harvest now, decrypt later“) ebenso wie gegen unerwartete klassische Schwächen.</p>

<h2>Binärlayout</h2>
${PQE1_SPEC_BLOCK}`,
    },
    fr: {
      title: 'PQdock | Post-Quantique',
      html: `<h1>Spécification Post-Quantique (PQE1)</h1>
<p>Les transferts comme l'outil hors ligne <a href="/encrypt">Chiffrer</a> utilisent le même format binaire ouvert <code>PQE1</code>.</p>

<h2>Primitives</h2>
<ul>
  <li><strong>KEM hybride :</strong> NIST FIPS 203 <code>ML-KEM-768</code> + <code>X25519</code> ECDH classique.</li>
  <li><strong>Dérivation de clé :</strong> <code>HKDF-SHA-256</code> (hybride) ou <code>PBKDF2-HMAC-SHA-256</code> à 600 000 itérations (phrase secrète).</li>
  <li><strong>Chiffrement symétrique :</strong> <code>AES-256-GCM</code> via l'API Web Crypto native par blocs authentifiés de 4 Mio.</li>
</ul>

<h2>Pourquoi hybride ?</h2>
<p>Un attaquant devrait casser à la fois ML-KEM-768 et X25519 pour récupérer la clé de session, protégeant contre les futurs ordinateurs quantiques (« collecter maintenant, déchiffrer plus tard ») comme contre toute faiblesse classique imprévue.</p>

<h2>Structure binaire</h2>
${PQE1_SPEC_BLOCK}`,
    },
  },

  faq: {
    tr: {
      title: 'PQdock | SSS',
      html: `<h1>Sıkça Sorulan Sorular</h1>

<h2>pqdock dosyalarımı veya dosya adlarını görebilir mi?</h2>
<p>Hayır. Hem dosya adı hem de içerik, yüklemeden önce tarayıcınızda şifrelenir. Sunucumuz yalnızca 6 haneli kodu ve kısa ömürlü imzalı depolama bağlantılarını yönlendirir.</p>

<h2>Dosyalar ne kadar süre saklanır?</h2>
<p>Dosyalar alıcı tarafından indirildiği (veya reddedildiği) anda silinir. Teslim alınmayan dosyalar en geç 1 saat içinde otomatik olarak silinir.</p>

<h2>Maksimum dosya boyutu nedir?</h2>
<p>Aktarım başına toplam 2 GB'a (ve en fazla 50 dosyaya) kadar desteklenir. 150 MB'a kadar olan aktarımlar doğrudan bellekte işlenir; daha büyük dosyalar RAM kullanımını düşük tutmak için tarayıcınızın geçici yerel depolaması (OPFS) üzerinden 4 MiB parçalar halinde akar. 500 MB üzerindeki dosyalarda kararlı bir bağlantıda sekmeyi açık tutun (kesilirse yeniden başlar), normal (gizli olmayan) tarayıcı modu kullanın ve dosya boyutunun ~2 katı boş alan bulundurun.</p>

<h2>Neden Aktar sayfasında reklam var da Şifrele sayfasında yok?</h2>
<p>Aktar sayfasındaki tek ve sade reklam alanı, hizmetin ücretsiz ve hesapsız kalması için bulut aktarım maliyetlerini karşılar. <a href="/encrypt">Şifrele</a> sayfası hiçbir sunucuya ihtiyaç duymadığı için sıfır reklam ve sıfır üçüncü taraf betiği ile tamamen çevrimdışı çalışır.</p>

<h2>Şifrele sayfası gerçekten çevrimdışı mı çalışıyor?</h2>
<p>Evet. Sayfa yüklendikten sonra Uçak Modunu açsanız bile dosyalarınızı yerelde şifreleyebilir ve çözebilirsiniz. Tarayıcının kendisi bu sayfada <code>connect-src 'none'</code> kuralını zorunlu kılar.</p>

<h2>pqdock açık kaynak mı?</h2>
<p>Evet. Hem istemci tarafındaki kuantum sonrası şifreleme kodu hem de aktarım sunucusu <a href="https://github.com/pqdock/pqdock" target="_blank" rel="noopener noreferrer">GitHub</a> üzerinde açık kaynaktır; herkes her satırı inceleyebilir veya kendi sunucusunda barındırabilir.</p>`,
    },
    de: {
      title: 'PQdock | FAQ',
      html: `<h1>Häufig gestellte Fragen</h1>

<h2>Kann pqdock meine Dateien oder Dateinamen einsehen?</h2>
<p>Nein. Sowohl der Dateiname als auch der Inhalt werden vor dem Hochladen im Browser verschlüsselt. Unser Server vermittelt lediglich den 6-stelligen Code und kurzlebige signierte Speicher-URLs.</p>

<h2>Wie lange werden Dateien gespeichert?</h2>
<p>Dateien werden sofort nach dem Herunterladen (oder Ablehnen) gelöscht. Nicht abgeholte Dateien werden nach maximal 1 Stunde automatisch entfernt.</p>

<h2>Was ist die maximale Dateigröße?</h2>
<p>Bis zu 2 GB gesamt (und bis zu 50 Dateien) pro Übertragung. Dateien bis 150 MB laufen direkt im Arbeitsspeicher; größere Dateien werden in 4-MiB-Blöcken über das lokale Origin Private File System (OPFS) gestreamt, damit der RAM-Bedarf gering bleibt. Für Dateien über 500 MB bitte den Tab bei stabiler Verbindung geöffnet lassen (bei Abbruch Neustart nötig), den normalen Browsermodus nutzen und etwa 2× Dateigröße freien Speicher bereithalten.</p>

<h2>Warum zeigt Senden Werbung, Verschlüsseln aber nicht?</h2>
<p>Eine einzelne dezente Anzeige auf der Senden-Seite finanziert den Cloud-Relay, damit Übertragungen ohne Konto kostenlos bleiben. Die Seite <a href="/encrypt">Verschlüsseln</a> benötigt keinen Server und läuft völlig werbe- und skriptfrei offline.</p>

<h2>Funktioniert Verschlüsseln wirklich offline?</h2>
<p>Ja. Sobald die Seite geladen ist, können Sie den Flugmodus einschalten und Dateien lokal verschlüsseln oder entschlüsseln. Der Browser erzwingt auf dieser Route <code>connect-src 'none'</code>.</p>

<h2>Ist pqdock Open Source?</h2>
<p>Ja. Sowohl die clientseitige Post-Quanten-Kryptografie als auch der Relay-Backend-Code sind auf <a href="https://github.com/pqdock/pqdock" target="_blank" rel="noopener noreferrer">GitHub</a> quelloffen einsehbar und selbst hostbar.</p>`,
    },
    fr: {
      title: 'PQdock | FAQ',
      html: `<h1>Questions fréquentes</h1>

<h2>pqdock peut-il lire mes fichiers ou leurs noms ?</h2>
<p>Non. Le nom comme le contenu sont chiffrés dans votre navigateur avant l'envoi. Notre serveur ne gère que le code à 6 chiffres et des URL signées éphémères.</p>

<h2>Combien de temps les fichiers sont-ils conservés ?</h2>
<p>Les fichiers sont supprimés immédiatement après le téléchargement (ou le refus). Tout fichier non récupéré est purgé automatiquement au bout d'1 heure.</p>

<h2>Quelle est la taille maximale d'un fichier ?</h2>
<p>Jusqu'à 2 Go au total (et jusqu'à 50 fichiers) par transfert. Les fichiers jusqu'à 150 Mo sont traités directement en mémoire ; les fichiers plus volumineux transitent par blocs de 4 Mio via le stockage local du navigateur (OPFS) afin de limiter la RAM. Au-delà de 500 Mo, gardez l'onglet ouvert sur une connexion stable (une coupure oblige à recommencer), utilisez un onglet normal et prévoyez environ 2× la taille du fichier en espace libre.</p>

<h2>Pourquoi y a-t-il une publicité sur Transférer mais pas sur Chiffrer ?</h2>
<p>Une unique publicité discrète sur Transférer finance le relais cloud pour garder le service gratuit et sans compte. La page <a href="/encrypt">Chiffrer</a> ne nécessite aucun serveur et fonctionne entièrement hors ligne, sans publicité ni script tiers.</p>

<h2>L'outil Chiffrer fonctionne-t-il vraiment hors ligne ?</h2>
<p>Oui. Une fois la page chargée, vous pouvez activer le mode Avion et chiffrer ou déchiffrer vos fichiers localement. Le navigateur impose lui-même <code>connect-src 'none'</code> sur cette page.</p>

<h2>pqdock est-il open source ?</h2>
<p>Oui. La cryptographie post-quantique côté client comme le serveur de relais sont open source sur <a href="https://github.com/pqdock/pqdock" target="_blank" rel="noopener noreferrer">GitHub</a> afin que chacun puisse auditer le code ou l'auto-héberger.</p>`,
    },
  },

  privacy: {
    tr: {
      title: 'PQdock | Gizlilik',
      html: `<h1>Gizlilik Politikası</h1>
<p><strong>Yürürlük tarihi:</strong> Aralık 2026</p>

<h2>1. Sıfır bilgi dosya aktarımı</h2>
<p>pqdock şifresiz dosya içeriklerini veya dosya adlarını asla görmez. Tüm aktarımlar yüklemeden önce istemci tarafında Hibrit ML-KEM-768 + X25519 ve AES-256-GCM ile şifrelenir; teslimatta hemen veya en geç 1 saat içinde silinir. 150 MB üzerindeki dosyalarda yalnızca cihaz içinde geçici OPFS tarayıcı depolaması kullanılır ve aktarım sonrası otomatik olarak temizlenir.</p>

<h2>2. Cihaz oturum çerezi</h2>
<p>Tarayıcınıza <code>joker-2134</code> gibi takma bir cihaz adı atamak için HMAC ile imzalanmış tek bir birinci taraf <code>HttpOnly</code> çerezi (<code>pqdock_id</code>) kullanılır. Kişisel veri içermez ve üst çubuktan dilediğiniz zaman yenilenebilir.</p>

<h2>3. Kötüye kullanım koruması</h2>
<p>Aktarım oluşturma uç noktaları, altyapıyı botlara karşı korumak için bellekte tutulan geçici IP hız sınırları ve Cloudflare Turnstile doğrulaması kullanır. Sayaçlar otomatik olarak silinir ve arşivlenmez.</p>

<h2>4. Reklamlar (Google AdSense)</h2>
<p>Aktar sayfasında Google AdSense reklamları gösterilebilir. Google dahil üçüncü taraf satıcılar, bu siteye veya diğer sitelere yapılan önceki ziyaretlere dayalı reklam sunmak için çerez kullanabilir. Kişiselleştirilmiş reklam tercihlerinizi <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google Reklam Ayarları</a> üzerinden yönetebilirsiniz.</p>

<h2>5. Çevrimdışı şifreleyici yalıtımı</h2>
<p><a href="/encrypt">Şifrele</a> sayfası Google AdSense, Turnstile veya herhangi bir harici betik yüklemez ve <code>Content-Security-Policy: connect-src 'none'</code> politikasını uygular.</p>

<h2>6. İletişim</h2>
<p>Gizlilik veya güvenlik soruları için <a href="mailto:info@pqdock.com">info@pqdock.com</a> adresinden ulaşabilirsiniz.</p>`,
    },
    de: {
      title: 'PQdock | Datenschutz',
      html: `<h1>Datenschutzerklärung</h1>
<p><strong>Stand:</strong> Dezember 2026</p>

<h2>1. Zero-Knowledge-Dateitransfer</h2>
<p>pqdock hat niemals Zugriff auf unverschlüsselte Dateiinhalte oder Dateinamen. Alle Dateien werden vor dem Hochladen clientseitig mit Hybrid ML-KEM-768 + X25519 und AES-256-GCM verschlüsselt und unmittelbar nach der Zustellung bzw. nach spätestens 1 Stunde gelöscht. Bei Dateien über 150 MB wird temporärer lokaler OPFS-Browserspeicher ausschließlich auf Ihrem Gerät verwendet und anschließend automatisch geleert.</p>

<h2>2. Sitzungs-Cookie für Gerätenamen</h2>
<p>Wir setzen ein einziges, HMAC-signiertes First-Party-<code>HttpOnly</code>-Cookie (<code>pqdock_id</code>), um Ihrem Browser einen pseudonymen Gerätenamen wie <code>joker-2134</code> zuzuordnen. Es enthält keine personenbezogenen Daten und kann jederzeit erneuert werden.</p>

<h2>3. Missbrauchsschutz</h2>
<p>Endpunkte zur Transfererstellung nutzen kurzlebige IP-Ratenlimits im Arbeitsspeicher sowie Cloudflare Turnstile zum Schutz vor Bots. Zähler verfallen automatisch und werden nicht dauerhaft gespeichert.</p>

<h2>4. Werbung (Google AdSense)</h2>
<p>Auf der Senden-Seite können Anzeigen von Google AdSense eingeblendet werden. Drittanbieter einschließlich Google verwenden Cookies, um Anzeigen anhand vorheriger Besuche auszuspielen. Personalisierte Werbung können Sie in den <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google-Anzeigeneinstellungen</a> verwalten.</p>

<h2>5. Isolation des Offline-Tresors</h2>
<p>Die Seite <a href="/encrypt">Verschlüsseln</a> lädt weder Google AdSense noch Turnstile oder externe Skripte und erzwingt <code>Content-Security-Policy: connect-src 'none'</code>.</p>

<h2>6. Kontakt</h2>
<p>Bei Fragen zu Datenschutz oder Sicherheit erreichen Sie uns unter <a href="mailto:info@pqdock.com">info@pqdock.com</a>.</p>`,
    },
    fr: {
      title: 'PQdock | Confidentialité',
      html: `<h1>Politique de confidentialité</h1>
<p><strong>Date d'effet :</strong> décembre 2026</p>

<h2>1. Relais de fichiers zéro connaissance</h2>
<p>pqdock ne voit jamais le contenu ni le nom des fichiers en clair. Tous les transferts sont chiffrés côté client par ML-KEM-768 + X25519 et AES-256-GCM avant l'envoi, puis supprimés dès la réception ou sous 1 heure. Pour les fichiers de plus de 150 Mo, un stockage OPFS temporaire local au navigateur est utilisé uniquement sur votre appareil et effacé automatiquement après le transfert.</p>

<h2>2. Cookie de session de l'appareil</h2>
<p>Un unique cookie interne <code>HttpOnly</code> signé par HMAC (<code>pqdock_id</code>) attribue à votre navigateur un nom pseudonyme tel que <code>joker-2134</code>. Il ne contient aucune donnée personnelle et peut être renouvelé à tout moment.</p>

<h2>3. Protection contre les abus</h2>
<p>Les points de terminaison de création de transfert utilisent des limites de débit IP temporaires en mémoire et la vérification Cloudflare Turnstile. Les compteurs expirent automatiquement et ne sont pas archivés.</p>

<h2>4. Publicité (Google AdSense)</h2>
<p>La page Transférer peut afficher des annonces fournies par Google AdSense. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction des visites précédentes. Vous pouvez gérer vos préférences dans les <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Paramètres des annonces Google</a>.</p>

<h2>5. Isolement de l'outil hors ligne</h2>
<p>La page <a href="/encrypt">Chiffrer</a> ne charge ni Google AdSense, ni Turnstile, ni aucun script externe, et applique <code>Content-Security-Policy: connect-src 'none'</code>.</p>

<h2>6. Contact</h2>
<p>Pour toute question relative à la confidentialité ou à la sécurité, contactez <a href="mailto:info@pqdock.com">info@pqdock.com</a>.</p>`,
    },
  },
};
