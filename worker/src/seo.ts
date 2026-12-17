export type SeoLang = 'en' | 'tr' | 'de' | 'fr';

const ORIGIN = 'https://pqdock.com';
const SUPPORTED_LANGS: ReadonlyArray<SeoLang> = ['en', 'tr', 'de', 'fr'];

const SEO_META: Record<string, Record<SeoLang, { title: string; desc: string }>> = {
  '/': {
    en: {
      title: 'pqdock â€” Fast, No-Account Post-Quantum File Transfer (Up to 2 GB)',
      desc: 'Send files up to 2 GB between devices with a 6-digit code. No account, open-source, post-quantum encrypted, deleted immediately on download.',
    },
    tr: {
      title: 'pqdock â€” HesapsÄ±z, HÄ±zlÄ± ve Kuantum SonrasÄ± Åžifreli Dosya AktarÄ±mÄ± (2 GB)',
      desc: '6 haneli kodla cihazlar arasÄ±nda 2 GBâ€™a kadar dosya gÃ¶nderin. Hesap yok, aÃ§Ä±k kaynak, kuantum sonrasÄ± ÅŸifreli ve indirilince anÄ±nda silinir.',
    },
    de: {
      title: 'pqdock â€” Schneller Post-Quanten-Dateitransfer ohne Konto (bis 2 GB)',
      desc: 'Dateien bis 2 GB per 6-stelligem Code zwischen GerÃ¤ten senden. Ohne Konto, Open Source, Post-Quanten-verschlÃ¼sselt und nach Download sofort gelÃ¶scht.',
    },
    fr: {
      title: 'pqdock â€” Transfert de fichiers post-quantique sans compte (jusquâ€™Ã  2 Go)',
      desc: 'Envoyez jusquâ€™Ã  2 Go entre appareils avec un code Ã  6 chiffres. Sans compte, open source, chiffrÃ© post-quantique et supprimÃ© dÃ¨s le tÃ©lÃ©chargement.',
    },
  },
  '/encrypt': {
    en: {
      title: 'pqdock Encrypt â€” 100% Offline Post-Quantum File Encryption',
      desc: 'Encrypt and decrypt files locally in your browser with zero network access using Hybrid ML-KEM-768 + X25519 or Passphrase AES-256-GCM.',
    },
    tr: {
      title: 'pqdock Åžifrele â€” %100 Ã‡evrimdÄ±ÅŸÄ± Kuantum SonrasÄ± Dosya Åžifreleme',
      desc: 'DosyalarÄ±nÄ±zÄ± internete Ã§Ä±kmadan tarayÄ±cÄ±nÄ±zda ÅŸifreleyin ve Ã§Ã¶zÃ¼n. ML-KEM-768 + X25519 veya parola tabanlÄ± AES-256-GCM.',
    },
    de: {
      title: 'pqdock VerschlÃ¼sseln â€” 100 % Offline Post-Quanten-DateiverschlÃ¼sselung',
      desc: 'Dateien lokal im Browser ohne Netzwerkzugriff mit ML-KEM-768 + X25519 oder Passphrase AES-256-GCM verschlÃ¼sseln und entschlÃ¼sseln.',
    },
    fr: {
      title: 'pqdock Chiffrer â€” Chiffrement de fichiers post-quantique 100 % hors ligne',
      desc: 'Chiffrez et dÃ©chiffrez vos fichiers localement dans votre navigateur sans rÃ©seau grÃ¢ce Ã  ML-KEM-768 + X25519 ou AES-256-GCM.',
    },
  },
  '/solutions': {
    en: {
      title: 'pqdock Solutions â€” Private Deployment & Dedicated Post-Quantum Transfer',
      desc: 'Deploy pqdock on your own infrastructure for confidential documents. Face-to-face setup in Turkey, remote setup worldwide. Request pricing.',
    },
    tr: {
      title: 'pqdock Ã‡Ã¶zÃ¼mler â€” Kurumsal Ã–zel Kurulum ve GÃ¼venli Dosya AktarÄ±mÄ±',
      desc: 'Gizli belgeler iÃ§in pqdockâ€™u kendi sunucunuzda veya Ã¶zel bulutunuzda Ã§alÄ±ÅŸtÄ±rÄ±n. TÃ¼rkiyeâ€™de yÃ¼z yÃ¼ze, dÃ¼nya genelinde Ã§evrimiÃ§i kurulum.',
    },
    de: {
      title: 'pqdock LÃ¶sungen â€” Privates Hosting & dedizierter Dateitransfer',
      desc: 'Betreiben Sie pqdock auf eigener Infrastruktur fÃ¼r vertrauliche Dokumente. PersÃ¶nliche Einrichtung in der TÃ¼rkei, weltweit online.',
    },
    fr: {
      title: 'pqdock Solutions â€” DÃ©ploiement privÃ© & transfert confidentiel',
      desc: 'DÃ©ployez pqdock sur votre propre infrastructure pour vos documents sensibles. Installation sur site en Turquie, Ã  distance dans le monde.',
    },
  },
  '/apps': {
    en: {
      title: 'pqdock Apps â€” Native P2P & Cloud Relay Apps (Coming Soon)',
      desc: 'Upcoming desktop and mobile apps with both zero-server direct P2P mode for classified files and encrypted R2 cloud relay mode.',
    },
    tr: {
      title: 'pqdock Uygulamalar â€” P2P ve Bulut Destekli Uygulamalar (YakÄ±nda)',
      desc: 'YakÄ±nda gelecek masaÃ¼stÃ¼ ve mobil uygulamalar: gizli belgeler iÃ§in sunucusuz doÄŸrudan P2P modu ve ÅŸifreli R2 bulut aktarÄ±m modu.',
    },
    de: {
      title: 'pqdock Apps â€” Native P2P- & Cloud-Relay-Apps (DemnÃ¤chst)',
      desc: 'Kommende Desktop- und Mobile-Apps mit direktem P2P-Modus ohne Server fÃ¼r vertrauliche Daten sowie verschlÃ¼sseltem R2-Relay.',
    },
    fr: {
      title: 'pqdock Applications â€” Modes P2P direct et relais cloud (BientÃ´t)',
      desc: 'Applications bureau et mobile Ã  venir : mode P2P sans serveur pour les documents confidentiels et relais cloud R2 chiffrÃ©.',
    },
  },
  '/feedback': {
    en: {
      title: 'pqdock Feedback & Contact â€” info@pqdock.com',
      desc: 'Send feedback, bug reports, or questions directly to the pqdock team at info@pqdock.com.',
    },
    tr: {
      title: 'pqdock Geri Bildirim ve Ä°letiÅŸim â€” info@pqdock.com',
      desc: 'GÃ¶rÃ¼ÅŸlerinizi, hata bildirimlerinizi veya sorularÄ±nÄ±zÄ± doÄŸrudan info@pqdock.com adresine veya form Ã¼zerinden iletin.',
    },
    de: {
      title: 'pqdock Feedback & Kontakt â€” info@pqdock.com',
      desc: 'Senden Sie Feedback, Fehlerberichte oder Fragen direkt an info@pqdock.com.',
    },
    fr: {
      title: 'pqdock Contact & Avis â€” info@pqdock.com',
      desc: 'Envoyez vos retours, signalements ou questions directement Ã  info@pqdock.com.',
    },
  },
  '/how-it-works': {
    en: {
      title: 'How pqdock Works â€” 6-Digit Code & Post-Quantum Encryption',
      desc: 'Learn how pqdock transfers up to 2 GB with ephemeral ML-KEM-768 keys, OPFS streaming, and instant deletion on download.',
    },
    tr: {
      title: 'pqdock NasÄ±l Ã‡alÄ±ÅŸÄ±r â€” 6 Haneli Kod ve Kuantum SonrasÄ± Åžifreleme',
      desc: 'pqdockâ€™un geÃ§ici ML-KEM-768 anahtarlarÄ±, OPFS akÄ±ÅŸÄ± ve indirme sonrasÄ± anÄ±nda silme ile nasÄ±l Ã§alÄ±ÅŸtÄ±ÄŸÄ±nÄ± Ã¶ÄŸrenin.',
    },
    de: {
      title: 'So funktioniert pqdock â€” 6-stelliger Code & Post-Quanten-Schutz',
      desc: 'Erfahren Sie, wie pqdock bis zu 2 GB mit flÃ¼chtigen ML-KEM-768-SchlÃ¼sseln, OPFS-Streaming und sofortiger LÃ¶schung Ã¼bertrÃ¤gt.',
    },
    fr: {
      title: 'Comment fonctionne pqdock â€” Code Ã  6 chiffres et chiffrement post-quantique',
      desc: 'DÃ©couvrez comment pqdock transfÃ¨re jusquâ€™Ã  2 Go avec clÃ©s ML-KEM-768 Ã©phÃ©mÃ¨res, flux OPFS et suppression immÃ©diate.',
    },
  },
  '/post-quantum': {
    en: {
      title: 'pqdock Post-Quantum Specification (PQE1) â€” ML-KEM-768 + X25519',
      desc: 'Technical specification of pqdockâ€™s open PQE1 binary format using Hybrid ML-KEM-768 (FIPS 203), X25519, and AES-256-GCM.',
    },
    tr: {
      title: 'pqdock Kuantum SonrasÄ± Åžartname (PQE1) â€” ML-KEM-768 + X25519',
      desc: 'Hibrit ML-KEM-768 (FIPS 203), X25519 ve AES-256-GCM kullanan aÃ§Ä±k PQE1 dosya biÃ§iminin teknik detaylarÄ±.',
    },
    de: {
      title: 'pqdock Post-Quanten-Spezifikation (PQE1) â€” ML-KEM-768 + X25519',
      desc: 'Technische Spezifikation des offenen PQE1-BinÃ¤rformats mit Hybrid ML-KEM-768 (FIPS 203), X25519 und AES-256-GCM.',
    },
    fr: {
      title: 'SpÃ©cification Post-Quantique pqdock (PQE1) â€” ML-KEM-768 + X25519',
      desc: 'SpÃ©cification technique du format binaire ouvert PQE1 avec ML-KEM-768 (FIPS 203), X25519 et AES-256-GCM.',
    },
  },
  '/faq': {
    en: {
      title: 'pqdock FAQ â€” File Limits, Expiry, Privacy & Open Source',
      desc: 'Answers about pqdock 2 GB file limits, 1-hour auto-deletion, offline encryption, and AGPL-3.0 open source.',
    },
    tr: {
      title: 'pqdock SSS â€” Boyut Limiti, Silinme SÃ¼resi, Gizlilik ve AÃ§Ä±k Kaynak',
      desc: 'pqdock 2 GB dosya limiti, indirilince anÄ±nda silinme, Ã§evrimdÄ±ÅŸÄ± ÅŸifreleme ve AGPL-3.0 aÃ§Ä±k kaynak hakkÄ±nda yanÄ±tlar.',
    },
    de: {
      title: 'pqdock FAQ â€” Dateilimit, LÃ¶schung, Datenschutz & Open Source',
      desc: 'Antworten zu 2-GB-Dateilimit, automatischer LÃ¶schung, Offline-VerschlÃ¼sselung und AGPL-3.0 Open Source.',
    },
    fr: {
      title: 'pqdock FAQ â€” Limite 2 Go, suppression, confidentialitÃ© et open source',
      desc: 'RÃ©ponses sur la limite de 2 Go, la suppression automatique, le chiffrement hors ligne et la licence AGPL-3.0.',
    },
  },
  '/privacy': {
    en: {
      title: 'pqdock Privacy Policy â€” Zero-Knowledge File Relay',
      desc: 'pqdock privacy policy covering zero-knowledge encryption, pseudonymous device cookies, and offline encryptor isolation.',
    },
    tr: {
      title: 'pqdock Gizlilik PolitikasÄ± â€” SÄ±fÄ±r Bilgi Dosya AktarÄ±mÄ±',
      desc: 'SÄ±fÄ±r bilgi ÅŸifreleme, cihaz oturum Ã§erezi, kÃ¶tÃ¼ye kullanÄ±m korumasÄ± ve Ã§evrimdÄ±ÅŸÄ± ÅŸifreleyici yalÄ±tÄ±mÄ± hakkÄ±nda gizlilik politikasÄ±.',
    },
    de: {
      title: 'pqdock Datenschutz â€” Zero-Knowledge-Dateitransfer',
      desc: 'DatenschutzerklÃ¤rung von pqdock zu Zero-Knowledge-VerschlÃ¼sselung, Sitzungs-Cookie und Offline-Isolation.',
    },
    fr: {
      title: 'Politique de confidentialitÃ© pqdock â€” Relais zÃ©ro connaissance',
      desc: 'Politique de confidentialitÃ© pqdock : chiffrement zÃ©ro connaissance, cookie de session et isolement hors ligne.',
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
    const normalized = clean.endsWith('.html') ? clean.slice(0, -5) || '/' : clean;
    return { routeLang: null, basePath: normalized === '/index' ? '/' : normalized };
  }
  const routeLang = match[1] as SeoLang;
  const rest = match[2] || '/';
  const normalized = rest.endsWith('.html') ? rest.slice(0, -5) || '/' : rest;
  return { routeLang, basePath: normalized === '/index' ? '/' : normalized };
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
