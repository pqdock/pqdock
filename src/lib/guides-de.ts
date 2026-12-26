import type { GuideTranslation } from '../guides';

export const GUIDES: Record<string, GuideTranslation> = {
  index: {
    title: 'pqdock Ratgeber | Praktische Anleitungen für Dateitransfer & Verschlüsselung',
    html: `
        <h1>Ratgeber zu Dateitransfer &amp; Sicherheit</h1>
        <p>
          Praktische, verständliche Anleitungen für den sicheren Dateiaustausch zwischen Smartphones, Laptops und gemeinsam genutzten Computern, ohne Konten preiszugeben oder Dateiqualität zu verlieren.
        </p>

        <div class="guides-list">
          <a class="guide-card" href="/guides/safe-file-transfer-public-computers">
            <h2>Sicherer Dateitransfer auf öffentlichen &amp; Copyshop-Computern (ohne Anmeldung)</h2>
            <p>So drucken Sie eine Bordkarte, einen Lebenslauf oder einen unterschriebenen Vertrag im Copyshop oder Hotel-PC aus, ohne Ihr Gmail- oder WhatsApp-Passwort auf einem fremden Gerät einzugeben.</p>
          </a>

          <a class="guide-card" href="/guides/whatsapp-web-risks-shared-computers">
            <h2>Risiken von WhatsApp Web auf gemeinsam genutzten Computern &amp; sichere Alternativen</h2>
            <p>Warum das Scannen eines WhatsApp-Web-QR-Codes für eine einzige PDF-Datei jahrelange private Chats, Sitzungstoken und zwischengespeicherte Downloads gefährdet und welche Alternativen sicherer sind.</p>
          </a>

          <a class="guide-card" href="/guides/what-is-zero-knowledge-encryption">
            <h2>Was ist Zero-Knowledge-Verschlüsselung und warum ist sie wichtig?</h2>
            <p>Eine verständliche Erklärung der Zero-Knowledge-Architektur, warum serverseitige Verschlüsselung nicht ausreicht und wie Sie selbst prüfen können, ob ein Dienst Ihre Dateien wirklich nicht lesen kann.</p>
          </a>

          <a class="guide-card" href="/guides/post-quantum-cryptography-harvest-now-decrypt-later">
            <h2>Post-Quanten-Kryptografie (PQC): Schutz vor „Harvest Now, Decrypt Later“</h2>
            <p>Warum langlebige sensible Dokumente schon heute quantensichere Verschlüsselung benötigen und wie hybrides ML-KEM-768 + X25519 Übertragungen gegen aktuelle und künftige Bedrohungen schützt.</p>
          </a>

          <a class="guide-card" href="/guides/send-uncompressed-photos-design-files">
            <h2>Unkomprimierte Fotos &amp; Designdateien schnell und sicher senden</h2>
            <p>Wie Messenger-Apps unbemerkt die Auflösung verringern, EXIF-Daten entfernen und Bilder neu kodieren, und wie Sie RAW-, PSD-, Figma- und Videodateien bis 2 GB in voller Originalqualität übertragen.</p>
          </a>

          <a class="guide-card" href="/guides/temporary-file-sharing-without-account">
            <h2>Temporäres Dateiteilen ohne Konto: Die besten Anwendungsfälle</h2>
            <p>Wann dauerhafte Cloud-Ordner unnötiges Datenchaos und Datenschutzrisiken schaffen und wo kurzlebige, sich selbst löschende Dateitransfers im Alltag am sinnvollsten sind.</p>
          </a>

          <a class="guide-card" href="/guides/client-side-vs-server-side-encryption">
            <h2>Clientseitige (Browser-) vs. serverseitige Verschlüsselung: Die wichtigsten Unterschiede</h2>
            <p>Was bei beiden Modellen während der Übertragung und Speicherung mit Ihren Dateien passiert, wer die Entschlüsselungsschlüssel hält und wie Sie prüfen, was Ihr Browser tatsächlich hochlädt.</p>
          </a>

          <a class="guide-card" href="/guides/instant-phone-to-pc-transfer-qr-code">
            <h2>Sofortiger Dateitransfer vom Smartphone zum PC per QR-Code</h2>
            <p>Der schnellste plattformübergreifende Workflow für Fotos, Scans und Videos zwischen iPhone, Android, Windows und macOS, ganz ohne Kabel, AirDrop-Bindung oder Cloud-Synchronisationspausen.</p>
          </a>
        </div>
      `,
  },

  'safe-file-transfer-public-computers': {
    title: 'Sicherer Dateitransfer auf öffentlichen & Copyshop-Computern | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Sicherer Dateitransfer auf öffentlichen &amp; Copyshop-Computern (ohne Anmeldung)</h1>
        <p>
          Fast jeder kennt diese unangenehme Situation: Sie müssen eine Bordkarte, eine Abschlussarbeit, ein Steuerformular oder einen unterschriebenen Vertrag im Copyshop, in der Bibliothek oder im Business-Center eines Hotels ausdrucken. Die Datei liegt auf Ihrem Smartphone, der Drucker hängt an einem gemeinsam genutzten Windows-PC, und die Mitarbeitenden bitten Sie, „einfach kurz E-Mail oder WhatsApp zu öffnen“. Genau das ist einer der leichtesten Wege, die Kontrolle über Ihre wichtigsten Konten zu verlieren.
        </p>

        <h2>Warum die Anmeldung bei persönlichen Konten auf geteilten PCs riskant ist</h2>
        <p>
          Öffentliche Computer werden jede Woche von Dutzenden fremden Personen genutzt und nur selten sicherheitstechnisch geprüft. Selbst wenn die Betreiber vollkommen vertrauenswürdig sind, könnte ein vorheriger Kunde einen infizierten USB-Stick angeschlossen oder eine schädliche Browser-Erweiterung hinterlassen haben.
        </p>
        <ul>
          <li><strong>Gespeicherte Passwörter und Sitzungs-Cookies:</strong> Browser auf öffentlichen Geräten bieten oft an, Zugangsdaten zu speichern, oder lassen Sie angemeldet, wenn Sie den Tab schließen, ohne ausdrücklich auf „Abmelden“ zu klicken.</li>
          <li><strong>Vollzugriff auf das gesamte Konto für eine einzige PDF-Datei:</strong> Wenn Sie sich bei Gmail, iCloud oder Google Drive anmelden, um ein zweiseitiges Dokument zu drucken, legen Sie vorübergehend jede E-Mail, jede Bankbenachrichtigung, jeden Passwort-Reset-Link und jeden Cloud-Ordner offen.</li>
          <li><strong>Keylogger und Bildschirmaufnahme-Tools:</strong> Wenn Sie Ihr Haupt-E-Mail-Passwort und Zwei-Faktor-Codes auf einem fremden Rechner eintippen, riskieren Sie einen Diebstahl Ihrer Zugangsdaten, der noch lange nach Ihrem Besuch fortbesteht.</li>
          <li><strong>USB-Stick-Malware:</strong> Das Einstecken eines persönlichen USB-Sticks an einem Copyshop-PC ist ein klassischer Verbreitungsweg für Verknüpfungswürmer und Ransomware, die später Ihren eigenen Laptop infizieren.</li>
        </ul>

        <h2>Der kontofreie Ablauf mit einem 6-stelligen Code</h2>
        <p>
          Die sicherste Regel für öffentliche Computer ist einfach: Melden Sie sich niemals bei einem persönlichen Konto an, nur um eine einzelne Datei zu übertragen. Behandeln Sie den öffentlichen PC stattdessen als vorübergehenden, nicht vertrauenswürdigen Empfänger und senden Sie ausschließlich die benötigte Datei über einen kurzlebigen, codebasierten Transfer wie <a href="/">pqdock</a>.
        </p>
        <ol>
          <li>Öffnen Sie auf dem öffentlichen oder Copyshop-Computer ein Inkognito- oder privates Browserfenster und rufen Sie <a href="/">pqdock.com</a> auf.</li>
          <li>Der öffentliche Computer zeigt automatisch einen temporären 6-stelligen Empfangscode (zum Beispiel <code>215-345</code>) sowie einen QR-Code an. Eine Anmeldung oder Registrierung ist nicht erforderlich.</li>
          <li>Öffnen Sie auf Ihrem eigenen Smartphone <a href="/">pqdock.com</a> (oder scannen Sie den QR-Code auf dem Bildschirm), wählen Sie nur die gewünschte PDF- oder Bilddatei aus und tippen Sie auf <strong>Senden</strong>.</li>
          <li>Ihr Smartphone verschlüsselt die Datei noch vor dem Hochladen lokal mit hybridem ML-KEM-768 + X25519.</li>
          <li>Klicken Sie auf dem öffentlichen Computer auf <strong>Annehmen &amp; laden</strong>. Die Datei wird im Arbeitsspeicher entschlüsselt, im Downloads-Ordner gespeichert und sofort aus dem Relay-Speicher gelöscht.</li>
        </ol>

        <h2>Wichtige Aufräumschritte nach dem Drucken</h2>
        <p>
          Ende-zu-Ende-Verschlüsselung schützt Ihre Datei während der Übertragung und sorgt dafür, dass Ihre Konten den öffentlichen PC nie berühren. Sobald eine Datei jedoch zum Drucken auf der Festplatte eines geteilten Computers gespeichert wird, liegt sie dort lokal, bis sie entfernt wird. Nehmen Sie sich vor dem Gehen dreißig Sekunden zum Aufräumen:
        </p>
        <ul>
          <li><strong>Heruntergeladene Datei endgültig löschen:</strong> Markieren Sie Ihre PDF-Datei im Downloads-Ordner und drücken Sie unter Windows <code>Umschalt + Entf</code> (oder leeren Sie unter macOS den Papierkorb), damit sie nicht im Papierkorb verbleibt.</li>
          <li><strong>Inkognito-Fenster vollständig schließen:</strong> Durch das Schließen der privaten Browsersitzung werden Verlauf, zwischengespeicherte Daten und das temporäre Gerätesitzungs-Cookie gelöscht.</li>
          <li><strong>Druckwarteschlange prüfen:</strong> Falls der Drucker einen Papierstau hatte oder pausiert war, brechen Sie Ihren offenen Druckauftrag ab, damit der nächste Kunde nicht versehentlich eine zweite Kopie Ihres Ausweises oder Vertrags ausdruckt.</li>
        </ul>

        <h2>Was gilt für streng vertrauliche Dokumente?</h2>
        <p>
          Behalten Sie ein realistisches Bedrohungsmodell im Blick. Selbst ohne Kontoanmeldung kann ein tatsächlich kompromittierter öffentlicher Computer mit aktiver Bildschirmaufnahme-Malware jedes unverschlüsselte Dokument sehen, das Sie zum Drucken auf dem Bildschirm öffnen. Vermeiden Sie bei hochsensiblen juristischen, medizinischen oder geschäftlichen Unterlagen nach Möglichkeit öffentliche Copyshops. Wenn Sie eine verschlüsselte Kopie auf einem geteilten USB-Stick speichern müssen, ohne sie dort zu öffnen, nutzen Sie zunächst auf Ihrem eigenen Gerät das zu 100 % offline arbeitende Tool <a href="/encrypt">pqdock Encrypt</a>.
        </p>

        <div class="guide-cta">
          <strong>Müssen Sie gerade jetzt eine Datei drucken?</strong>
          <p>Öffnen Sie <a href="/">pqdock Transfer</a> auf dem Computer, scannen Sie den QR-Code mit Ihrem Smartphone und senden Sie nur die benötigte Datei, ganz ohne Anmeldung.</p>
        </div>
      `,
  },

  'whatsapp-web-risks-shared-computers': {
    title: 'Risiken von WhatsApp Web auf gemeinsam genutzten Computern & sichere Alternativen | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Risiken von WhatsApp Web auf gemeinsam genutzten Computern &amp; sichere Alternativen</h1>
        <p>
          Sich selbst eine Nachricht bei WhatsApp zu schicken, ist für viele zum Reflex geworden, um ein Foto, einen Beleg oder eine PDF-Datei vom Smartphone auf den Computer zu übertragen. Auf dem eigenen Laptop ist diese Gewohnheit lediglich umständlich und komprimiert Bilder. Auf einem geteilten Büro-Arbeitsplatz, einem PC im Uni-Labor, dem Laptop eines Kollegen oder einem Copyshop-Computer bringt das Verknüpfen von WhatsApp Web jedoch erhebliche Datenschutzrisiken mit sich, die weit über die eine Datei hinausgehen, die Sie übertragen wollten.
        </p>

        <h2>1. Dauerhafte verknüpfte Gerätesitzungen</h2>
        <p>
          Die Multi-Device-Architektur von WhatsApp erlaubt es verknüpften Browsern, bis zu 14 Tage lang eigenständig angemeldet zu bleiben, selbst wenn Ihr Smartphone offline ist. Wenn Sie in Eile einfach nur den Browser-Tab schließen, anstatt das Menü zu öffnen und auf <strong>Abmelden</strong> zu klicken, landet die nächste Person, die <code>web.whatsapp.com</code> auf diesem Computer öffnet, direkt in Ihrem laufenden Posteingang.
        </p>

        <h2>2. Lokale Synchronisation Ihres gesamten Chatverlaufs</h2>
        <p>
          Wenn Sie den QR-Code von WhatsApp Web scannen, lädt der Browser nicht nur einen einzelnen Anhang herunter. Er lädt und indiziert aktuelle Nachrichtenverläufe, Kontaktnamen, Gruppentitel und Medienvorschauen im lokalen IndexedDB-Speicher des Browsers. Selbst wenn jemand beim Laden der Seite nur kurz über Ihre Schulter blickt, erscheinen private Familiennachrichten, Einmalcodes, geschäftliche Gespräche und eingehende Benachrichtigungen sofort auf dem Bildschirm.
        </p>

        <h2>3. Browser-Erweiterungen und Unternehmensüberwachung</h2>
        <p>
          Auf verwalteten Arbeitsplatzrechnern setzen IT-Abteilungen häufig Endpoint-Monitoring, DLP-Agenten oder Browser-Erweiterungen mit vollen Leserechten für Webseiten ein. Auf öffentlichen Computern können schädliche Erweiterungen unbemerkt DOM-Inhalte auslesen oder lokale Speicher-Token stehlen. Wenn Sie sich in einem privaten Messenger anmelden, landen sämtliche persönlichen Gespräche in einer überwachten oder nicht vertrauenswürdigen Umgebung.
        </p>

        <h2>4. Bildkompression und Hürden bei Dateigrößen</h2>
        <p>
          Abgesehen von der Sicherheit sind Messenger schlechte Werkzeuge für den Dateitransfer. Wenn Sie nicht daran denken, jedes Foto ausdrücklich als „Dokument“ zu versenden, reduziert WhatsApp die Auflösung drastisch und kodiert JPEGs neu. Für Designer, Fotografen, Studierende mit hochauflösenden PDFs oder Entwickler mit Archiven führt diese versteckte Kompression zu vermeidbarer Nacharbeit.
        </p>

        <h2>Sicherere Alternativen, die Ihre Chats niemals offenlegen</h2>
        <p>
          Um eine Datei sauber zwischen Smartphone und Computer zu bewegen, sollten Sie die Übertragung von Ihrer persönlichen Identität trennen:
        </p>
        <ul>
          <li><strong>Kurzlebiger 6-stelliger Code / QR-Transfer (<a href="/">pqdock</a>):</strong> Öffnen Sie <a href="/">pqdock.com</a> auf dem Computer, scannen Sie den QR-Code oder geben Sie den 6-stelligen Code auf Ihrem Smartphone ein und senden Sie bis zu 2 GB in Originalqualität. Kein Konto wird verknüpft, keine Nachrichten erscheinen auf dem Bildschirm, und das verschlüsselte Datenpaket wird unmittelbar nach Abschluss des Downloads vom Relay gelöscht.</li>
          <li><strong>Lokaler Kabeltransfer:</strong> Wenn Sie an einem vertrauenswürdigen Computer ein USB-Kabel zur Hand haben, vermeidet direkter MTP- oder Dateiaustausch das Netzwerk vollständig. Verzichten Sie jedoch auf Kabel an fremden öffentlichen Ladestationen oder Copyshop-PCs.</li>
          <li><strong>Offline verschlüsselte Archive (<a href="/encrypt">pqdock Encrypt</a>):</strong> Wenn Sie sensible Dateien per USB-Stick zwischen Geräten transportieren müssen, verschlüsseln Sie sie vorher lokal als <code>.pqe</code>-Datei, sodass ein verlorener Stick nichts preisgibt.</li>
        </ul>

        <h2>WhatsApp Web bereits auf einem fremden PC verknüpft?</h2>
        <p>
          Falls Sie kürzlich WhatsApp Web auf einem anderen Computer genutzt haben und unsicher sind, ob Sie sich abgemeldet haben, öffnen Sie WhatsApp auf Ihrem Smartphone, gehen Sie zu <strong>Einstellungen → Verknüpfte Geräte</strong>, prüfen Sie alle aktiven Browsersitzungen und tippen Sie bei jedem Gerät, das Sie nicht erkennen oder vor dem Sie nicht mehr sitzen, auf <strong>Abmelden</strong>.
        </p>

        <div class="guide-cta">
          <strong>Schluss damit, sich selbst Dateien per Chat zu schicken.</strong>
          <p>Nutzen Sie <a href="/">pqdock</a>, um unkomprimierte Dateien bis 2 GB mit einem temporären 6-stelligen Code zwischen Smartphone und PC zu übertragen, ohne Ihre Chats offenzulegen.</p>
        </div>
      `,
  },

  'what-is-zero-knowledge-encryption': {
    title: 'Was ist Zero-Knowledge-Verschlüsselung & warum sie wichtig ist | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Was ist Zero-Knowledge-Verschlüsselung und warum ist sie wichtig?</h1>
        <p>
          Fast jeder Cloud-Speicher und jede Dateitransfer-Website wirbt mit „Verschlüsselung auf Bankniveau“. In der Praxis bedeutet diese Formulierung meistens HTTPS während der Übertragung und Festplattenverschlüsselung auf den Servern des Anbieters, wobei der Anbieter selbst die Entschlüsselungsschlüssel besitzt. Zero-Knowledge-Verschlüsselung verändert dieses Verhältnis grundlegend: Der Server leitet Chiffretext weiter oder speichert ihn, besitzt aber mathematisch gesehen nicht den Schlüssel, der zum Entschlüsseln nötig ist.
        </p>

        <h2>Zero-Knowledge im Vergleich zu herkömmlichen „verschlüsselten“ Diensten</h2>
        <p>
          Bei einer herkömmlichen Filesharing-Website lädt Ihr Browser die unverschlüsselte Originaldatei über TLS hoch. Der Server entschlüsselt den HTTPS-Datenstrom, scannt oder prüft die Datei, legt sie auf der Festplatte ab und verschlüsselt sie erneut mit dem eigenen Masterschlüssel des Anbieters. Das schützt zwar vor Fremden, die im WLAN mithören, aber nicht vor folgenden Risiken:
        </p>
        <ul>
          <li><strong>Server-Sicherheitsvorfälle:</strong> Wenn ein Angreifer den Speicher-Bucket oder die API-Schlüssel des Anbieters kompromittiert, kann er jedes gespeicherte Dokument entschlüsseln.</li>
          <li><strong>Interner Zugriff oder Fehlkonfigurationen:</strong> Mitarbeitende, externe Dienstleister oder fehlerhafte Protokollierungssysteme können versehentlich Dateinamen und Inhalte im Klartext offenlegen.</li>
          <li><strong>Automatisiertes Scannen und Datenauswertung:</strong> Anbieter mit Zugriff auf die Schlüssel können Dateinamen indizieren, Vorschaubilder erzeugen oder hochgeladene Dokumente an externe Dienste weitergeben.</li>
          <li><strong>Weitreichende behördliche oder rechtliche Anordnungen:</strong> Wenn ein Server Ihre Schlüssel hält, kann der Betreiber gezwungen werden, lesbare Dateien herauszugeben.</li>
        </ul>

        <h2>Wie echter Zero-Knowledge-Dateitransfer funktioniert</h2>
        <p>
          In einem Zero-Knowledge-System findet die Verschlüsselung auf dem Gerät des Absenders statt, <em>bevor</em> ein einziges Byte den Browser verlässt, und die Entschlüsselung erfolgt ausschließlich auf dem Gerät des Empfängers. Bei <a href="/">pqdock</a> greifen dafür drei konkrete Schutzschichten ineinander:
        </p>
        <ol>
          <li><strong>Kurzlebige Empfängerschlüssel:</strong> Das empfangende Gerät erzeugt im Arbeitsspeicher ein frisches <code>ML-KEM-768 + X25519</code>-Schlüsselpaar. Nur der öffentliche Schlüssel wird unter einem kurzlebigen 6-stelligen Code registriert; der private Schlüssel verlässt den Browser niemals.</li>
          <li><strong>Verschlüsselte Metadaten:</strong> Dateinamen und MIME-Typen werden zusammen mit den Dateidaten im <a href="/post-quantum">PQE1-Header</a> verschlüsselt. Selbst wer den Speicher-Bucket einsieht, sieht nur eine zufällige Objekt-ID und verschlüsselte Bytes, niemals <code>passport-scan.pdf</code> oder <code>q4-salaries.xlsx</code>.</li>
          <li><strong>Authentifizierte Datenblöcke:</strong> Jeder 4-MiB-Chunk wird mit AES-256-GCM versiegelt und an seine Sequenznummer sowie das Abschluss-Flag gebunden. Ein manipuliertes Relay kann die Übertragung daher nicht umsortieren, verändern oder abschneiden, ohne dass die Entschlüsselung sofort fehlschlägt.</li>
        </ol>

        <h2>Wie Sie Zero-Knowledge-Versprechen selbst überprüfen</h2>
        <p>
          Marketingtexte sind schnell geschrieben; Überprüfbarkeit ist das, was zählt. Wann immer ein Web-Tool Zero-Knowledge-Verschlüsselung verspricht, sollten Sie drei Punkte prüfen:
        </p>
        <ul>
          <li><strong>Offener Quellcode:</strong> Können unabhängige Prüfer sowohl die Client-Kryptografie als auch den Server-Code einsehen? Bei pqdock können Sie jede einzelne Zeile auf GitHub unter der AGPL-3.0-Lizenz prüfen.</li>
          <li><strong>Netzwerk-Tab im Browser:</strong> Öffnen Sie während eines Uploads DevTools → Netzwerk. Die hochgeladene Nutzlast sollte mit einem verschlüsselten Umschlag-Header (wie <code>PQE1</code>) beginnen und keinerlei lesbare Dateinamen oder Klartext-Zeichenketten enthalten.</li>
          <li><strong>Kurze Prüfcodes (SAS):</strong> Der Vergleich des 8-stelligen Fingerabdrucks auf beiden Geräten bestätigt, dass der Relay-Server beim Schlüsselaustausch nicht den öffentlichen Schlüssel des Empfängers ausgetauscht hat.</li>
        </ul>

        <h2>Wo Zero-Knowledge am besten passt</h2>
        <p>
          Zero-Knowledge-Dateitransfer erfordert keinen Mehraufwand für Nutzende. Ganz gleich, ob Sie Ausweisdokumente, Steuerunterlagen, Quellcode oder Familienfotos senden: Die Verschlüsselung im Browser vor dem Hochladen garantiert Datenschutz durch Architektur statt durch bloße Versprechen. Für lokale Archivierung ganz ohne Netzwerkanfragen können Sie außerdem <a href="/encrypt">pqdock Encrypt</a> offline nutzen.
        </p>

        <div class="guide-cta">
          <strong>Testen Sie Zero-Knowledge-Dateitransfer in Sekunden.</strong>
          <p>Legen Sie eine Datei auf <a href="/">pqdock.com</a> ab und senden Sie bis zu 2 GB mit verschlüsselten Dateinamen und automatischer Löschung nach dem Download.</p>
        </div>
      `,
  },

  'post-quantum-cryptography-harvest-now-decrypt-later': {
    title: 'Post-Quanten-Kryptografie: Harvest Now, Decrypt Later | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Post-Quanten-Kryptografie (PQC): Schutz vor „Harvest Now, Decrypt Later“</h1>
        <p>
          Ein weitverbreitetes Missverständnis über Quantencomputer lautet, man könne mit dem Umstieg auf neue Verschlüsselung warten, bis ein kryptografisch relevanter Quantencomputer tatsächlich existiert. Für kurzlebige Chat-Nachrichten mag das stimmen. Für juristische Verträge, medizinische Unterlagen, geistiges Eigentum, Ausweis-Scans oder private Schlüssel, die zehn oder zwanzig Jahre lang vertraulich bleiben müssen, ist Abwarten bereits zu spät.
        </p>

        <h2>Was ist „Harvest Now, Decrypt Later“?</h2>
        <p>
          „Harvest Now, Decrypt Later“ (HNDL, also „jetzt sammeln, später entschlüsseln“) ist eine passive Abhörstrategie: Gut ausgestattete Angreifer zeichnen bereits heute verschlüsselten Netzwerkverkehr auf und archivieren ihn auf günstigem Langzeitspeicher. Heutige Public-Key-Verfahren wie RSA und Elliptic Curve Diffie-Hellman (X25519, P-256) beruhen auf mathematischen Problemen, die klassische Computer selbst in Milliarden Jahren nicht lösen können. Ein ausreichend großer, fehlertoleranter Quantencomputer mit dem Shor-Algorithmus könnte sie jedoch innerhalb weniger Stunden brechen.
        </p>
        <p>
          Sobald diese Fähigkeit verfügbar ist, wird jeder archivierte Datenverkehr, der ausschließlich durch klassischen Schlüsselaustausch geschützt wurde, rückwirkend lesbar. Symmetrische Verschlüsselung wie <strong>AES-256-GCM</strong> behält dagegen selbst gegenüber dem quantenmechanischen Suchalgorithmus von Grover noch 128 Bit effektive Sicherheit. Die dringlichste Schwachstelle ist daher der <em>Schlüsselaustausch</em>.
        </p>

        <h2>Wie NIST FIPS 203 (ML-KEM-768) den Schlüsselaustausch löst</h2>
        <p>
          Nach einem achtjährigen weltweiten Standardisierungsprozess hat das NIST <strong>ML-KEM</strong> (Module-Lattice-Based Key-Encapsulation Mechanism, ehemals CRYSTALS-Kyber) als FIPS 203 verabschiedet. Statt auf Faktorisierung großer Zahlen oder diskreten Logarithmen basiert ML-KEM auf der Schwierigkeit, verrauschte lineare Gleichungssysteme über strukturierten Gittern zu lösen, ein Problem, das nach aktuellem Stand sowohl klassischen Supercomputern als auch Quantenalgorithmen widersteht.
        </p>

        <h2>Warum hybride Verschlüsselung (ML-KEM-768 + X25519) Best Practice ist</h2>
        <p>
          Moderne Sicherheitsingenieure ersetzen ein über Jahre bewährtes klassisches Verfahren selten über Nacht. Stattdessen kombinieren führende Browser, Messenger-Protokolle und die <a href="/post-quantum">PQE1-Spezifikation von pqdock</a> beide Verfahren in einem <strong>hybriden Schlüsselaustausch</strong>:
        </p>
        <ul>
          <li><strong>ML-KEM-768 (Post-Quanten):</strong> Kapselt ein gemeinsames Geheimnis ein, das vor künftiger Entschlüsselung durch Quantencomputer geschützt ist.</li>
          <li><strong>X25519 (klassisch):</strong> Führt einen bewährten Elliptic-Curve-Diffie-Hellman-Austausch durch, dem das Internet seit über einem Jahrzehnt vertraut.</li>
          <li><strong>HKDF-SHA-256-Schlüsselkombinierer:</strong> Mischt beide gemeinsamen Geheimnisse zusammen mit einem SHA-256-Transkript-Hash und einem frischen Zufalls-Salt, um einen einzigen 256-Bit-AES-GCM-Schlüssel abzuleiten.</li>
        </ul>
        <p>
          Um eine hybride Sitzung zu brechen, muss ein Angreifer <em>sowohl</em> ML-KEM-768 als auch X25519 gleichzeitig brechen. Falls ein künftiger Quantencomputer X25519 knackt, hält ML-KEM-768 weiterhin stand. Sollte jemals eine unerwartete klassische Schwachstelle in ML-KEM entdeckt werden, schützt X25519 weiterhin.
        </p>

        <h2>Kein spürbarer Leistungsverlust im Browser</h2>
        <p>
          Anders als ältere Post-Quanten-Kandidaten mit megabytegroßen Schlüsseln sind öffentliche Schlüssel bei ML-KEM-768 lediglich 1.184 Bytes und Chiffretexte 1.088 Bytes groß. Schlüsselerzeugung und Einkapselung laufen direkt in JavaScript/WebCrypto in unter 3 Millisekunden ab, während die eigentlichen Dateidaten mit nativer Hardware-Geschwindigkeit per AES-256-GCM verarbeitet werden.
        </p>
        <p>
          Damit erhalten Sie quantensicheren Schutz automatisch bei jedem <a href="/">pqdock-Transfer</a> und bei jedem Offline-Schlüsselpaar-Archiv, das Sie mit <a href="/encrypt">pqdock Encrypt</a> erstellen, ganz ohne spürbare Verzögerung.
        </p>

        <div class="guide-cta">
          <strong>Schützen Sie sensible Dateien schon heute zukunftssicher.</strong>
          <p>Lesen Sie die vollständige <a href="/post-quantum">PQE1-Spezifikation</a> oder verschlüsseln Sie Dateien offline mit ML-KEM-768 + X25519 in <a href="/encrypt">pqdock Encrypt</a>.</p>
        </div>
      `,
  },

  'send-uncompressed-photos-design-files': {
    title: 'Unkomprimierte Fotos & Designdateien schnell und sicher senden | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Unkomprimierte Fotos &amp; Designdateien schnell und sicher senden</h1>
        <p>
          Fotografen, Grafikdesigner und Videoeditoren erleben jede Woche denselben Frust: Sie verbringen Stunden damit, eine Serie von RAW-Aufnahmen farbzugraden, eine druckfertige CMYK-PDF zu exportieren oder einen 4K-ProRes-Clip zu rendern, und dann bittet jemand darum, die Datei kurz per Chat zu schicken. Sobald ein Foto durch eine herkömmliche Messenger-App läuft, wird die Originaldatei stillschweigend verändert und durch eine kleinere Kopie geringerer Qualität ersetzt.
        </p>

        <h2>Was Messenger-Apps tatsächlich mit Ihren Medien machen</h2>
        <p>
          Alltags-Chatplattformen sind darauf ausgelegt, Vorschaubilder selbst bei schwachem Mobilfunk schnell zu laden, nicht darauf, Mastering-Qualität zu erhalten. Selbst wenn eine Chat-App eine „HD“-Option anbietet, wird Ihr Bild oder Video fast immer neu kodiert.
        </p>
        <ul>
          <li><strong>Herunterskalierung der Auflösung:</strong> Hochauflösende Smartphone-Fotos und Kameraexporte mit über 40 Megapixeln werden häufig auf 1600 px oder 2048 px an der langen Kante verkleinert, was feine Druckdetails zerstört.</li>
          <li><strong>Aggressive JPEG- und H.264-Neukompression:</strong> Erneutes Komprimieren erzeugt Blockartefakte bei Farbverläufen, Hauttönen und Typografie und führt bei jedem Weiterleiten zu weiterem Qualitätsverlust.</li>
          <li><strong>Verlust von Farbprofilen und Farbtiefe:</strong> Dateien mit großem Farbraum wie Display P3, Adobe RGB sowie 16-Bit-TIFF- oder PNG-Dateien werden regelmäßig auf 8-Bit-sRGB reduziert, was beim Öffnen in Photoshop oder im Druck zu sichtbaren Farbabweichungen führt.</li>
          <li><strong>Entfernte EXIF- und Kamerametadaten:</strong> Belichtungszeit, Objektivdaten, Urheberrechtsvermerke und Kamerakalibrierungsdaten gehen beim Transkodieren verloren.</li>
          <li><strong>Strenge Anhangsgrenzen:</strong> E-Mail-Server lehnen Anhänge über 20 MB bis 25 MB weiterhin ab, während die meisten Chat-Apps mehrhundert Megabyte große PSD-, AI-, Blender- oder ZIP-Archive komplett blockieren.</li>
        </ul>

        <h2>Bitgenaue Auslieferung bis zu 2 GB</h2>
        <p>
          Da <a href="/">pqdock</a> Ihre Datei direkt im Browser als rohe Binärdaten verschlüsselt, bevor überhaupt etwas hochgeladen wird, analysiert, verkleinert oder transkodiert der Relay-Server Ihre Medien niemals. Was der Absender auswählt, ist Byte für Byte identisch mit dem, was der Empfänger speichert, geprüft durch AES-256-GCM-Authentifizierungs-Tags auf jedem einzelnen verschlüsselten Datenblock.
        </p>
        <p>
          Das bedeutet null Neukompression und null Manipulation von Metadaten bei allen Formaten, auf die Kreativteams angewiesen sind:
        </p>
        <ul>
          <li><strong>Kamera-RAW &amp; unkomprimierte Standbilder:</strong> DNG, CR3, NEF, ARW, HEIC, 16-Bit-PNG und TIFF kommen mit exakten Originalpixeln, EXIF-Tags und ICC-Farbprofilen an.</li>
          <li><strong>Design- und Layout-Quelldateien:</strong> PSD, AI, INDD, FIG, Sketch und druckfertige CMYK-PDF-Dateien werden sauber übertragen, ohne beschädigte Schriften oder reduzierte Ebenen.</li>
          <li><strong>4K-Videoclips und Audio-Stems:</strong> MOV-, MP4-, WAV- und FLAC-Dateien bis 2,00 GB lassen sich direkt ohne Bitratenreduktion übertragen.</li>
        </ul>

        <h2>Große Medientransfers reibungslos abwickeln</h2>
        <p>
          Browserbasierte Übertragungen sehr großer Designordner oder 4K-Clips erfordern eine clevere Speicherverwaltung, damit der Browser-Tab nicht abstürzt. Bei <a href="/">pqdock</a> werden Dateien bis 150 MB für maximale Geschwindigkeit direkt im Arbeitsspeicher verschlüsselt, während größere Dateien von 150 MB bis 2 GB automatisch auf OPFS-Streaming (Origin Private File System) in Datenblöcken umschalten.
        </p>
        <ol>
          <li><strong>Mehrteilige Shootings bündeln:</strong> Wenn Sie 80 RAW-Fotos oder einen verpackten InDesign-Ordner mit Schriften und Verknüpfungen senden, packen Sie diese zuerst in ein ZIP-Archiv (bei Zeitdruck im Speichermodus ohne Kompression) oder ziehen Sie mehrere Dateien direkt in pqdock, um sie automatisch bündeln zu lassen.</li>
          <li><strong>Ausreichend freien Speicherplatz bei Dateien ab 1 GB einplanen:</strong> Wenn Dateien über 150 MB via OPFS verschlüsselt oder entschlüsselt werden, sollten Sie etwa die doppelte Dateigröße als freien Festplattenspeicher bereithalten, damit der Browser Platz für temporäre verschlüsselte Blöcke hat.</li>
          <li><strong>Stabile Verbindung für große Assets nutzen:</strong> Lassen Sie den Browser-Tab geöffnet, bis der Upload-Fortschrittsbalken 100 % erreicht, und teilen Sie anschließend den 6-stelligen Code oder den Zero-Knowledge-Einmallink mit Ihrem Kunden oder Teammitglied.</li>
        </ol>

        <h2>Unveröffentlichte Kundenprojekte schützen</h2>
        <p>
          Kreative Lieferungen enthalten oft unveröffentlichte Produktrenderings, gesperrte Markenkampagnen oder private Eventfotografie. Wer solche Dateien über dauerhafte Cloud-Links hochlädt, hinterlässt Kopien auf unbestimmte Zeit in freigegebenen Ordnern, deren alte Links noch Monate später weitergeleitet werden können. Bei pqdock werden verschlüsselte Dateien unmittelbar nach dem Download (oder automatisch nach 1 Stunde) aus dem Relay-Speicher gelöscht. Wenn Sie eine Kundenübergabe langfristig auf einer externen Festplatte oder in der Cloud archivieren möchten, können Sie sie vorher offline mit <a href="/encrypt">pqdock Encrypt</a> sperren.
        </p>

        <div class="guide-cta">
          <strong>Möchten Sie heute hochauflösende Dateien versenden?</strong>
          <p>Ziehen Sie Ihre RAW-Fotos, PSDs oder 4K-Clips bis 2 GB in <a href="/">pqdock Transfer</a> für bitgenaue Übertragung ohne Kompression.</p>
        </div>
      `,
  },

  'temporary-file-sharing-without-account': {
    title: 'Temporäres Dateiteilen ohne Konto: Die besten Anwendungsfälle | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Temporäres Dateiteilen ohne Konto: Die besten Anwendungsfälle</h1>
        <p>
          Die meisten Menschen nutzen Cloud-Speicher wie eine universelle Zwischenablage. Sie möchten einen gescannten Reisepass auf den Laptop ziehen, einer Kollegin eine Präsentation schicken oder eine Installationsdatei auf ein Testgerät laden? Der übliche Reflex ist, die Datei bei Google Drive, Dropbox oder OneDrive hochzuladen, „Jeder mit dem Link kann ansehen“ zu aktivieren und sich vorzunehmen, sie später wieder zu löschen. Fast niemand löscht sie jemals wirklich.
        </p>

        <h2>Die versteckten Kosten dauerhafter Cloud-Links</h2>
        <p>
          Cloud-Laufwerke sind für langfristige Speicherung und Zusammenarbeit im Team gedacht, nicht für schnelle einmalige Übergaben. Wer sie für temporäre Transfers zweckentfremdet, handelt sich drei vermeidbare Probleme ein:
        </p>
        <ul>
          <li><strong>Vergessene Zugriffsrechte:</strong> Ein einmal in einem Chat oder E-Mail-Verlauf geteilter Link kann jahrelang öffentlich erreichbar bleiben, lange nachdem das Projekt beendet ist oder der Empfänger das Unternehmen verlassen hat.</li>
          <li><strong>Aufgeblähter Speicherverbrauch:</strong> Alte Videoexporte, Diagnoseprotokolle und doppelte ZIP-Archive füllen unbemerkt kostenpflichtige Cloud-Speicherpläne.</li>
          <li><strong>Anmeldehürden für Empfänger:</strong> Viele Cloud-Dienste zwingen Empfänger dazu, sich einzuloggen, Zugriff anzufordern oder sich mit Unternehmensrichtlinien herumzuschlagen, bevor eine einzige Datei heruntergeladen werden kann.</li>
        </ul>

        <h2>Wann kurzlebiger, kontofreier Transfer das richtige Werkzeug ist</h2>
        <p>
          Temporäre Dateitransfer-Tools wie <a href="/">pqdock</a> lösen genau das entgegengesetzte Problem: Eine Datei schnell von A nach B bewegen, Ende-zu-Ende verschlüsseln und sicherstellen, dass danach nichts zurückbleibt. Hier sind die typischen Alltagsszenarien, in denen kurzlebiges Teilen am besten passt:
        </p>

        <h3>1. Einmalige Ausweis- &amp; Finanzunterlagen</h3>
        <p>
          Steuerberater, Vermieter, Personalabteilungen und Visastellen fordern regelmäßig Steuererklärungen, Kontoauszüge oder Ausweiskopien an. Der Versand als E-Mail-Anhang hinterlässt dauerhaft unverschlüsselte Kopien sowohl in Ihrem Gesendet-Ordner als auch im Postfach des Empfängers. Ein Versand per 6-stelligem Code oder Einmallink stellt sicher, dass das verschlüsselte Datenpaket auf dem Relay im Moment des Downloads gelöscht wird oder automatisch nach 1 Stunde abläuft.
        </p>

        <h3>2. Geräteübergreifender Transfer zwischen eigenen Geräten</h3>
        <p>
          Eine Datei vom iPhone auf einen Windows-Arbeitslaptop oder von einem Linux-Testrechner auf einen privaten Mac zu verschieben, sollte weder die Installation eines Sync-Clients noch die Anmeldung bei einem privaten Apple- oder Google-Konto auf einem Firmenrechner erfordern. Öffnen Sie <a href="/">pqdock</a> auf beiden Bildschirmen, scannen Sie den QR-Code oder geben Sie den 6-stelligen Code ein, und die Datei landet in Sekunden am Ziel.
        </p>

        <h3>3. Entwickler-Logs, Konfigurationen &amp; Build-Artefakte</h3>
        <p>
          Entwickler müssen häufig einer Kollegin oder einem Kollegen eine lokale <code>.env</code>-Vorlage, einen Crash-Dump, einen Datenbank-Seed oder ein mobiles APK-Build übergeben. Wer Geheimnisse in Slack einfügt oder in einem geteilten Laufwerk ablegt, hinterlässt sensible Token dauerhaft im durchsuchbaren Firmenchat. Ein selbstlöschender Zero-Knowledge-Transfer hält temporäre Geheimnisse aus dauerhaften Protokollen heraus.
        </p>

        <h3>4. Übergaben an Kunden &amp; Dienstleister über Unternehmensgrenzen hinweg</h3>
        <p>
          In der Zusammenarbeit mit externen Druckereien, Freelancern oder Auftragnehmern scheitern interne SharePoint- oder Drive-Links oft an Richtlinien für externe Freigaben. Wenn Sie auf <a href="/">pqdock</a> einen verschlüsselten Einmallink erstellen (bei dem der Entschlüsselungsschlüssel ausschließlich im URL-<code>#fragment</code> bleibt und den Server nie erreicht), kann jeder Empfänger die Datei in jedem modernen Browser herunterladen, ganz ohne Konto.
        </p>

        <h3>5. Unterlagen für Unterricht, Workshops &amp; Konferenzen</h3>
        <p>
          Halten Sie einen Vortrag über einen Beamer im Konferenzraum oder an einem Labor-PC? Statt sich vor Publikum in Ihr Cloud-Konto einzuloggen, öffnen Sie auf dem Vortragsrechner einfach den Empfangscode und schicken Ihre Folien unmittelbar vor Beginn von Ihrem Smartphone oder Laptop hinüber.
        </p>

        <h2>Wann Sie weiterhin dauerhaften Speicher nutzen sollten</h2>
        <p>
          Seien Sie realistisch, wofür temporäres Teilen nicht gedacht ist. Kurzlebige Transfers sind keine Backups, keine versionierten Ordner und keine mehrwöchigen Download-Portale für Hunderte Empfänger. Wenn Sie eine sensible Datei dauerhaft in einer Cloud oder auf einer externen Festplatte speichern und dennoch privat halten möchten, verschlüsseln Sie sie zuerst lokal mit <a href="/encrypt">pqdock Encrypt</a> (das zu 100 % offline in Ihrem Browser läuft) und laden Sie anschließend die erzeugte <code>.pqe</code>-Datei in Ihren regulären Cloud-Speicher hoch.
        </p>

        <div class="guide-cta">
          <strong>Halten Sie Ihren Cloud-Speicher sauber.</strong>
          <p>Nutzen Sie <a href="/">pqdock Transfer</a> für schnelle, sich selbst löschende Übergaben bis 2 GB, ganz ohne Konto.</p>
        </div>
      `,
  },

  'client-side-vs-server-side-encryption': {
    title: 'Clientseitige (Browser-) vs. serverseitige Verschlüsselung: Die Unterschiede | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Clientseitige (Browser-) vs. serverseitige Verschlüsselung: Die wichtigsten Unterschiede</h1>
        <p>
          Fast jede moderne Filesharing-Website wirbt auf ihrer Startseite mit „AES-256-Verschlüsselung“. Diese Aussage klingt beruhigend, bis Sie die eine Frage stellen, die tatsächlich über Ihre Privatsphäre entscheidet: <strong>Wo findet die Verschlüsselung statt, und wer kontrolliert den Entschlüsselungsschlüssel?</strong> Der Unterschied zwischen serverseitiger und clientseitiger Verschlüsselung ist derselbe wie zwischen einem Haus, für das der Vermieter einen Zweitschlüssel hat, und einem Haus, für das nur Sie den einzigen Schlüssel in der Tasche tragen.
        </p>

        <h2>So funktioniert serverseitige Verschlüsselung</h2>
        <p>
          In einer klassischen serverseitigen Architektur (wie sie bei den meisten großen E-Mail-Anbietern, Cloud-Laufwerken und Diensten für große Dateitransfers üblich ist) wandert Ihre Datei über einen HTTPS/TLS-Tunnel zu den Servern des Anbieters. Sobald der Upload eintrifft, entschlüsselt der Server den HTTPS-Datenstrom, hält Ihre Datei im Klartext im Arbeitsspeicher, prüft sie gegebenenfalls für Vorschaubilder oder Indizierung und verschlüsselt sie erst danach mit dem eigenen Speicherschlüssel des Anbieters, bevor sie auf die Festplatte geschrieben wird.
        </p>
        <ul>
          <li><strong>Wovor sie schützt:</strong> Vor gelegentlichem Mithören im WLAN während des Uploads oder davor, dass jemand physisch eine Festplatte aus einem Rechenzentrum entwendet.</li>
          <li><strong>Wovor sie nicht schützt:</strong> Vor kompromittierten Server-Zugangsdaten, falsch konfigurierten Cloud-Speicherregeln, unbefugten Administratoren, automatisiertem Scannen von Inhalten oder rechtlichen Anordnungen zur Herausgabe Ihrer Dateien.</li>
          <li><strong>Schlüsselkontrolle:</strong> Der Dienstanbieter erzeugt, speichert und verwaltet die Entschlüsselungsschlüssel. Da der Server Ihre Datei jederzeit entschlüsseln kann, wenn ein Nutzer auf Download klickt, kann er sie auch ohne Ihr Zutun entschlüsseln.</li>
        </ul>

        <h2>So funktioniert clientseitige (Browser-)Verschlüsselung</h2>
        <p>
          Bei clientseitiger Verschlüsselung erledigt Ihr Browser die kryptografische Arbeit lokal mithilfe von JavaScript, WebAssembly und der integrierten Web Crypto API, <em>bevor</em> ein einziges Byte der Datei das Netzwerk berührt.
        </p>
        <ul>
          <li><strong>Klartext verlässt niemals Ihr Gerät:</strong> Dateiname, MIME-Typ und Dateiinhalt werden lokal in Ihrem Browser-Tab verpackt und in unlesbaren Chiffretext verschlüsselt.</li>
          <li><strong>Keine Schlüssel auf dem Server:</strong> Bei <a href="/">pqdock</a> existiert der private Schlüssel des Empfängers (ML-KEM-768 + X25519) ausschließlich im Arbeitsspeicher seines Browsers. Bei Einmal-Freigabelinks verbleibt der symmetrische Schlüssel strikt im URL-<code>#fragment</code>, das Browser niemals in HTTP-Anfragen mitsenden.</li>
          <li><strong>Modell des nicht vertrauenswürdigen Relays:</strong> Selbst wenn jemand die gesamte Relay-Datenbank und den kompletten Objekt-Speicher kopieren würde, erhielte er ausschließlich authentifizierten Chiffretext, der sich ohne den kurzlebigen Schlüssel der Endgeräte nicht entschlüsseln lässt.</li>
        </ul>

        <h2>Direkter Vergleich</h2>
        <ul>
          <li><strong>Wo die Verschlüsselung läuft:</strong> Serverseitig läuft sie auf den Cloud-Servern des Anbieters; clientseitig läuft sie in Ihrem eigenen Browser vor dem Hochladen.</li>
          <li><strong>Kann der Anbieter Dateinamen lesen oder Bildvorschauen sehen?</strong> Serverseitig: ja. Clientseitig (wie bei pqdock): nein, Dateinamen und Inhalte sind innerhalb der Nutzlast verschlüsselt.</li>
          <li><strong>Kann der Anbieter ein verlorenes Passwort oder einen abgelaufenen Schlüssel wiederherstellen?</strong> Serverseitig: meistens ja. Clientseitig: nein, weil der Anbieter den Schlüssel nie besessen hat.</li>
          <li><strong>Folgen eines Server-Einbruchs:</strong> Bei serverseitiger Verschlüsselung können lesbare Dateien offengelegt werden, wenn Serverschlüssel kompromittiert sind; bei clientseitiger Verschlüsselung fallen nur verschlüsselte Datenpakete an.</li>
        </ul>

        <h2>Ehrliche Grenzen browserbasierter Kryptografie</h2>
        <p>
          Clientseitige Browser-Verschlüsselung ist drastisch stärker als serverseitige Verschlüsselung, aber keine Magie. Ein verantwortungsvolles Sicherheitsdesign legt auch seine Grenzen offen:
        </p>
        <ul>
          <li><strong>Vertrauen bei der Code-Auslieferung:</strong> Bei jeder Web-App lädt Ihr Browser das JavaScript-Paket beim Aufrufen der Seite vom Server herunter. Würde ein kompromittierter Server manipulierten Code ausliefern, könnte dieser Schlüssel abgreifen. Deshalb ist <a href="https://github.com/pqdock/pqdock" target="_blank" rel="noopener noreferrer">pqdock zu 100 % Open Source unter AGPL-3.0</a>, unterstützt Self-Hosting und bietet eine vollständig offline arbeitende <a href="/encrypt">Encrypt</a>-Seite, die durch eine strenge Content Security Policy mit <code>connect-src 'none'</code> abgesichert ist.</li>
          <li><strong>Endgerätesicherheit bleibt entscheidend:</strong> Wenn der Laptop oder das Smartphone selbst mit Malware oder einer schädlichen Browser-Erweiterung infiziert ist, kann kein Verschlüsselungsprotokoll den Klartext schützen, sobald Sie ihn auf diesem Gerät öffnen.</li>
        </ul>

        <h2>So prüfen Sie clientseitige Verschlüsselung selbst</h2>
        <p>
          Sie müssen keinem Werbeversprechen blind vertrauen. Öffnen Sie die DevTools Ihres Browsers (<code>F12</code>), wechseln Sie zum Tab <strong>Netzwerk</strong> und laden Sie eine kleine Textdatei mit einem eindeutigen Wort wie <code>VERIFY_TEST_123</code> hoch. Untersuchen Sie die ausgehende Upload-Nutzlast: Bei einem echten clientseitig verschlüsselten Dienst wie <a href="/">pqdock</a> sehen Sie ausschließlich zufällige verschlüsselte Bytes beginnend mit dem <code>PQE1</code>-Header, niemals Ihren Dateinamen oder die Textzeichenkette.
        </p>

        <div class="guide-cta">
          <strong>Möchten Sie clientseitige Verschlüsselung in Aktion sehen?</strong>
          <p>Prüfen Sie <a href="/">pqdock Transfer</a> in den DevTools oder testen Sie <a href="/encrypt">pqdock Encrypt</a> bei vollständig ausgeschaltetem WLAN.</p>
        </div>
      `,
  },

  'instant-phone-to-pc-transfer-qr-code': {
    title: 'Sofortiger Dateitransfer vom Smartphone zum PC per QR-Code | pqdock Ratgeber',
    html: `
        <p class="guide-crumb"><a href="/guides">← Alle Ratgeber</a></p>
        <h1>Sofortiger Dateitransfer vom Smartphone zum PC per QR-Code</h1>
        <p>
          Ein Foto oder eine PDF-Datei von einem iPhone auf einen Windows-PC oder von einem Android-Smartphone auf ein MacBook zu übertragen, ist noch immer erstaunlich umständlich. Apple AirDrop funktioniert nur im Apple-Ökosystem, Nearby Share und Quick Share kämpfen über Betriebssystemgrenzen hinweg, USB-Kabel liegen selten griffbereit (und sind oft reine Ladekabel), und das Warten auf iCloud oder Google Fotos für einen einzelnen Beleg kann mehrere Minuten dauern.
        </p>

        <h2>Warum Browser-QR-Transfers Kabel und Sync-Apps schlagen</h2>
        <p>
          Jede moderne Smartphone-Kamera liest QR-Codes von Haus aus, und jeder Desktop besitzt einen Webbrowser. Kombiniert man eine temporäre Browsersitzung mit einem QR-Kopplungslink, verschwindet fast jede Hürde beim plattformübergreifenden Dateitransfer:
        </p>
        <ul>
          <li><strong>Funktioniert mit jeder Betriebssystem-Kombination:</strong> iPhone zu Windows, Android zu macOS, iPad zu Linux oder Android zu Chromebook folgen alle exakt demselben Ablauf mit wenigen Tipps.</li>
          <li><strong>Kein gemeinsames WLAN erforderlich:</strong> Im Gegensatz zu lokalen LAN-Tools, die in Gästenetzen, Uni-WLANs mit AP-Isolation oder Firmen-VPNs scheitern, funktioniert ein verschlüsseltes Relay selbst dann, wenn Ihr Smartphone über 5G und Ihr PC über Büro-Ethernet verbunden ist.</li>
          <li><strong>Keine App-Installation nötig:</strong> Sie müssen weder Kollegen noch Kunden bitten, eine Desktop-Begleit-App zu installieren oder Bluetooth-Geräte zu koppeln.</li>
          <li><strong>Keine Tippfehler:</strong> Das Scannen des QR-Codes füllt den 6-stelligen Kopplungscode des Empfängers automatisch aus und verhindert Zahlendreher oder fehlerhafte Links.</li>
        </ul>

        <h2>Schritt für Schritt: Vom Smartphone zum PC in unter 15 Sekunden</h2>
        <ol>
          <li>Öffnen Sie <a href="/">pqdock.com</a> in einem beliebigen Browser auf Ihrem Windows-, Mac- oder Linux-Computer.</li>
          <li>Auf der Seite <strong>Empfangen</strong> zeigt Ihr Computer einen aktiven 6-stelligen Code und die Schaltfläche <strong>QR</strong> an. Klicken Sie auf <strong>QR</strong>.</li>
          <li>Richten Sie Ihre iPhone- oder Android-Kamera auf den QR-Code auf dem Monitor und tippen Sie auf das eingeblendete Link-Banner.</li>
          <li><a href="/">pqdock</a> öffnet sich auf Ihrem Smartphone, wobei der Empfangscode Ihres Computers bereits vorausgefüllt ist.</li>
          <li>Wählen Sie Ihre Fotos, Videos oder Dokumente (bis zu 2 GB) aus und tippen Sie auf <strong>Senden</strong>. Ihr Smartphone verschlüsselt die Dateien lokal mit den quantensicheren hybriden Schlüsseln (ML-KEM-768 + X25519) aus der Sitzung Ihres Computers.</li>
          <li>Klicken Sie auf Ihrem PC auf <strong>Annehmen &amp; laden</strong>. Die originale, unkomprimierte Datei wird direkt im Downloads-Ordner gespeichert, und die verschlüsselte Kopie auf dem Relay wird sofort gelöscht.</li>
        </ol>

        <h2>Die umgekehrte Richtung: Vom PC zum Smartphone</h2>
        <p>
          Der Ablauf funktioniert genauso umgekehrt, wenn Sie eine Bordkarte, eine MP3-Datei oder eine Designvorschau vom Desktop auf Ihr Smartphone senden möchten:
        </p>
        <ul>
          <li><strong>Option 1 (6-stelliger Code):</strong> Öffnen Sie <a href="/">pqdock.com</a> auf Ihrem Smartphone, lesen Sie den angezeigten 6-stelligen Empfangscode ab, geben Sie ihn im Bereich „Senden“ auf Ihrem PC ein und klicken Sie auf „Senden“.</li>
          <li><strong>Option 2 (Einmallink):</strong> Ziehen Sie Ihre Datei auf dem PC in das Feld und klicken Sie auf <strong>Link erstellen</strong>. Teilen Sie den erzeugten Zero-Knowledge-Link oder scannen Sie ihn, um den Download direkt auf Ihrem Smartphone zu öffnen.</li>
        </ul>

        <h2>Warum QR-Kopplung sicherer ist als ein Chat-Login-QR</h2>
        <p>
          Das Scannen eines QR-Codes zur Kopplung mit <a href="/">pqdock</a> unterscheidet sich grundlegend vom Scannen eines Login-QR-Codes für WhatsApp Web oder Telegram Web. Ein Chat-Login-QR berechtigt den Computer zum Zugriff auf Ihren gesamten Kontoverlauf und alle künftigen Nachrichten. Ein pqdock-QR-Code enthält lediglich eine kurzlebige Empfangsadresse (wie <code>pqdock.com/?to=085-007</code>), die nach wenigen Minuten abläuft und auf nichts zugreift außer auf die eine Datei, die Sie bewusst senden.
        </p>

        <h2>Tipps für schnellere mobile Übertragungen</h2>
        <ul>
          <li><strong>Display bei großen Videos wach halten:</strong> Mobile Browser pausieren Hintergrund-Tabs häufig, sobald sich der Bildschirm sperrt. Lassen Sie den Tab daher sichtbar, bis die Live-Anzeige mit MB und Mbps abgeschlossen ist.</li>
          <li><strong>Unter iOS „Original“ oder „Originalgröße“ wählen:</strong> Wenn iOS in der Dateiauswahl nach der Fotogröße fragt, achten Sie darauf, dass „Originalgröße“ ausgewählt ist, damit Apple HEIC- oder JPEG-Fotos nicht bereits vor der Übergabe an den Browser verkleinert.</li>
        </ul>

        <div class="guide-cta">
          <strong>Probieren Sie es direkt mit Ihrem Smartphone aus.</strong>
          <p>Öffnen Sie <a href="/">pqdock Transfer</a> auf Ihrem Computer, klicken Sie auf <strong>QR</strong> und scannen Sie den Code mit Ihrer Smartphone-Kamera.</p>
        </div>
      `,
  },
};
