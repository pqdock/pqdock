export type Lang = 'en' | 'tr' | 'de' | 'fr';

export const LANGS: ReadonlyArray<{ code: Lang; flag: string; label: string }> = [
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'tr', flag: '🇹🇷', label: 'Türkçe' },
  { code: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
];

const STORAGE_KEY = 'pqdock_lang';

const DICT: Record<Lang, Record<string, string>> = {
  en: {
    'nav.transfer': 'Transfer',
    'nav.encrypt': 'Encrypt',
    'os.badge': 'Open Source · Post-Quantum E2EE ↗',
    'hero.transfer': 'No account, fast file transfer',
    'hero.transferSub': 'Open-source & post-quantum encrypted',
    'hero.encrypt.l1': 'Encrypt',
    'hero.encrypt.l2': 'off the wire',
    'flow.drop': 'Upload',
    'flow.code': 'Scan QR or enter code',
    'flow.done': 'Access anywhere',
    'flow.lock': 'Lock locally',
    'flow.save': 'Save .pqe',
    'flow.zero': '0 KB uploaded',
    'spec.encryption': 'Encryption',
    'spec.storage': 'Storage',
    'spec.burned': 'Deleted on download · 1h max',
    'spec.device': 'This device',
    'spec.connecting': 'connecting…',
    'spec.source': 'Source',
    'spec.openSource': 'Open source · Audit on GitHub ↗',
    'spec.cipher': 'Cipher',
    'spec.keypair': 'Keypair',
    'spec.network': 'Network',
    'spec.blocked': "Blocked (CSP connect-src 'none')",
    'bezel.e2e': 'E2E ENCRYPTED',
    'bezel.meta': 'OPEN SOURCE · ZERO-KNOWLEDGE',
    'bezel.local': 'LOCAL VAULT',
    'bezel.offline': 'OPEN SOURCE · OFFLINE',
    'drop.title': 'Drop files to send',
    'drop.sub': 'or click to browse · up to {max}',
    'otp.prompt': "Receiver's 6-digit code",
    'send.btn': 'Send',
    'send.to': 'Send to {name}',
    'send.filesCount': '{count} files',
    'send.addMore': '+ Add',
    'send.maxCountErr': 'Up to {max} files per transfer.',
    'send.checking': 'Checking…',
    'send.connecting': 'Connecting…',
    'send.encrypting': 'Encrypting locally…',
    'send.uploading': 'Sending to {name}…',
    'send.done': 'Sent to {name}. Deleted on download or after 1 hour.',
    'send.expiry': 'Deleted immediately on download · auto-expires in 1 hour',
    'send.qrBanner': '● Sending to {name} ({code})',
    'send.lastSent': 'Last sent to {name} ({code})',
    'send.maxErr': 'Max total size is {max}.',
    'send.limitErr': 'Encrypted payload exceeds limit.',
    'large.notice':
      'Large file: keep this tab open on a stable connection (interrupted transfers must restart). Requires ~2× file size free space in normal browsing mode.',
    'pane.send': 'Send',
    'pane.receive': 'Receive',
    'recv.kicker': 'Code to receive files',
    'recv.generating': 'Generating code…',
    'recv.hint': 'Enter this code or scan QR on your other device.',
    'recv.copy': 'Copy',
    'recv.copied': 'Copied',
    'recv.qr': 'QR',
    'recv.hideQr': 'Hide QR',
    'recv.expired': 'expired',
    'recv.expiredMsg': 'Code expired. Click ↻ for a new one.',
    'recv.incomingFrom': 'Incoming from {name}',
    'recv.uploadingFrom': '{name} is encrypting & uploading ({size})…',
    'recv.accept': 'Accept & download',
    'recv.decline': 'Decline',
    'recv.expiry': 'Deleted on download or decline · auto-expires in 1 hour',
    'recv.declined': 'Declined transfer from {name}. Deleted from relay.',
    'recv.downloading': 'Downloading from {name}…',
    'recv.decrypting': 'Decrypting…',
    'recv.saved': 'Saved {file} ({size}) from {name}.',
    'recv.readyFiles': 'Decrypted {count} files ({size}) from {name}.',
    'recv.mismatch': 'Decrypted {file}, but fingerprint mismatched.',
    'recv.save': 'Save',
    'recv.saveAll': 'Save all ({count})',
    'recv.saveAgain': 'Save again',
    'verify': 'Verify',
    'enc.offline': 'Offline',
    'enc.actEncrypt': 'Encrypt',
    'enc.actDecrypt': 'Decrypt',
    'enc.passphrase': 'Passphrase',
    'enc.keypair': 'Keypair',
    'enc.dropEncrypt': 'Drop a file to encrypt',
    'enc.dropDecrypt': 'Drop a .pqe file to decrypt',
    'enc.dropSub': 'or click to browse · stays offline',
    'enc.passLabel': 'Passphrase',
    'enc.passPlaceholder': 'At least 8 characters',
    'enc.pubLabel': 'Recipient public key (.pqpub)',
    'enc.pubPlaceholder': 'Paste public key',
    'enc.loadPub': 'Load .pqpub',
    'enc.secLabel': 'Your private key (.pqkey)',
    'enc.secPlaceholder': 'Paste private key',
    'enc.loadSec': 'Load .pqkey',
    'enc.keypairTitle': 'ML-KEM-768 + X25519 keypair',
    'enc.generate': 'Generate',
    'enc.pubOut': 'Public (.pqpub)',
    'enc.secOut': 'Private (.pqkey)',
    'enc.download': 'Download',
    'enc.invalidPqe': 'Not a valid PQE1 encrypted file.',
    'enc.minPass': 'Use at least 8 characters.',
    'enc.needPub': 'Paste or load a recipient public key.',
    'enc.workingEnc': 'Encrypting locally…',
    'enc.workingEncPq': 'Encrypting with ML-KEM-768 + X25519…',
    'enc.workingDec': 'Decrypting locally…',
    'enc.saved': 'Saved {file} ({size}).',
    'enc.restored': 'Restored {file} ({size}).',
    'ad.label': 'Advertisement',
    'footer.transfer': 'pqdock · Open-source post-quantum transfer',
    'footer.encrypt': 'pqdock · Open-source 100% offline encryptor',
    'footer.how': 'How it works',
    'footer.pq': 'Post-Quantum',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Privacy',
  },
  tr: {
    'nav.transfer': 'Aktar',
    'nav.encrypt': 'Şifrele',
    'os.badge': 'Açık Kaynak · Kuantum Sonrası E2EE ↗',
    'hero.transfer': 'Hesapsız, hızlı dosya aktarımı',
    'hero.transferSub': 'Açık kaynak ve kuantum sonrası şifreli',
    'hero.encrypt.l1': 'Cihazında',
    'hero.encrypt.l2': 'çevrimdışı şifrele',
    'flow.drop': 'Yükle',
    'flow.code': 'QR okut veya kod gir',
    'flow.done': 'Her yerden eriş',
    'flow.lock': 'Yerelde kilitle',
    'flow.save': '.pqe kaydet',
    'flow.zero': '0 KB yüklendi',
    'spec.encryption': 'Şifreleme',
    'spec.storage': 'Depolama',
    'spec.burned': 'İndirilince silinir · maks. 1 saat',
    'spec.device': 'Bu cihaz',
    'spec.connecting': 'bağlanıyor…',
    'spec.source': 'Kaynak kod',
    'spec.openSource': 'Açık kaynak · GitHub’da incele ↗',
    'spec.cipher': 'Algoritma',
    'spec.keypair': 'Anahtar çifti',
    'spec.network': 'Ağ erişimi',
    'spec.blocked': "Engelli (CSP connect-src 'none')",
    'bezel.e2e': 'UÇTAN UCA ŞİFRELİ',
    'bezel.meta': 'AÇIK KAYNAK · SIFIR BİLGİ',
    'bezel.local': 'YEREL KASA',
    'bezel.offline': 'AÇIK KAYNAK · ÇEVRİMDIŞI',
    'drop.title': 'Göndermek için dosya bırak',
    'drop.sub': 'veya göz at · maks. {max}',
    'otp.prompt': 'Alıcının 6 haneli kodu',
    'send.btn': 'Gönder',
    'send.to': '{name} cihazına gönder',
    'send.filesCount': '{count} dosya',
    'send.addMore': '+ Ekle',
    'send.maxCountErr': 'Aktarım başına en fazla {max} dosya.',
    'send.checking': 'Kontrol ediliyor…',
    'send.connecting': 'Bağlanıyor…',
    'send.encrypting': 'Yerelde şifreleniyor…',
    'send.uploading': '{name} cihazına gönderiliyor…',
    'send.done': '{name} cihazına gönderildi. İndirilince veya 1 saat sonra otomatik silinir.',
    'send.expiry': 'İndirilince hemen silinir · 1 saat içinde otomatik kalkar',
    'send.qrBanner': '● Hedef: {name} ({code})',
    'send.lastSent': 'Son gönderilen: {name} ({code})',
    'send.maxErr': 'Maksimum toplam boyut {max}.',
    'send.limitErr': 'Şifrelenmiş paket limiti aşıyor.',
    'large.notice':
      'Büyük dosya: kararlı bir bağlantıda bu sekmeyi açık tutun (bağlantı kesilirse yeniden başlar). Normal modda dosya boyutunun ~2 katı boş alan gerekir.',
    'pane.send': 'Gönder',
    'pane.receive': 'Al',
    'recv.kicker': 'Dosya almak için kod',
    'recv.generating': 'Kod oluşturuluyor…',
    'recv.hint': 'Diğer cihazda bu kodu girin veya QR okutun.',
    'recv.copy': 'Kopyala',
    'recv.copied': 'Kopyalandı',
    'recv.qr': 'QR',
    'recv.hideQr': 'QR gizle',
    'recv.expired': 'süresi doldu',
    'recv.expiredMsg': 'Kodun süresi doldu. Yenisi için ↻ tıkla.',
    'recv.incomingFrom': '{name} dosya gönderiyor',
    'recv.uploadingFrom': '{name} şifreleyip yüklüyor ({size})…',
    'recv.accept': 'Kabul et ve indir',
    'recv.decline': 'Reddet',
    'recv.expiry': 'İndirilince veya reddedilince silinir · 1 saat içinde otomatik kalkar',
    'recv.declined': '{name} aktarımı reddedildi. Sunucudan silindi.',
    'recv.downloading': '{name} cihazından indiriliyor…',
    'recv.decrypting': 'Şifre çözülüyor…',
    'recv.saved': '{name} cihazından {file} ({size}) kaydedildi.',
    'recv.readyFiles': '{name} cihazından {count} dosya ({size}) çözüldü.',
    'recv.mismatch': '{file} çözüldü ancak doğrulama kodu uyuşmadı.',
    'recv.save': 'Kaydet',
    'recv.saveAll': 'Tümünü kaydet ({count})',
    'recv.saveAgain': 'Tekrar kaydet',
    'verify': 'Doğrula',
    'enc.offline': 'Çevrimdışı',
    'enc.actEncrypt': 'Şifrele',
    'enc.actDecrypt': 'Çöz',
    'enc.passphrase': 'Parola',
    'enc.keypair': 'Anahtar çifti',
    'enc.dropEncrypt': 'Şifrelemek için dosya bırak',
    'enc.dropDecrypt': 'Çözmek için .pqe dosyası bırak',
    'enc.dropSub': 'veya göz at · çevrimdışı çalışır',
    'enc.passLabel': 'Parola',
    'enc.passPlaceholder': 'En az 8 karakter',
    'enc.pubLabel': 'Alıcının açık anahtarı (.pqpub)',
    'enc.pubPlaceholder': 'Açık anahtarı yapıştır',
    'enc.loadPub': '.pqpub yükle',
    'enc.secLabel': 'Özel anahtarın (.pqkey)',
    'enc.secPlaceholder': 'Özel anahtarı yapıştır',
    'enc.loadSec': '.pqkey yükle',
    'enc.keypairTitle': 'ML-KEM-768 + X25519 anahtar çifti',
    'enc.generate': 'Oluştur',
    'enc.pubOut': 'Açık (.pqpub)',
    'enc.secOut': 'Özel (.pqkey)',
    'enc.download': 'İndir',
    'enc.invalidPqe': 'Geçerli bir PQE1 şifreli dosyası değil.',
    'enc.minPass': 'En az 8 karakter girin.',
    'enc.needPub': 'Bir alıcı açık anahtarı yapıştırın veya yükleyin.',
    'enc.workingEnc': 'Yerelde şifreleniyor…',
    'enc.workingEncPq': 'ML-KEM-768 + X25519 ile şifreleniyor…',
    'enc.workingDec': 'Yerelde çözülüyor…',
    'enc.saved': '{file} ({size}) kaydedildi.',
    'enc.restored': '{file} ({size}) geri yüklendi.',
    'ad.label': 'Reklam',
    'footer.transfer': 'pqdock · Açık kaynak kuantum sonrası aktarım',
    'footer.encrypt': 'pqdock · Açık kaynak %100 çevrimdışı şifreleyici',
    'footer.how': 'Nasıl çalışır',
    'footer.pq': 'Kuantum Sonrası',
    'footer.faq': 'SSS',
    'footer.privacy': 'Gizlilik',
  },
  de: {
    'nav.transfer': 'Senden',
    'nav.encrypt': 'Verschlüsseln',
    'os.badge': 'Open Source · Post-Quanten E2EE ↗',
    'hero.transfer': 'Kein Konto, schneller Dateitransfer',
    'hero.transferSub': 'Open Source & Post-Quanten-verschlüsselt',
    'hero.encrypt.l1': 'Offline',
    'hero.encrypt.l2': 'verschlüsseln',
    'flow.drop': 'Hochladen',
    'flow.code': 'QR scannen oder Code eingeben',
    'flow.done': 'Überall abrufen',
    'flow.lock': 'Lokal sperren',
    'flow.save': '.pqe speichern',
    'flow.zero': '0 KB hochgeladen',
    'spec.encryption': 'Verschlüsselung',
    'spec.storage': 'Speicher',
    'spec.burned': 'Nach Download gelöscht · max. 1 Std.',
    'spec.device': 'Dieses Gerät',
    'spec.connecting': 'verbinde…',
    'spec.source': 'Quellcode',
    'spec.openSource': 'Open Source · Auf GitHub prüfen ↗',
    'spec.cipher': 'Verfahren',
    'spec.keypair': 'Schlüsselpaar',
    'spec.network': 'Netzwerk',
    'spec.blocked': "Blockiert (CSP connect-src 'none')",
    'bezel.e2e': 'ENDE-ZU-ENDE',
    'bezel.meta': 'OPEN SOURCE · ZERO-KNOWLEDGE',
    'bezel.local': 'LOKALER TRESOR',
    'bezel.offline': 'OPEN SOURCE · OFFLINE',
    'drop.title': 'Dateien zum Senden ablegen',
    'drop.sub': 'oder auswählen · bis {max}',
    'otp.prompt': '6-stelliger Empfängercode',
    'send.btn': 'Senden',
    'send.to': 'An {name} senden',
    'send.filesCount': '{count} Dateien',
    'send.addMore': '+ Hinzufügen',
    'send.maxCountErr': 'Maximal {max} Dateien pro Übertragung.',
    'send.checking': 'Prüfe…',
    'send.connecting': 'Verbinde…',
    'send.encrypting': 'Lokal verschlüsseln…',
    'send.uploading': 'Sende an {name}…',
    'send.done': 'An {name} gesendet. Wird nach Download oder nach 1 Stunde gelöscht.',
    'send.expiry': 'Nach Download sofort gelöscht · läuft nach 1 Stunde ab',
    'send.qrBanner': '● Ziel: {name} ({code})',
    'send.lastSent': 'Zuletzt gesendet an {name} ({code})',
    'send.maxErr': 'Maximale Gesamtgröße ist {max}.',
    'send.limitErr': 'Verschlüsseltes Paket überschreitet das Limit.',
    'large.notice':
      'Große Datei: Tab bei stabiler Verbindung geöffnet lassen (bei Abbruch Neustart nötig). Benötigt ~2× Dateigröße freien Speicher im normalen Browsermodus.',
    'pane.send': 'Senden',
    'pane.receive': 'Empfangen',
    'recv.kicker': 'Code zum Empfangen',
    'recv.generating': 'Code wird erstellt…',
    'recv.hint': 'Code auf dem anderen Gerät eingeben oder QR scannen.',
    'recv.copy': 'Kopieren',
    'recv.copied': 'Kopiert',
    'recv.qr': 'QR',
    'recv.hideQr': 'QR ausblenden',
    'recv.expired': 'abgelaufen',
    'recv.expiredMsg': 'Code abgelaufen. Klicke ↻ für einen neuen.',
    'recv.incomingFrom': 'Eingehend von {name}',
    'recv.uploadingFrom': '{name} verschlüsselt & lädt hoch ({size})…',
    'recv.accept': 'Annehmen & laden',
    'recv.decline': 'Ablehnen',
    'recv.expiry': 'Bei Download oder Ablehnung gelöscht · läuft nach 1 Stunde ab',
    'recv.declined': 'Übertragung von {name} abgelehnt. Vom Relay gelöscht.',
    'recv.downloading': 'Lade von {name}…',
    'recv.decrypting': 'Entschlüsseln…',
    'recv.saved': '{file} ({size}) von {name} gespeichert.',
    'recv.readyFiles': '{count} Dateien ({size}) von {name} entschlüsselt.',
    'recv.mismatch': '{file} entschlüsselt, aber Prüfcode stimmt nicht überein.',
    'recv.save': 'Speichern',
    'recv.saveAll': 'Alle speichern ({count})',
    'recv.saveAgain': 'Erneut speichern',
    'verify': 'Prüfcode',
    'enc.offline': 'Offline',
    'enc.actEncrypt': 'Verschlüsseln',
    'enc.actDecrypt': 'Entschlüsseln',
    'enc.passphrase': 'Passphrase',
    'enc.keypair': 'Schlüsselpaar',
    'enc.dropEncrypt': 'Datei zum Verschlüsseln ablegen',
    'enc.dropDecrypt': '.pqe-Datei zum Entschlüsseln ablegen',
    'enc.dropSub': 'oder auswählen · bleibt offline',
    'enc.passLabel': 'Passphrase',
    'enc.passPlaceholder': 'Mindestens 8 Zeichen',
    'enc.pubLabel': 'Öffentlicher Schlüssel (.pqpub)',
    'enc.pubPlaceholder': 'Öffentlichen Schlüssel einfügen',
    'enc.loadPub': '.pqpub laden',
    'enc.secLabel': 'Privater Schlüssel (.pqkey)',
    'enc.secPlaceholder': 'Privaten Schlüssel einfügen',
    'enc.loadSec': '.pqkey laden',
    'enc.keypairTitle': 'ML-KEM-768 + X25519 Schlüsselpaar',
    'enc.generate': 'Erzeugen',
    'enc.pubOut': 'Öffentlich (.pqpub)',
    'enc.secOut': 'Privat (.pqkey)',
    'enc.download': 'Herunterladen',
    'enc.invalidPqe': 'Keine gültige PQE1-Datei.',
    'enc.minPass': 'Mindestens 8 Zeichen verwenden.',
    'enc.needPub': 'Öffentlichen Schlüssel einfügen oder laden.',
    'enc.workingEnc': 'Lokal verschlüsseln…',
    'enc.workingEncPq': 'Verschlüsseln mit ML-KEM-768 + X25519…',
    'enc.workingDec': 'Lokal entschlüsseln…',
    'enc.saved': '{file} ({size}) gespeichert.',
    'enc.restored': '{file} ({size}) wiederhergestellt.',
    'ad.label': 'Anzeige',
    'footer.transfer': 'pqdock · Open-Source Post-Quanten-Dateitransfer',
    'footer.encrypt': 'pqdock · Open-Source Offline-Tresor',
    'footer.how': "So funktioniert's",
    'footer.pq': 'Post-Quanten',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Datenschutz',
  },
  fr: {
    'nav.transfer': 'Transférer',
    'nav.encrypt': 'Chiffrer',
    'os.badge': 'Open Source · Post-Quantique E2EE ↗',
    'hero.transfer': 'Sans compte, transfert rapide de fichiers',
    'hero.transferSub': 'Open source et chiffré post-quantique',
    'hero.encrypt.l1': 'Chiffrez',
    'hero.encrypt.l2': 'hors ligne',
    'flow.drop': 'Importer',
    'flow.code': 'Scanner QR ou saisir le code',
    'flow.done': 'Accéder partout',
    'flow.lock': 'Verrouiller localement',
    'flow.save': 'Enregistrer .pqe',
    'flow.zero': '0 Ko envoyé',
    'spec.encryption': 'Chiffrement',
    'spec.storage': 'Stockage',
    'spec.burned': 'Supprimé au téléchargement · 1 h max',
    'spec.device': 'Cet appareil',
    'spec.connecting': 'connexion…',
    'spec.source': 'Code source',
    'spec.openSource': 'Open source · Auditer sur GitHub ↗',
    'spec.cipher': 'Chiffrement',
    'spec.keypair': 'Paire de clés',
    'spec.network': 'Réseau',
    'spec.blocked': "Bloqué (CSP connect-src 'none')",
    'bezel.e2e': 'CHIFFRÉ DE BOUT EN BOUT',
    'bezel.meta': 'OPEN SOURCE · ZÉRO CONNAISSANCE',
    'bezel.local': 'COFFRE LOCAL',
    'bezel.offline': 'OPEN SOURCE · HORS LIGNE',
    'drop.title': 'Déposez des fichiers à envoyer',
    'drop.sub': 'ou cliquez pour parcourir · max {max}',
    'otp.prompt': 'Code à 6 chiffres du destinataire',
    'send.btn': 'Envoyer',
    'send.to': 'Envoyer à {name}',
    'send.filesCount': '{count} fichiers',
    'send.addMore': '+ Ajouter',
    'send.maxCountErr': "Jusqu'à {max} fichiers par transfert.",
    'send.checking': 'Vérification…',
    'send.connecting': 'Connexion…',
    'send.encrypting': 'Chiffrement local…',
    'send.uploading': 'Envoi vers {name}…',
    'send.done': 'Envoyé à {name}. Supprimé dès le téléchargement ou après 1 heure.',
    'send.expiry': 'Supprimé dès le téléchargement · expire automatiquement après 1 heure',
    'send.qrBanner': '● Destinataire : {name} ({code})',
    'send.lastSent': 'Dernier envoi à {name} ({code})',
    'send.maxErr': 'Taille totale max : {max}.',
    'send.limitErr': 'Le paquet chiffré dépasse la limite.',
    'large.notice':
      'Fichier volumineux : gardez cet onglet ouvert sur une connexion stable (une coupure oblige à recommencer). Nécessite ~2× la taille en espace libre (mode normal).',
    'pane.send': 'Envoyer',
    'pane.receive': 'Recevoir',
    'recv.kicker': 'Code pour recevoir des fichiers',
    'recv.generating': 'Génération du code…',
    'recv.hint': 'Saisissez ce code ou scannez le QR sur l’autre appareil.',
    'recv.copy': 'Copier',
    'recv.copied': 'Copié',
    'recv.qr': 'QR',
    'recv.hideQr': 'Masquer QR',
    'recv.expired': 'expiré',
    'recv.expiredMsg': 'Code expiré. Cliquez sur ↻ pour renouveler.',
    'recv.incomingFrom': 'Reçu de {name}',
    'recv.uploadingFrom': '{name} chiffre et envoie ({size})…',
    'recv.accept': 'Accepter et télécharger',
    'recv.decline': 'Refuser',
    'recv.expiry': 'Supprimé dès le téléchargement ou refus · expire après 1 heure',
    'recv.declined': 'Transfert de {name} refusé. Supprimé du relais.',
    'recv.downloading': 'Téléchargement depuis {name}…',
    'recv.decrypting': 'Déchiffrement…',
    'recv.saved': '{file} ({size}) reçu de {name}.',
    'recv.readyFiles': '{count} fichiers ({size}) déchiffrés de {name}.',
    'recv.mismatch': '{file} déchiffré, mais empreinte non concordante.',
    'recv.save': 'Enregistrer',
    'recv.saveAll': 'Tout enregistrer ({count})',
    'recv.saveAgain': 'Enregistrer encore',
    'verify': 'Vérifier',
    'enc.offline': 'Hors ligne',
    'enc.actEncrypt': 'Chiffrer',
    'enc.actDecrypt': 'Déchiffrer',
    'enc.passphrase': 'Phrase secrète',
    'enc.keypair': 'Paire de clés',
    'enc.dropEncrypt': 'Déposez un fichier à chiffrer',
    'enc.dropDecrypt': 'Déposez un fichier .pqe à déchiffrer',
    'enc.dropSub': 'ou cliquez pour parcourir · reste hors ligne',
    'enc.passLabel': 'Phrase secrète',
    'enc.passPlaceholder': 'Au moins 8 caractères',
    'enc.pubLabel': 'Clé publique du destinataire (.pqpub)',
    'enc.pubPlaceholder': 'Coller la clé publique',
    'enc.loadPub': 'Charger .pqpub',
    'enc.secLabel': 'Votre clé privée (.pqkey)',
    'enc.secPlaceholder': 'Coller la clé privée',
    'enc.loadSec': 'Charger .pqkey',
    'enc.keypairTitle': 'Paire de clés ML-KEM-768 + X25519',
    'enc.generate': 'Générer',
    'enc.pubOut': 'Publique (.pqpub)',
    'enc.secOut': 'Privée (.pqkey)',
    'enc.download': 'Télécharger',
    'enc.invalidPqe': 'Fichier PQE1 chiffré invalide.',
    'enc.minPass': 'Utilisez au moins 8 caractères.',
    'enc.needPub': 'Collez ou chargez une clé publique.',
    'enc.workingEnc': 'Chiffrement local…',
    'enc.workingEncPq': 'Chiffrement ML-KEM-768 + X25519…',
    'enc.workingDec': 'Déchiffrement local…',
    'enc.saved': '{file} ({size}) enregistré.',
    'enc.restored': '{file} ({size}) restauré.',
    'ad.label': 'Publicité',
    'footer.transfer': 'pqdock · Transfert post-quantique open source',
    'footer.encrypt': 'pqdock · Chiffrement local open source hors ligne',
    'footer.how': 'Fonctionnement',
    'footer.pq': 'Post-Quantique',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Confidentialité',
  },
};

function detectInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved && saved in DICT) return saved;
  } catch {
    // ignore storage errors
  }
  const geo = (document.documentElement.dataset.geo || '').toLowerCase() as Lang;
  if (geo && geo in DICT) return geo;

  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase() as Lang;
  return nav in DICT ? nav : 'en';
}

let currentLang: Lang = detectInitialLang();
const listeners = new Set<() => void>();

export function getLang(): Lang {
  return currentLang;
}

export function t(key: string, vars?: Record<string, string>): string {
  let str = DICT[currentLang][key] ?? DICT.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, v);
    }
  }
  return str;
}

export function applyTranslations(): void {
  document.documentElement.lang = currentLang;
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.placeholder = t(key);
  });
}

export function setLang(lang: Lang): void {
  if (!(lang in DICT)) return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore
  }
  applyTranslations();
  for (const fn of listeners) fn();
}

export function onLangChange(fn: () => void): void {
  listeners.add(fn);
}

export function mountLangSwitcher(mountId = 'lang-switcher'): void {
  const host = document.getElementById(mountId);
  if (!host) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-btn';
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', 'Language');

  const menu = document.createElement('div');
  menu.className = 'lang-menu hidden';
  menu.setAttribute('role', 'listbox');

  const renderState = () => {
    const active = LANGS.find((l) => l.code === currentLang) || LANGS[0];
    btn.innerHTML =
      `<span>${active.flag} ${active.code.toUpperCase()}</span>` +
      `<svg class="lang-chevron" width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">` +
      `<path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    menu.innerHTML = '';
    for (const item of LANGS) {
      const isCurrent = item.code === currentLang;
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = `lang-option${isCurrent ? ' active' : ''}`;
      opt.setAttribute('role', 'option');
      opt.setAttribute('aria-selected', String(isCurrent));
      const label = document.createElement('span');
      label.textContent = `${item.flag} ${item.label}`;
      opt.appendChild(label);
      if (isCurrent) {
        const dot = document.createElement('span');
        dot.className = 'lang-option-dot';
        opt.appendChild(dot);
      }
      opt.addEventListener('click', () => {
        setLang(item.code);
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      });
      menu.appendChild(opt);
    }
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (e) => {
    if (!host.contains(e.target as Node)) {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  host.appendChild(btn);
  host.appendChild(menu);
  onLangChange(renderState);
  renderState();
  applyTranslations();
}
