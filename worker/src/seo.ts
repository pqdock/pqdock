export type SeoLang = 'en' | 'tr' | 'de' | 'fr';

const ORIGIN = 'https://pqdock.com';
const SUPPORTED_LANGS: ReadonlyArray<SeoLang> = ['en', 'tr', 'de', 'fr'];

const SEO_META: Record<string, Record<SeoLang, { title: string; desc: string }>> = {
  '/': {
    en: {
      title: 'pqdock | Fast, No-Account Post-Quantum File Transfer (Up to 2 GB)',
      desc: 'Send files up to 2 GB between devices with a 6-digit code. No account, open-source, post-quantum encrypted, deleted immediately on download.',
    },
    tr: {
      title: 'pqdock | Hesapsız, Hızlı ve Kuantum Sonrası Şifreli Dosya Aktarımı (2 GB)',
      desc: '6 haneli kodla cihazlar arasında 2 GB kadar dosya gönderin. Hesap yok, açık kaynak, kuantum sonrası şifreli ve indirilince anında silinir.',
    },
    de: {
      title: 'pqdock | Schneller Post-Quanten-Dateitransfer ohne Konto (bis 2 GB)',
      desc: 'Dateien bis 2 GB per 6-stelligem Code zwischen Geräten senden. Ohne Konto, Open Source, Post-Quanten-verschlüsselt und nach Download sofort gelöscht.',
    },
    fr: {
      title: 'pqdock | Transfert de fichiers post-quantique sans compte (jusqu’à 2 Go)',
      desc: 'Envoyez jusqu’à 2 Go entre appareils avec un code à 6 chiffres. Sans compte, open source, chiffré post-quantique et supprimé dès le téléchargement.',
    },
  },
  '/encrypt': {
    en: {
      title: 'pqdock Encrypt | 100% Offline Post-Quantum File Encryption',
      desc: 'Encrypt and decrypt files locally in your browser with zero network access using Hybrid ML-KEM-768 + X25519 or Passphrase AES-256-GCM.',
    },
    tr: {
      title: 'pqdock Şifrele | %100 Çevrimdışı Kuantum Sonrası Dosya Şifreleme',
      desc: 'Dosyalarınızı internete çıkmadan tarayıcınızda şifreleyin ve çözün. ML-KEM-768 + X25519 veya parola tabanlı AES-256-GCM.',
    },
    de: {
      title: 'pqdock Verschlüsseln | 100 % Offline Post-Quanten-Dateiverschlüsselung',
      desc: 'Dateien lokal im Browser ohne Netzwerkzugriff mit ML-KEM-768 + X25519 oder Passphrase AES-256-GCM verschlüsseln und entschlüsseln.',
    },
    fr: {
      title: 'pqdock Chiffrer | Chiffrement de fichiers post-quantique 100 % hors ligne',
      desc: 'Chiffrez et déchiffrez vos fichiers localement dans votre navigateur sans réseau grâce à ML-KEM-768 + X25519 ou AES-256-GCM.',
    },
  },
  '/guides': {
    en: {
      title: 'pqdock Guides | Practical File Transfer & Encryption Guides',
      desc: 'Practical guides on secure file transfer on shared computers, zero-knowledge encryption, post-quantum cryptography, uncompressed photo sharing, and QR transfers.',
    },
    tr: {
      title: 'pqdock Rehberler | Güvenli Dosya Aktarımı ve Şifreleme Rehberleri',
      desc: 'Ortak bilgisayarlarda güvenli dosya aktarımı, sıfır bilgi şifreleme, kuantum sonrası kriptografi, sıkıştırmasız fotoğraf paylaşımı ve QR aktarımı rehberleri.',
    },
    de: {
      title: 'pqdock Ratgeber | Praxisnahe Anleitungen für Dateitransfer & Verschlüsselung',
      desc: 'Praxisnahe Ratgeber zu sicherem Dateitransfer auf fremden PCs, Zero-Knowledge-Verschlüsselung, Post-Quanten-Kryptografie, verlustfreien Fotos und QR-Codes.',
    },
    fr: {
      title: 'Guides pqdock | Transfert sécurisé de fichiers et chiffrement',
      desc: 'Guides pratiques sur le transfert sur ordinateur partagé, le chiffrement zéro connaissance, la cryptographie post-quantique, les photos non compressées et les QR codes.',
    },
  },
  '/guides/safe-file-transfer-public-computers': {
    en: {
      title: 'Safe File Transfer on Public & Print-Shop Computers | pqdock Guides',
      desc: 'How to move a document to a print-shop, university, or hotel computer without logging into Gmail, WhatsApp, or Google Drive.',
    },
    tr: {
      title: 'Ortak ve Kırtasiye Bilgisayarlarında Güvenli Dosya Aktarımı | pqdock Rehberler',
      desc: 'Kırtasiye, kütüphane veya otel bilgisayarlarında Gmail, WhatsApp veya Google Drive oturumu açmadan güvenli dosya yazdırma rehberi.',
    },
    de: {
      title: 'Sicherer Dateitransfer auf öffentlichen & Copyshop-PCs | pqdock Ratgeber',
      desc: 'So drucken Sie Dokumente im Copyshop, Hotel oder in der Bibliothek, ohne sich bei Gmail, WhatsApp oder Google Drive anzumelden.',
    },
    fr: {
      title: 'Transférer un fichier sur un ordinateur public sans connexion | Guides pqdock',
      desc: 'Comment imprimer un document en boutique ou à l’hôtel sans vous connecter à Gmail, WhatsApp ou Google Drive.',
    },
  },
  '/guides/whatsapp-web-risks-shared-computers': {
    en: {
      title: 'Risks of Using WhatsApp Web on Shared Computers & Safer Alternatives | pqdock Guides',
      desc: 'Why scanning WhatsApp Web on a shared computer exposes years of chats and files, and safer zero-login alternatives for moving documents.',
    },
    tr: {
      title: 'Ortak Bilgisayarlarda WhatsApp Web Kullanmanın Riskleri | pqdock Rehberler',
      desc: 'Tek bir PDF almak için ortak bilgisayarda WhatsApp Web açmanın yıllarca biriken sohbetleri nasıl riske attığı ve daha güvenli alternatifler.',
    },
    de: {
      title: 'Risiken von WhatsApp Web auf fremden PCs & sichere Alternativen | pqdock Ratgeber',
      desc: 'Warum WhatsApp Web auf geteilten Computern jahrelange Chats und Downloads gefährdet und welche Alternativen ohne Anmeldung sicherer sind.',
    },
    fr: {
      title: 'Risques de WhatsApp Web sur ordinateur partagé et alternatives | Guides pqdock',
      desc: 'Pourquoi ouvrir WhatsApp Web sur un PC partagé expose vos conversations et téléchargements, et quelles alternatives sans compte utiliser.',
    },
  },
  '/guides/what-is-zero-knowledge-encryption': {
    en: {
      title: 'What Is Zero-Knowledge Encryption and Why Does It Matter? | pqdock Guides',
      desc: 'A plain-English explanation of zero-knowledge encryption, why HTTPS alone is not enough, and how to verify a service cannot read your files.',
    },
    tr: {
      title: 'Sıfır Bilgi (Zero-Knowledge) Şifreleme Nedir ve Neden Önemlidir? | pqdock Rehberler',
      desc: 'Sıfır bilgi mimarisinin sade anlatımı, yalnızca HTTPS kullanımının neden yetmediği ve bir servisin dosyalarınızı okuyamadığını doğrulama yolları.',
    },
    de: {
      title: 'Was ist Zero-Knowledge-Verschlüsselung und warum ist sie wichtig? | pqdock Ratgeber',
      desc: 'Verständliche Erklärung von Zero-Knowledge-Verschlüsselung, warum HTTPS allein nicht reicht und wie Sie echten Datenschutz prüfen.',
    },
    fr: {
      title: 'Qu’est-ce que le chiffrement zéro connaissance ? | Guides pqdock',
      desc: 'Explication claire du chiffrement zéro connaissance, des limites du simple HTTPS et de la manière de vérifier qu’un service ne lit pas vos fichiers.',
    },
  },
  '/guides/post-quantum-cryptography-harvest-now-decrypt-later': {
    en: {
      title: 'Post-Quantum Cryptography (PQC): Defending Against Harvest Now, Decrypt Later | pqdock Guides',
      desc: 'Why sensitive documents need quantum-resistant encryption today, and how Hybrid ML-KEM-768 + X25519 stops future decryption attacks.',
    },
    tr: {
      title: 'Kuantum Sonrası Kriptografi (PQC) ve Şimdi Topla Sonra Çöz Tehdidi | pqdock Rehberler',
      desc: 'Uzun ömürlü hassas belgelerin neden bugün kuantuma dayanıklı şifreleme gerektirdiği ve Hibrit ML-KEM-768 + X25519 koruması.',
    },
    de: {
      title: 'Post-Quanten-Kryptografie (PQC): Schutz vor Harvest Now, Decrypt Later | pqdock Ratgeber',
      desc: 'Warum sensible Dokumente schon heute quantensichere Verschlüsselung brauchen und wie Hybrid ML-KEM-768 + X25519 schützt.',
    },
    fr: {
      title: 'Cryptographie post-quantique (PQC) : contrer Collecter aujourd’hui, déchiffrer demain | Guides pqdock',
      desc: 'Pourquoi les documents durables nécessitent dès aujourd’hui un chiffrement hybride ML-KEM-768 + X25519 résistant au quantique.',
    },
  },
  '/guides/send-uncompressed-photos-design-files': {
    en: {
      title: 'Sending Uncompressed Photos & Design Files Quickly and Securely | pqdock Guides',
      desc: 'Why messaging apps degrade image quality, strip color profiles, and shrink videos, and how to transfer original RAW, PSD, and 4K files up to 2 GB intact.',
    },
    tr: {
      title: 'Sıkıştırmasız Fotoğraf ve Tasarım Dosyalarını Hızlı ve Güvenli Gönderme | pqdock Rehberler',
      desc: 'Mesajlaşma uygulamalarının görüntü kalitesini ve EXIF verilerini nasıl bozduğu, 2 GB kadar RAW, PSD ve 4K dosyaları kayıpsız aktarma yolları.',
    },
    de: {
      title: 'Unkomprimierte Fotos & Designdateien schnell und sicher senden | pqdock Ratgeber',
      desc: 'Wie Messenger Bildqualität und Farbprofile zerstören und wie Sie RAW-, PSD- und 4K-Dateien bis 2 GB bitgenau übertragen.',
    },
    fr: {
      title: 'Envoyer des photos non compressées et fichiers design sans perte | Guides pqdock',
      desc: 'Pourquoi les messageries dégradent vos photos et vidéos, et comment transférer RAW, PSD et 4K jusqu’à 2 Go à l’octet près.',
    },
  },
  '/guides/temporary-file-sharing-without-account': {
    en: {
      title: 'Temporary File Sharing Without an Account: Best Use Cases | pqdock Guides',
      desc: 'When permanent cloud drives create unnecessary clutter and privacy risk, and the best everyday workflows for ephemeral, account-free file sharing.',
    },
    tr: {
      title: 'Hesapsız Geçici Dosya Paylaşımı: En İyi Kullanım Senaryoları | pqdock Rehberler',
      desc: 'Kalıcı bulut klasörlerinin gereksiz risk oluşturduğu durumlar ve otomatik silinen, hesapsız dosya paylaşımının en verimli kullanım alanları.',
    },
    de: {
      title: 'Temporäres Filesharing ohne Konto: Die besten Anwendungsfälle | pqdock Ratgeber',
      desc: 'Wann dauerhafte Cloud-Links unnötige Risiken schaffen und wo sich selbstlöschender Dateitransfer ohne Konto im Alltag bewährt.',
    },
    fr: {
      title: 'Partage temporaire de fichiers sans compte : meilleurs usages | Guides pqdock',
      desc: 'Quand les liens cloud permanents créent des risques inutiles et quels usages bénéficient le plus d’un transfert éphémère sans compte.',
    },
  },
  '/guides/client-side-vs-server-side-encryption': {
    en: {
      title: 'Client-Side (Browser) vs. Server-Side Encryption: Key Differences | pqdock Guides',
      desc: 'How client-side browser encryption differs from standard server-side encryption, who holds the keys, and how to inspect uploads in DevTools yourself.',
    },
    tr: {
      title: 'İstemci Taraflı (Tarayıcı) ve Sunucu Taraflı Şifreleme Arasındaki Farklar | pqdock Rehberler',
      desc: 'Tarayıcıda yapılan şifreleme ile standart sunucu şifrelemesi arasındaki farklar, anahtarların kimde durduğu ve DevTools ile doğrulama.',
    },
    de: {
      title: 'Clientseitige (Browser) vs. serverseitige Verschlüsselung: Die Unterschiede | pqdock Ratgeber',
      desc: 'Wie sich Browser-Verschlüsselung von serverseitiger Verschlüsselung unterscheidet, wer die Schlüssel hält und wie Sie Uploads in DevTools prüfen.',
    },
    fr: {
      title: 'Chiffrement côté client (navigateur) vs côté serveur : différences clés | Guides pqdock',
      desc: 'Différences entre chiffrement navigateur et serveur, gestion des clés et vérification directe de vos envois dans DevTools.',
    },
  },
  '/guides/instant-phone-to-pc-transfer-qr-code': {
    en: {
      title: 'Instant Phone-to-PC File Transfer Using QR Codes | pqdock Guides',
      desc: 'How to move photos, scanned PDFs, and videos between iPhone, Android, Windows, and macOS in seconds using a browser QR code with no cables or app installs.',
    },
    tr: {
      title: 'QR Kod ile Telefondan Bilgisayara Anında Dosya Aktarımı | pqdock Rehberler',
      desc: 'Kablo veya uygulama kurmadan iPhone, Android, Windows ve macOS arasında tarayıcı QR koduyla saniyeler içinde fotoğraf ve belge aktarın.',
    },
    de: {
      title: 'Sofortiger Datei-Transfer vom Handy auf den PC per QR-Code | pqdock Ratgeber',
      desc: 'Fotos, Scans und Videos zwischen iPhone, Android, Windows und macOS in Sekunden per Browser-QR-Code ohne Kabel oder App übertragen.',
    },
    fr: {
      title: 'Transfert instantané téléphone vers PC par QR code | Guides pqdock',
      desc: 'Transférez photos, PDF scannés et vidéos entre iPhone, Android, Windows et macOS en quelques secondes via un simple QR code navigateur.',
    },
  },
  '/solutions': {
    en: {
      title: 'pqdock Solutions | Private Deployment & Dedicated Post-Quantum Transfer',
      desc: 'Deploy pqdock on your own infrastructure for confidential documents. Face-to-face setup in Turkey, remote setup worldwide. Request pricing.',
    },
    tr: {
      title: 'pqdock Çözümler | Kurumsal Özel Kurulum ve Güvenli Dosya Aktarımı',
      desc: 'Gizli belgeler için pqdock’u kendi sunucunuzda veya özel bulutunuzda çalıştırın. Türkiye’de yüz yüze, dünya genelinde çevrimiçi kurulum.',
    },
    de: {
      title: 'pqdock Lösungen | Privates Hosting & dedizierter Dateitransfer',
      desc: 'Betreiben Sie pqdock auf eigener Infrastruktur für vertrauliche Dokumente. Persönliche Einrichtung in der Türkei, weltweit online.',
    },
    fr: {
      title: 'pqdock Solutions | Déploiement privé & transfert confidentiel',
      desc: 'Déployez pqdock sur votre propre infrastructure pour vos documents sensibles. Installation sur site en Turquie, à distance dans le monde.',
    },
  },
  '/apps': {
    en: {
      title: 'pqdock Apps | Native P2P & Cloud Relay Apps (Coming Soon)',
      desc: 'Upcoming desktop and mobile apps with both zero-server direct P2P mode for classified files and encrypted R2 cloud relay mode.',
    },
    tr: {
      title: 'pqdock Uygulamalar | P2P ve Bulut Destekli Uygulamalar (Yakında)',
      desc: 'Yakında gelecek masaüstü ve mobil uygulamalar: gizli belgeler için sunucusuz doğrudan P2P modu ve şifreli R2 bulut aktarım modu.',
    },
    de: {
      title: 'pqdock Apps | Native P2P- & Cloud-Relay-Apps (Demnächst)',
      desc: 'Kommende Desktop- und Mobile-Apps mit direktem P2P-Modus ohne Server für vertrauliche Daten sowie verschlüsseltem R2-Relay.',
    },
    fr: {
      title: 'pqdock Applications | Modes P2P direct et relais cloud (Bientôt)',
      desc: 'Applications bureau et mobile à venir : mode P2P sans serveur pour les documents confidentiels et relais cloud R2 chiffré.',
    },
  },
  '/feedback': {
    en: {
      title: 'pqdock Feedback & Contact | info@pqdock.com',
      desc: 'Send feedback, bug reports, or questions directly to the pqdock team at info@pqdock.com.',
    },
    tr: {
      title: 'pqdock Geri Bildirim ve İletişim | info@pqdock.com',
      desc: 'Görüşlerinizi, hata bildirimlerinizi veya sorularınızı doğrudan info@pqdock.com adresine veya form üzerinden iletin.',
    },
    de: {
      title: 'pqdock Feedback & Kontakt | info@pqdock.com',
      desc: 'Senden Sie Feedback, Fehlerberichte oder Fragen direkt an info@pqdock.com.',
    },
    fr: {
      title: 'pqdock Contact & Avis | info@pqdock.com',
      desc: 'Envoyez vos retours, signalements ou questions directement à info@pqdock.com.',
    },
  },
  '/how-it-works': {
    en: {
      title: 'How pqdock Works | 6-Digit Code & Post-Quantum Encryption',
      desc: 'Learn how pqdock transfers up to 2 GB with ephemeral ML-KEM-768 keys, OPFS streaming, and instant deletion on download.',
    },
    tr: {
      title: 'pqdock Nasıl Çalışır | 6 Haneli Kod ve Kuantum Sonrası Şifreleme',
      desc: 'pqdock’un geçici ML-KEM-768 anahtarları, OPFS akışı ve indirme sonrası anında silme ile nasıl çalıştığını öğrenin.',
    },
    de: {
      title: 'So funktioniert pqdock | 6-stelliger Code & Post-Quanten-Schutz',
      desc: 'Erfahren Sie, wie pqdock bis zu 2 GB mit flüchtigen ML-KEM-768-Schlüsseln, OPFS-Streaming und sofortiger Löschung überträgt.',
    },
    fr: {
      title: 'Comment fonctionne pqdock | Code à 6 chiffres et chiffrement post-quantique',
      desc: 'Découvrez comment pqdock transfère jusqu’à 2 Go avec clés ML-KEM-768 éphémères, flux OPFS et suppression immédiate.',
    },
  },
  '/post-quantum': {
    en: {
      title: 'pqdock Post-Quantum Specification (PQE1) | ML-KEM-768 + X25519',
      desc: 'Technical specification of pqdock’s open PQE1 binary format using Hybrid ML-KEM-768 (FIPS 203), X25519, and AES-256-GCM.',
    },
    tr: {
      title: 'pqdock Kuantum Sonrası Şartname (PQE1) | ML-KEM-768 + X25519',
      desc: 'Hibrit ML-KEM-768 (FIPS 203), X25519 ve AES-256-GCM kullanan açık PQE1 dosya biçiminin teknik detayları.',
    },
    de: {
      title: 'pqdock Post-Quanten-Spezifikation (PQE1) | ML-KEM-768 + X25519',
      desc: 'Technische Spezifikation des offenen PQE1-Binärformats mit Hybrid ML-KEM-768 (FIPS 203), X25519 und AES-256-GCM.',
    },
    fr: {
      title: 'Spécification Post-Quantique pqdock (PQE1) | ML-KEM-768 + X25519',
      desc: 'Spécification technique du format binaire ouvert PQE1 avec ML-KEM-768 (FIPS 203), X25519 et AES-256-GCM.',
    },
  },
  '/faq': {
    en: {
      title: 'pqdock FAQ | File Limits, Expiry, Privacy & Open Source',
      desc: 'Answers about pqdock 2 GB file limits, 1-hour auto-deletion, offline encryption, and AGPL-3.0 open source.',
    },
    tr: {
      title: 'pqdock SSS | Boyut Limiti, Silinme Süresi, Gizlilik ve Açık Kaynak',
      desc: 'pqdock 2 GB dosya limiti, indirilince anında silinme, çevrimdışı şifreleme ve AGPL-3.0 açık kaynak hakkında yanıtlar.',
    },
    de: {
      title: 'pqdock FAQ | Dateilimit, Löschung, Datenschutz & Open Source',
      desc: 'Antworten zu 2-GB-Dateilimit, automatischer Löschung, Offline-Verschlüsselung und AGPL-3.0 Open Source.',
    },
    fr: {
      title: 'pqdock FAQ | Limite 2 Go, suppression, confidentialité et open source',
      desc: 'Réponses sur la limite de 2 Go, la suppression automatique, le chiffrement hors ligne et la licence AGPL-3.0.',
    },
  },
  '/privacy': {
    en: {
      title: 'pqdock Privacy Policy | Zero-Knowledge File Relay',
      desc: 'pqdock privacy policy covering zero-knowledge encryption, pseudonymous device cookies, AdSense disclosure, and offline encryptor isolation.',
    },
    tr: {
      title: 'pqdock Gizlilik Politikası | Sıfır Bilgi Dosya Aktarımı',
      desc: 'Sıfır bilgi şifreleme, cihaz oturum çerezi, kötüye kullanım koruması ve çevrimdışı şifreleyici yalıtımı hakkında gizlilik politikası.',
    },
    de: {
      title: 'pqdock Datenschutz | Zero-Knowledge-Dateitransfer',
      desc: 'Datenschutzerklärung von pqdock zu Zero-Knowledge-Verschlüsselung, Sitzungs-Cookie und Offline-Isolation.',
    },
    fr: {
      title: 'Politique de confidentialité pqdock | Relais zéro connaissance',
      desc: 'Politique de confidentialité pqdock : chiffrement zéro connaissance, cookie de session et isolement hors ligne.',
    },
  },
};

function escapeHtmlAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function parseLocalizedRoute(pathname: string): { routeLang: SeoLang | null; basePath: string } {
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const match = clean.match(/^\/(tr|de|fr)(\/.*)?$/);
  if (!match) {
    let normalized = clean.endsWith('.html') ? clean.slice(0, -5) || '/' : clean;
    if (normalized.endsWith('/index')) normalized = normalized.slice(0, -6) || '/';
    return { routeLang: null, basePath: normalized };
  }
  const routeLang = match[1] as SeoLang;
  const rest = match[2] || '/';
  let normalized = rest.endsWith('.html') ? rest.slice(0, -5) || '/' : rest;
  if (normalized.endsWith('/index')) normalized = normalized.slice(0, -6) || '/';
  return { routeLang, basePath: normalized };
}

function localizedUrl(basePath: string, lang: SeoLang): string {
  const suffix = basePath === '/' ? '' : basePath;
  if (lang === 'en') return `${ORIGIN}${basePath}`;
  return `${ORIGIN}/${lang}${suffix}`;
}

export function rewriteLocalizedHtml(
  html: string,
  basePath: string,
  routeLang: SeoLang | null,
  geoLang: string,
): string {
  const metaTable = SEO_META[basePath];
  const htmlLang: SeoLang = routeLang || 'en';

  let out = html;

  // Keep lang="en" on default route until client JS translates, avoiding Turkish locale uppercase/hyphenation on English HTML
  const attrs: string[] = [`lang="${htmlLang}"`];
  if (geoLang) attrs.push(`data-geo="${geoLang}"`);
  if (routeLang) attrs.push(`data-route-lang="${routeLang}"`);
  out = out.replace('<html lang="en">', `<html ${attrs.join(' ')}>`);

  if (!metaTable) return out;

  // Inject hreflang alternate links for Google regional indexing
  const hreflangTags = [
    ...SUPPORTED_LANGS.map(
      (l) => `    <link rel="alternate" hreflang="${l}" href="${localizedUrl(basePath, l)}" />`,
    ),
    `    <link rel="alternate" hreflang="x-default" href="${localizedUrl(basePath, 'en')}" />`,
  ].join('\n');

  out = out.replace('</head>', `${hreflangTags}\n  </head>`);

  // For explicit regional routes (/tr, /de, /fr), localize title, description, OG, and canonical
  if (routeLang) {
    const m = metaTable[routeLang];
    const url = localizedUrl(basePath, routeLang);
    const safeTitle = escapeHtmlAttr(m.title);
    const safeDesc = escapeHtmlAttr(m.desc);

    out = out.replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);
    out = out.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`,
    );
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`,
    );
  }

  return out;
}
