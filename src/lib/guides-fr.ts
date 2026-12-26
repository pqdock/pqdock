import type { GuideTranslation } from '../guides';

export const GUIDES: Record<string, GuideTranslation> = {
  index: {
    title: 'Guides pqdock | Transfert de fichiers et chiffrement pratiques',
    html: `<h1>Guides de transfert de fichiers et de sécurité</h1>
        <p>
          Des guides pratiques et sans jargon pour transférer vos fichiers en toute sécurité entre téléphones, ordinateurs portables et postes partagés, sans exposer vos comptes ni sacrifier la qualité d'origine.
        </p>

        <div class="guides-list">
          <a class="guide-card" href="/guides/safe-file-transfer-public-computers">
            <h2>Transférer des fichiers en sécurité sur un ordinateur public ou en imprimerie (sans connexion)</h2>
            <p>Comment imprimer une carte d'embarquement, un CV ou un contrat signé dans un magasin de reprographie ou un hôtel sans saisir votre mot de passe Gmail ou WhatsApp sur une machine non fiable.</p>
          </a>

          <a class="guide-card" href="/guides/whatsapp-web-risks-shared-computers">
            <h2>Risques de WhatsApp Web sur les ordinateurs partagés et alternatives plus sûres</h2>
            <p>Pourquoi scanner un code QR WhatsApp Web juste pour déplacer un PDF expose des années de discussions privées, des jetons de session et des fichiers en cache, et quoi utiliser à la place.</p>
          </a>

          <a class="guide-card" href="/guides/what-is-zero-knowledge-encryption">
            <h2>Qu'est-ce que le chiffrement zéro connaissance et pourquoi est-ce essentiel ?</h2>
            <p>Une explication claire de l'architecture zéro connaissance, pourquoi le chiffrement côté serveur ne suffit pas, et comment vérifier qu'un service ne peut réellement pas lire vos fichiers.</p>
          </a>

          <a class="guide-card" href="/guides/post-quantum-cryptography-harvest-now-decrypt-later">
            <h2>Cryptographie post-quantique (PQC) : se protéger contre « Collecter maintenant, déchiffrer plus tard »</h2>
            <p>Pourquoi les documents sensibles à longue durée de vie ont besoin dès aujourd'hui d'un chiffrement résistant au quantique, et comment le mode hybride ML-KEM-768 + X25519 protège vos transferts face aux menaces actuelles et futures.</p>
          </a>

          <a class="guide-card" href="/guides/send-uncompressed-photos-design-files">
            <h2>Envoyer des photos et fichiers créatifs non compressés rapidement et en toute sécurité</h2>
            <p>Comment les messageries réduisent discrètement la résolution, suppriment les données EXIF et réencodent vos images, et comment transférer intactes vos archives RAW, PSD, Figma et vidéos jusqu'à 2 Go.</p>
          </a>

          <a class="guide-card" href="/guides/temporary-file-sharing-without-account">
            <h2>Partage temporaire de fichiers sans compte : les meilleurs cas d'usage</h2>
            <p>Quand les dossiers cloud permanents créent inutilement du désordre et des risques de confidentialité, et où les transferts éphémères à suppression automatique s'intègrent le mieux au quotidien.</p>
          </a>

          <a class="guide-card" href="/guides/client-side-vs-server-side-encryption">
            <h2>Chiffrement côté client (navigateur) vs côté serveur : différences clés</h2>
            <p>Ce qu'il advient de vos fichiers en transit et au repos selon chaque modèle, qui détient les clés de déchiffrement, et comment vérifier ce que votre navigateur envoie réellement.</p>
          </a>

          <a class="guide-card" href="/guides/instant-phone-to-pc-transfer-qr-code">
            <h2>Transfert instantané téléphone vers PC par code QR</h2>
            <p>La méthode multiplateforme la plus rapide pour déplacer des photos, scans et vidéos entre iPhone, Android, Windows et macOS sans câble, sans limitation AirDrop ni attente de synchronisation cloud.</p>
          </a>
        </div>`,
  },

  'safe-file-transfer-public-computers': {
    title: 'Transférer des fichiers en sécurité sur un ordinateur public ou en imprimerie | Guides pqdock',
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Transférer des fichiers en sécurité sur un ordinateur public ou en imprimerie (sans connexion)</h1>
        <p>
          Presque tout le monde a déjà connu ce moment gênant : vous devez imprimer une carte d'embarquement, un mémoire universitaire, un avis d'imposition ou un contrat signé dans un centre de reprographie, une bibliothèque ou le centre d'affaires d'un hôtel. Le fichier est sur votre téléphone, l'imprimante est branchée à un PC Windows partagé, et l'employé vous propose simplement « d'ouvrir votre boîte mail ou WhatsApp ». Faire cela est l'un des moyens les plus faciles de perdre le contrôle de vos comptes principaux.
        </p>

        <h2>Pourquoi se connecter à ses comptes personnels sur un PC partagé est risqué</h2>
        <p>
          Les ordinateurs partagés sont manipulés par des dizaines d'inconnus chaque semaine et font rarement l'objet d'audits de sécurité. Même lorsque le gérant est parfaitement honnête, un client précédent a pu brancher une clé USB infectée ou laisser une extension de navigateur malveillante.
        </p>
        <ul>
          <li><strong>Mots de passe enregistrés et cookies de session :</strong> les navigateurs sur les machines publiques proposent souvent d'enregistrer vos identifiants ou restent connectés si vous fermez l'onglet sans cliquer sur Déconnexion.</li>
          <li><strong>Exposition complète de votre compte pour un seul PDF :</strong> vous connecter à Gmail, iCloud ou Google Drive pour imprimer un document de deux pages expose temporairement tous vos e-mails, alertes bancaires, liens de réinitialisation de mot de passe et dossiers cloud.</li>
          <li><strong>Enregistreurs de frappe et capture d'écran :</strong> saisir le mot de passe de votre messagerie principale et vos codes de double authentification sur une machine que vous ne contrôlez pas expose vos identifiants à un vol qui perdure bien après votre départ.</li>
          <li><strong>Malwares sur clé USB :</strong> brancher votre clé USB personnelle sur l'ordinateur d'un magasin de reprographie est un vecteur classique de vers informatiques et de rançongiciels qui infectent ensuite votre ordinateur personnel.</li>
        </ul>

        <h2>La méthode sans compte grâce à un code à 6 chiffres</h2>
        <p>
          La règle la plus sûre sur un ordinateur public est simple : n'authentifiez jamais un compte personnel uniquement pour transférer un fichier. Considérez plutôt le poste public comme un récepteur temporaire non fiable et envoyez uniquement le fichier nécessaire via un transfert éphémère par code comme <a href="/">pqdock</a>.
        </p>
        <ol>
          <li>Sur l'ordinateur public ou de l'imprimerie, ouvrez une fenêtre de navigation privée et rendez-vous sur <a href="/">pqdock.com</a>.</li>
          <li>L'ordinateur public affiche automatiquement un code de réception temporaire à 6 chiffres (par exemple <code>215-345</code>) ainsi qu'un code QR. Aucune connexion ni inscription n'est requise.</li>
          <li>Sur votre propre téléphone, ouvrez <a href="/">pqdock.com</a> (ou scannez le code QR affiché à l'écran de l'ordinateur), sélectionnez uniquement le PDF ou l'image à imprimer, puis appuyez sur <strong>Envoyer</strong>.</li>
          <li>Votre téléphone chiffre le fichier localement en mode hybride ML-KEM-768 + X25519 avant tout envoi.</li>
          <li>Sur l'ordinateur public, cliquez sur <strong>Accepter et télécharger</strong>. Le fichier est déchiffré en mémoire, enregistré dans le dossier Téléchargements et immédiatement supprimé du stockage relais.</li>
        </ol>

        <h2>Étapes de nettoyage essentielles après l'impression</h2>
        <p>
          Le chiffrement de bout en bout protège votre fichier pendant le transfert et empêche vos comptes d'effleurer le PC public, mais une fois le document enregistré sur le disque dur de l'ordinateur partagé pour être imprimé, il y reste jusqu'à sa suppression. Avant de partir, prenez trente secondes pour tout nettoyer :
        </p>
        <ul>
          <li><strong>Supprimez définitivement le fichier téléchargé :</strong> sélectionnez votre PDF dans le dossier Téléchargements et appuyez sur <code>Maj + Suppr</code> sous Windows (ou videz la Corbeille sous macOS) afin qu'il ne reste pas dans la Corbeille.</li>
          <li><strong>Fermez complètement la fenêtre de navigation privée :</strong> fermer la session privée efface l'historique, les données en cache et le cookie de session temporaire de l'appareil.</li>
          <li><strong>Vérifiez la file d'attente d'impression :</strong> si l'imprimante s'est bloquée ou mise en pause, annulez votre tâche en attente pour éviter que le client suivant n'imprime accidentellement un second exemplaire de votre pièce d'identité ou de votre contrat.</li>
        </ul>

        <h2>Qu'en est-il des documents hautement confidentiels ?</h2>
        <p>
          Gardez un modèle de menace réaliste en tête. Même sans vous connecter à aucun compte, un ordinateur public réellement compromis équipé d'un logiciel malveillant d'enregistrement d'écran peut voir tout document non chiffré que vous ouvrez à l'écran pour l'imprimer. Pour les documents juridiques, médicaux ou d'entreprise très sensibles, évitez autant que possible les imprimeries publiques. Si vous devez stocker une copie chiffrée sur une clé USB partagée sans l'y ouvrir, utilisez d'abord l'outil 100 % hors ligne <a href="/encrypt">pqdock Chiffrer</a> sur votre propre appareil.
        </p>

        <div class="guide-cta">
          <strong>Besoin d'imprimer un fichier maintenant ?</strong>
          <p>Ouvrez <a href="/">pqdock Transférer</a> sur l'ordinateur, scannez le code QR avec votre téléphone et envoyez uniquement le fichier voulu, sans aucune connexion.</p>
        </div>`,
  },

  'whatsapp-web-risks-shared-computers': {
    title: 'Risques de WhatsApp Web sur les ordinateurs partagés et alternatives plus sûres | Guides pqdock',
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Risques de WhatsApp Web sur les ordinateurs partagés et alternatives plus sûres</h1>
        <p>
          S'envoyer un message sur WhatsApp est devenu un réflexe pour déplacer une photo, un reçu ou un PDF de son téléphone vers un ordinateur. Sur votre ordinateur personnel, cette habitude est simplement peu pratique et compresse les images. Sur un poste de bureau partagé, un PC de salle informatique universitaire, l'ordinateur d'un collègue ou celui d'une imprimerie, connecter WhatsApp Web introduit de sérieux risques pour votre vie privée, bien au-delà du seul fichier que vous souhaitiez transférer.
        </p>

        <h2>1. Des sessions d'appareils connectés persistantes</h2>
        <p>
          L'architecture multi-appareils de WhatsApp permet aux navigateurs associés de rester connectés de manière indépendante jusqu'à 14 jours, même si votre téléphone passe hors ligne. Si vous fermez simplement l'onglet du navigateur dans la précipitation au lieu d'ouvrir le menu et de cliquer sur <strong>Déconnexion</strong>, la personne suivante qui ouvrira <code>web.whatsapp.com</code> sur cet ordinateur tombera directement sur votre messagerie active.
        </p>

        <h2>2. Synchronisation locale de tout votre historique de discussions</h2>
        <p>
          Lorsque vous scannez le code QR de WhatsApp Web, le navigateur ne télécharge pas uniquement une pièce jointe. Il récupère et indexe votre historique récent de messages, les noms de vos contacts, les titres de groupes et les miniatures multimédias dans le stockage local IndexedDB du navigateur. Même si quelqu'un jette un simple coup d'œil par-dessus votre épaule pendant le chargement, vos discussions familiales privées, codes OTP, échanges professionnels et notifications entrantes s'affichent immédiatement à l'écran.
        </p>

        <h2>3. Extensions de navigateur et surveillance d'entreprise</h2>
        <p>
          Sur les ordinateurs professionnels administrés, les services informatiques déploient souvent des outils de surveillance des postes, des agents DLP ou des extensions de navigateur disposant d'un accès complet au contenu des pages. Sur les ordinateurs publics, des extensions malveillantes peuvent lire discrètement le contenu du DOM ou dérober les jetons de stockage local. Vous connecter à une messagerie personnelle place toutes vos conversations privées dans un environnement surveillé ou non fiable.
        </p>

        <h2>4. Compression d'images et limites de taille de fichiers</h2>
        <p>
          Au-delà de la sécurité, les messageries sont de mauvais outils de transfert de fichiers. À moins de penser systématiquement à envoyer chaque photo en tant que « Document », WhatsApp réduit fortement la résolution et réencode les fichiers JPEG. Pour les graphistes, les photographes, les étudiants remettant des PDF haute résolution ou les ingénieurs échangeant des archives, cette compression silencieuse crée des reprises inutiles.
        </p>

        <h2>Des alternatives plus sûres qui n'exposent jamais vos discussions</h2>
        <p>
          Pour déplacer proprement un fichier entre votre téléphone et un ordinateur, séparez le transfert de votre identité :
        </p>
        <ul>
          <li><strong>Transfert éphémère par code à 6 chiffres ou QR (<a href="/">pqdock</a>) :</strong> ouvrez <a href="/">pqdock.com</a> sur l'ordinateur, scannez le code QR ou saisissez le code à 6 chiffres depuis votre téléphone, et envoyez jusqu'à 2 Go en qualité d'origine. Aucun compte n'est lié, aucun message n'apparaît à l'écran et le paquet chiffré est supprimé du relais dès la fin du téléchargement.</li>
          <li><strong>Transfert local par câble :</strong> lorsque vous avez un câble USB sous la main sur un ordinateur de confiance, le transfert direct MTP ou le partage de fichiers évite totalement le réseau. Évitez en revanche les câbles sur les bornes de recharge publiques ou les PC de boutiques non fiables.</li>
          <li><strong>Archives chiffrées hors ligne (<a href="/encrypt">pqdock Chiffrer</a>) :</strong> si vous devez transporter des fichiers sensibles sur une clé USB entre plusieurs machines, chiffrez-les localement dans un fichier <code>.pqe</code> avant de les copier afin qu'une clé perdue ne révèle rien.</li>
        </ul>

        <h2>Vous avez déjà connecté WhatsApp Web sur un PC partagé ?</h2>
        <p>
          Si vous avez récemment utilisé WhatsApp Web sur un autre ordinateur et n'êtes pas certain de vous être déconnecté, ouvrez WhatsApp sur votre téléphone, allez dans <strong>Paramètres → Appareils connectés</strong>, vérifiez chaque session de navigateur active et appuyez sur <strong>Déconnexion</strong> pour tout appareil que vous ne reconnaissez pas ou devant lequel vous ne vous trouvez plus.
        </p>

        <div class="guide-cta">
          <strong>Arrêtez de vous envoyer vos fichiers par messagerie.</strong>
          <p>Utilisez <a href="/">pqdock</a> pour transférer des fichiers non compressés jusqu'à 2 Go entre téléphone et PC avec un code temporaire à 6 chiffres, sans jamais exposer vos discussions.</p>
        </div>`,
  },

  'what-is-zero-knowledge-encryption': {
    title: "Qu'est-ce que le chiffrement zéro connaissance et pourquoi est-ce essentiel ? | Guides pqdock",
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Qu'est-ce que le chiffrement zéro connaissance et pourquoi est-ce essentiel ?</h1>
        <p>
          Presque tous les sites de stockage cloud et de partage de fichiers mettent en avant un « chiffrement de niveau bancaire ». En pratique, cette formule désigne généralement le protocole HTTPS en transit et le chiffrement des disques sur les serveurs du fournisseur, où ce dernier détient les clés de déchiffrement. Le chiffrement zéro connaissance change fondamentalement cette relation : le serveur relaie ou stocke des données chiffrées, mais ne dispose mathématiquement pas de la clé nécessaire pour les déchiffrer.
        </p>

        <h2>Zéro connaissance vs services « chiffrés » classiques</h2>
        <p>
          Sur un site de partage de fichiers classique, votre navigateur envoie votre fichier brut via TLS. Le serveur déchiffre le flux HTTPS, analyse ou inspecte le fichier, le stocke sur disque et le rechiffre avec la clé principale du fournisseur. Cela protège contre un inconnu espionnant un réseau Wi-Fi, mais ne protège pas vos fichiers contre :
        </p>
        <ul>
          <li><strong>Les compromissions de serveurs :</strong> si un attaquant compromet le compartiment de stockage ou les clés API du fournisseur, il peut déchiffrer tous les documents stockés.</li>
          <li><strong>Les accès internes ou erreurs de configuration :</strong> des employés, des prestataires ou des journaux applicatifs mal configurés peuvent exposer accidentellement des noms de fichiers et des contenus en clair.</li>
          <li><strong>L'analyse automatisée et l'exploitation des données :</strong> les fournisseurs qui possèdent les clés de déchiffrement peuvent indexer les noms de fichiers, générer des aperçus ou transmettre les documents envoyés à des services tiers.</li>
          <li><strong>Les réquisitions judiciaires ou demandes de tiers étendues :</strong> lorsqu'un serveur détient vos clés, il peut être contraint de remettre des fichiers lisibles.</li>
        </ul>

        <h2>À quoi ressemble un véritable transfert de fichiers zéro connaissance</h2>
        <p>
          Dans un système zéro connaissance, le chiffrement a lieu sur l'appareil de l'expéditeur <em>avant</em> qu'un seul octet ne quitte le navigateur, et le déchiffrement s'effectue strictement sur l'appareil du destinataire. Sur <a href="/">pqdock</a>, cela repose sur trois couches concrètes :
        </p>
        <ol>
          <li><strong>Clés de réception éphémères :</strong> l'appareil destinataire génère en mémoire une nouvelle paire de clés <code>ML-KEM-768 + X25519</code>. Seule la clé publique est enregistrée sous un code éphémère à 6 chiffres ; la clé privée ne quitte jamais le navigateur.</li>
          <li><strong>Métadonnées chiffrées :</strong> les noms de fichiers et les types MIME sont chiffrés à l'intérieur de <a href="/post-quantum">l'en-tête PQE1</a> avec les données du fichier. Même si quelqu'un inspecte le compartiment de stockage, il ne voit qu'un identifiant d'objet aléatoire et des octets chiffrés, jamais <code>passport-scan.pdf</code> ni <code>q4-salaries.xlsx</code>.</li>
          <li><strong>Blocs authentifiés :</strong> chaque bloc de 4 Mio est scellé avec AES-256-GCM et lié à son numéro de séquence ainsi qu'à l'indicateur de dernier bloc, de sorte qu'un relais malveillant ne peut ni réordonner, ni modifier, ni tronquer le transfert sans provoquer un échec immédiat du déchiffrement.</li>
        </ol>

        <h2>Comment vérifier vous-même les promesses zéro connaissance</h2>
        <p>
          Les arguments marketing ne coûtent rien ; seule la vérification compte. Lorsqu'un outil web revendique un chiffrement zéro connaissance, contrôlez trois points :
        </p>
        <ul>
          <li><strong>Code open source :</strong> des auditeurs indépendants peuvent-ils examiner à la fois la cryptographie côté client et le code du serveur ? Vous pouvez inspecter chaque ligne de pqdock sur GitHub sous licence AGPL-3.0.</li>
          <li><strong>Onglet Réseau du navigateur :</strong> ouvrez DevTools → Réseau pendant un envoi. La charge utile téléversée doit commencer par un en-tête d'enveloppe chiffrée (tel que <code>PQE1</code>) et ne contenir aucun nom de fichier en clair ni aucune chaîne lisible.</li>
          <li><strong>Codes de vérification courts (SAS) :</strong> comparer l'empreinte à 8 caractères affichée sur les deux appareils confirme que le serveur relais n'a pas substitué la clé publique du destinataire lors de l'échange de clés.</li>
        </ul>

        <h2>Où le zéro connaissance est-il le plus utile ?</h2>
        <p>
          Le transfert zéro connaissance ne demande aucun effort supplémentaire aux utilisateurs. Que vous envoyiez des pièces d'identité, des documents fiscaux, du code source ou des photos de famille, chiffrer dans le navigateur avant l'envoi garantit la confidentialité par architecture plutôt que sur simple promesse. Pour un archivage local sans aucune requête réseau, vous pouvez également utiliser <a href="/encrypt">pqdock Chiffrer</a> hors ligne.
        </p>

        <div class="guide-cta">
          <strong>Essayez le transfert zéro connaissance en quelques secondes.</strong>
          <p>Déposez un fichier sur <a href="/">pqdock.com</a> et envoyez jusqu'à 2 Go avec noms de fichiers chiffrés et suppression automatique après téléchargement.</p>
        </div>`,
  },

  'post-quantum-cryptography-harvest-now-decrypt-later': {
    title: 'Cryptographie post-quantique : Collecter maintenant, déchiffrer plus tard | Guides pqdock',
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Cryptographie post-quantique (PQC) : se protéger contre « Collecter maintenant, déchiffrer plus tard »</h1>
        <p>
          Une idée reçue courante sur l'informatique quantique consiste à croire que l'on peut attendre l'arrivée d'un ordinateur quantique cryptographiquement pertinent avant de moderniser le chiffrement. Pour un message instantané sans importance, peut-être. Pour des contrats juridiques, des dossiers médicaux, de la propriété intellectuelle, des copies de pièces d'identité ou des clés privées devant rester confidentiels pendant dix ou vingt ans, attendre, c'est déjà agir trop tard.
        </p>

        <h2>Qu'est-ce que l'attaque « Collecter maintenant, déchiffrer plus tard » ?</h2>
        <p>
          « Collecter maintenant, déchiffrer plus tard » (Harvest Now, Decrypt Later, ou HNDL) est une stratégie d'interception passive : des adversaires disposant d'importants moyens enregistrent dès aujourd'hui le trafic réseau chiffré et l'archivent sur du stockage froid à faible coût. Les algorithmes à clé publique actuels, comme RSA et Diffie-Hellman sur courbes elliptiques (X25519, P-256), reposent sur des problèmes mathématiques impossibles à résoudre en des milliards d'années pour un ordinateur classique, mais un ordinateur quantique suffisamment grand et tolérant aux fautes exécutant l'algorithme de Shor pourrait les casser en quelques heures.
        </p>
        <p>
          Dès que cette capacité existera, tout trafic archivé protégé uniquement par un échange de clés classique deviendra lisible rétroactivement. À l'inverse, le chiffrement symétrique comme <strong>AES-256-GCM</strong> conserve 128 bits de sécurité effective même face à l'algorithme de recherche quantique de Grover, ce qui fait de l'étape <em>d'échange de clés</em> le maillon faible le plus urgent.
        </p>

        <h2>Comment la norme NIST FIPS 203 (ML-KEM-768) sécurise l'échange de clés</h2>
        <p>
          À l'issue d'un processus mondial de normalisation de huit ans, le NIST a finalisé <strong>ML-KEM</strong> (Module-Lattice-Based Key-Encapsulation Mechanism, anciennement CRYSTALS-Kyber) sous la norme FIPS 203. Au lieu de la factorisation d'entiers ou des logarithmes discrets, ML-KEM repose sur la difficulté de résoudre des systèmes linéaires bruités sur des réseaux euclidiens structurés, un problème considéré comme résistant à la fois aux supercalculateurs classiques et aux algorithmes quantiques.
        </p>

        <h2>Pourquoi le chiffrement hybride (ML-KEM-768 + X25519) est la bonne pratique</h2>
        <p>
          Les ingénieurs en sécurité remplacent rarement du jour au lendemain une primitive classique éprouvée. Les principaux navigateurs, protocoles de messagerie et <a href="/post-quantum">la spécification PQE1 de pqdock</a> combinent plutôt les deux approches dans un <strong>échange de clés hybride</strong> :
        </p>
        <ul>
          <li><strong>ML-KEM-768 (post-quantique) :</strong> encapsule un secret partagé résistant au déchiffrement quantique futur.</li>
          <li><strong>X25519 (classique) :</strong> réalise un échange Diffie-Hellman sur courbe elliptique éprouvé et reconnu sur Internet depuis plus d'une décennie.</li>
          <li><strong>Combinaison de clés HKDF-SHA-256 :</strong> combine les deux secrets partagés avec une empreinte SHA-256 de la transcription et un sel aléatoire neuf pour dériver une unique clé AES-GCM de 256 bits.</li>
        </ul>
        <p>
          Pour casser une session hybride, un attaquant doit briser simultanément <em>à la fois</em> ML-KEM-768 et X25519. Si un futur ordinateur quantique casse X25519, ML-KEM-768 continue de protéger l'échange. Si une faille classique inattendue venait à être découverte dans ML-KEM, X25519 reste intact.
        </p>

        <h2>Aucune perte de performance dans votre navigateur</h2>
        <p>
          Contrairement aux anciens candidats post-quantiques qui exigeaient des clés de plusieurs mégaoctets, les clés publiques ML-KEM-768 ne pèsent que 1 184 octets et les textes chiffrés 1 088 octets. La génération des clés et l'encapsulation s'exécutent en moins de 3 millisecondes directement en JavaScript/WebCrypto, tandis que le chiffrement des données du fichier tourne à la vitesse matérielle native d'AES-256-GCM.
        </p>
        <p>
          Vous bénéficiez ainsi automatiquement d'une protection résistante au quantique sur chaque <a href="/">transfert pqdock</a> et sur chaque archive hors ligne protégée par paire de clés créée avec <a href="/encrypt">pqdock Chiffrer</a>, sans délai perceptible.
        </p>

        <div class="guide-cta">
          <strong>Protégez dès aujourd'hui vos fichiers sensibles pour l'avenir.</strong>
          <p>Consultez la <a href="/post-quantum">spécification PQE1</a> complète ou verrouillez vos fichiers hors ligne avec ML-KEM-768 + X25519 dans <a href="/encrypt">pqdock Chiffrer</a>.</p>
        </div>`,
  },

  'send-uncompressed-photos-design-files': {
    title: 'Envoyer des photos et fichiers créatifs non compressés rapidement et en toute sécurité | Guides pqdock',
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Envoyer des photos et fichiers créatifs non compressés rapidement et en toute sécurité</h1>
        <p>
          Les photographes, graphistes et monteurs vidéo vivent la même frustration chaque semaine : vous passez des heures à étalonner une série de clichés RAW, à exporter un PDF CMJN prêt pour l'impression ou à effectuer le rendu d'un clip 4K ProRes, et l'on vous demande de l'envoyer par messagerie. Dès qu'une photo transite par une application de chat standard, le fichier d'origine est silencieusement détruit et remplacé par une copie plus petite et de moindre qualité.
        </p>

        <h2>Ce que les applications de messagerie font réellement à vos médias</h2>
        <p>
          Les messageries grand public sont conçues pour afficher rapidement des miniatures sur des connexions mobiles faibles, pas pour préserver une qualité de master. Même lorsqu'une application propose une option « HD », elle réencode presque toujours votre image ou votre vidéo.
        </p>
        <ul>
          <li><strong>Réduction de la résolution :</strong> les clichés haute définition de smartphones et les exports photo de plus de 40 Mpx sont couramment redimensionnés à 1 600 px ou 2 048 px sur le côté long, détruisant les détails fins pour l'impression.</li>
          <li><strong>Recompression JPEG et H.264 agressive :</strong> recompresser une image introduit des artefacts de blocs dans les dégradés, les carnations et la typographie, et accumule des pertes à chaque transfert successif.</li>
          <li><strong>Perte du profil colorimétrique et de la profondeur de bits :</strong> les fichiers à large gamut Display P3, Adobe RGB ainsi que les TIFF ou PNG 16 bits sont couramment aplatis en sRGB 8 bits, provoquant des dérives de couleurs visibles dans Photoshop ou chez l'imprimeur.</li>
          <li><strong>Suppression des métadonnées EXIF et de prise de vue :</strong> la vitesse d'obturation, les informations d'objectif, les mentions de copyright et les données de calibration sont supprimées lors du transcodage.</li>
          <li><strong>Limites strictes de pièces jointes :</strong> les serveurs de messagerie rejettent encore les pièces jointes dépassant 20 à 25 Mo, tandis que la plupart des messageries bloquent purement et simplement les archives PSD, AI, Blender ou ZIP de plusieurs centaines de mégaoctets.</li>
        </ul>

        <h2>Une livraison bit à bit jusqu'à 2 Go</h2>
        <p>
          Parce que <a href="/">pqdock</a> chiffre votre fichier sous forme d'octets binaires bruts dans votre navigateur avant tout envoi, le serveur relais n'inspecte, ne crée jamais de miniature et ne transcode jamais vos médias. Ce que sélectionne l'expéditeur est identique octet par octet à ce qu'enregistre le destinataire, vérifié par les balises d'authentification AES-256-GCM sur chaque bloc chiffré.
        </p>
        <p>
          Cela garantit zéro recompression et zéro altération des métadonnées pour tous les formats utilisés par les équipes créatives :
        </p>
        <ul>
          <li><strong>Fichiers RAW et images non compressées :</strong> les fichiers DNG, CR3, NEF, ARW, HEIC, PNG 16 bits et TIFF arrivent avec leurs pixels d'origine, leurs balises EXIF et leurs profils colorimétriques ICC parfaitement intacts.</li>
          <li><strong>Fichiers sources de design et de mise en page :</strong> les fichiers PSD, AI, INDD, FIG, Sketch et PDF CMJN prêts à imprimer se transfèrent proprement sans polices cassées ni calques aplatis.</li>
          <li><strong>Clips vidéo 4K et pistes audio :</strong> les fichiers MOV, MP4, WAV et FLAC jusqu'à 2,00 Go circulent directement sans réduction de débit binaire.</li>
        </ul>

        <h2>Gérer sereinement les transferts de médias volumineux</h2>
        <p>
          Transférer via un navigateur des dossiers créatifs très lourds ou des clips 4K exige une gestion intelligente de la mémoire pour éviter que l'onglet ne plante. Sur <a href="/">pqdock</a>, les fichiers jusqu'à 150 Mo sont chiffrés directement en mémoire vive pour une vitesse maximale, tandis que les fichiers de 150 Mo à 2 Go basculent automatiquement sur un traitement en flux par blocs via OPFS (Origin Private File System).
        </p>
        <ol>
          <li><strong>Regroupez les shootings multi-fichiers dans une seule archive :</strong> si vous envoyez 80 photos RAW ou un dossier InDesign assemblé avec polices et liens, compressez-les d'abord en ZIP (en mode Stockage sans compression si la vitesse prime) ou déposez directement plusieurs fichiers dans pqdock pour les regrouper automatiquement.</li>
          <li><strong>Prévoyez assez d'espace disque libre pour les fichiers de 1 Go et plus :</strong> lors du chiffrement ou du déchiffrement de fichiers de plus de 150 Mo via OPFS, gardez environ deux fois la taille du fichier en espace disque libre afin que le navigateur dispose de place pour les blocs chiffrés temporaires.</li>
          <li><strong>Utilisez une connexion stable pour les fichiers lourds :</strong> gardez l'onglet du navigateur ouvert jusqu'à ce que la barre de progression atteigne 100 %, puis partagez le code à 6 chiffres ou le lien à usage unique zéro connaissance avec votre client ou collaborateur.</li>
        </ol>

        <h2>Protéger les travaux clients confidentiels</h2>
        <p>
          Les livrables créatifs contiennent souvent des rendus de produits non annoncés, des campagnes sous embargo ou des photos d'événements privés. Téléverser ces fichiers sur des liens cloud permanents laisse des copies accessibles indéfiniment sur des disques partagés où d'anciens liens circulent encore des mois plus tard. Avec pqdock, les fichiers chiffrés sont supprimés du stockage relais dès leur téléchargement (ou automatiquement au bout d'une heure). Si vous devez archiver une livraison client à long terme sur un disque externe ou un stockage cloud, vous pouvez d'abord la verrouiller hors ligne avec <a href="/encrypt">pqdock Chiffrer</a>.
        </p>

        <div class="guide-cta">
          <strong>Vous envoyez des fichiers haute résolution aujourd'hui ?</strong>
          <p>Déposez vos photos RAW, fichiers PSD ou vidéos 4K jusqu'à 2 Go dans <a href="/">pqdock Transférer</a> pour une livraison bit à bit sans aucune compression.</p>
        </div>`,
  },

  'temporary-file-sharing-without-account': {
    title: "Partage temporaire de fichiers sans compte : les meilleurs cas d'usage | Guides pqdock",
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Partage temporaire de fichiers sans compte : les meilleurs cas d'usage</h1>
        <p>
          La plupart des gens utilisent leur stockage cloud comme un presse-papiers universel. Besoin de déplacer un scan de passeport vers un ordinateur portable, de remettre une présentation à un collègue ou d'envoyer un installeur sur une machine de test ? Le réflexe habituel consiste à l'importer dans Google Drive, Dropbox ou OneDrive, d'activer « Tous les utilisateurs disposant du lien peuvent consulter », et de se promettre de le supprimer plus tard. Presque personne ne pense jamais à revenir le supprimer.
        </p>

        <h2>Le coût caché des liens cloud permanents</h2>
        <p>
          Les disques cloud sont conçus pour le stockage à long terme et la collaboration d'équipe, pas pour des échanges ponctuels rapides. Les utiliser pour des transferts temporaires crée trois problèmes facilement évitables :
        </p>
        <ul>
          <li><strong>Autorisations d'accès oubliées :</strong> un lien partagé une fois dans une discussion ou un fil d'e-mails peut rester accessible publiquement pendant des années, bien après la fin du projet ou le départ du destinataire.</li>
          <li><strong>Saturation de l'espace de stockage :</strong> d'anciens exports vidéo, des journaux de diagnostic et des archives ZIP en double remplissent silencieusement vos abonnements cloud payants.</li>
          <li><strong>Friction liée aux comptes pour le destinataire :</strong> de nombreux services cloud obligent les destinataires à se connecter, demander l'accès ou contourner des restrictions de domaine d'entreprise avant de pouvoir télécharger un simple fichier.</li>
        </ul>

        <h2>Quand le transfert éphémère sans compte est le bon outil</h2>
        <p>
          Les outils de transfert temporaire comme <a href="/">pqdock</a> répondent au besoin exactement inverse : déplacer un fichier d'un point A à un point B rapidement, le chiffrer de bout en bout et s'assurer que rien ne subsiste ensuite. Voici les situations du quotidien où le partage éphémère est le plus adapté :
        </p>

        <h3>1. Pièces d'identité et justificatifs financiers ponctuels</h3>
        <p>
          Les comptables, propriétaires, équipes RH et agences de visa demandent régulièrement des avis d'imposition, relevés bancaires ou scans de pièces d'identité. Envoyer ces documents en pièce jointe d'un e-mail laisse des copies permanentes non chiffrées dans votre dossier Envoyés et dans la boîte de réception du destinataire pour toujours. Les transmettre via un code à 6 chiffres ou un lien à usage unique garantit que le paquet chiffré sur le relais est effacé dès son téléchargement, ou expire automatiquement après 1 heure.
        </p>

        <h3>2. Transferts entre vos propres appareils</h3>
        <p>
          Déplacer un fichier d'un iPhone vers un PC professionnel Windows, ou d'une machine de test Linux vers un Mac personnel, ne devrait pas exiger l'installation d'un client de synchronisation ni la connexion à un compte Apple ou Google personnel sur un ordinateur d'entreprise. Ouvrez <a href="/">pqdock</a> sur les deux écrans, scannez le code QR ou saisissez le code à 6 chiffres, et le fichier arrive en quelques secondes.
        </p>

        <h3>3. Journaux de développement, configurations et artefacts de build</h3>
        <p>
          Les développeurs doivent souvent transmettre à un collègue un modèle de fichier <code>.env</code> local, un vidage mémoire, un jeu de données de test ou un paquet APK mobile. Coller des secrets dans Slack ou les déposer sur un dossier partagé laisse des jetons sensibles indexés dans l'historique de messagerie de l'entreprise. Un transfert zéro connaissance à suppression automatique garde les secrets temporaires hors des journaux persistants.
        </p>

        <h3>4. Échanges avec des clients et prestataires externes</h3>
        <p>
          Lorsque vous travaillez avec des imprimeries, freelances ou sous-traitants externes, les liens SharePoint ou Drive d'entreprise échouent souvent à cause des règles de partage externe. Créer un lien chiffré à usage unique sur <a href="/">pqdock</a> (où la clé de déchiffrement reste strictement dans le <code>#fragment</code> de l'URL et n'atteint jamais le serveur) permet à n'importe quel destinataire de télécharger le fichier dans tout navigateur moderne, sans créer de compte.
        </p>

        <h3>5. Supports de cours, ateliers et conférences</h3>
        <p>
          Vous présentez sur le vidéoprojecteur d'une salle de conférence ou le PC d'un laboratoire ? Plutôt que de vous connecter à votre compte cloud devant toute l'assistance, affichez le code de réception sur l'ordinateur du pupitre et envoyez vos diapositives depuis votre téléphone ou votre portable juste avant d'intervenir.
        </p>

        <h2>Quand privilégier tout de même le stockage permanent</h2>
        <p>
          Soyez lucide sur ce pour quoi le partage temporaire n'est pas conçu. Les transferts éphémères ne sont ni des sauvegardes, ni des dossiers versionnés, ni des portails de téléchargement disponibles plusieurs semaines pour des centaines de destinataires. Si vous devez stocker un fichier sensible durablement sur un cloud ou un disque externe tout en préservant sa confidentialité, chiffrez-le d'abord localement avec <a href="/encrypt">pqdock Chiffrer</a> (qui fonctionne 100 % hors ligne dans votre navigateur), puis importez le fichier <code>.pqe</code> obtenu dans votre espace cloud habituel.
        </p>

        <div class="guide-cta">
          <strong>Gardez votre espace cloud propre.</strong>
          <p>Utilisez <a href="/">pqdock Transférer</a> pour des échanges rapides à suppression automatique jusqu'à 2 Go, sans aucun compte.</p>
        </div>`,
  },

  'client-side-vs-server-side-encryption': {
    title: 'Chiffrement côté client (navigateur) vs côté serveur : différences clés | Guides pqdock',
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Chiffrement côté client (navigateur) vs côté serveur : différences clés</h1>
        <p>
          Presque tous les sites modernes de partage de fichiers affichent « chiffrement AES-256 » sur leur page d'accueil. Cette mention paraît rassurante jusqu'à ce que vous posiez la seule question qui définit réellement votre confidentialité : <strong>où le chiffrement a-t-il lieu, et qui contrôle la clé de déchiffrement ?</strong> La différence entre chiffrement côté serveur et chiffrement côté client, c'est la différence entre verrouiller une maison en laissant un double des clés au propriétaire et garder l'unique clé dans votre propre poche.
        </p>

        <h2>Comment fonctionne le chiffrement côté serveur</h2>
        <p>
          Dans une architecture classique côté serveur (utilisée par la plupart des fournisseurs d'e-mails, services cloud et sites de transfert de gros fichiers grand public), votre fichier circule dans un tunnel HTTPS/TLS jusqu'aux serveurs du fournisseur. Une fois arrivé, le serveur déchiffre le flux HTTPS, conserve votre fichier en clair en mémoire, l'analyse éventuellement pour générer des miniatures ou l'indexer, puis le chiffre avec la propre clé de stockage du fournisseur avant de l'écrire sur disque.
        </p>
        <ul>
          <li><strong>Ce contre quoi il protège :</strong> l'écoute passive sur un réseau Wi-Fi pendant le téléversement, ou le vol physique d'un disque dur dans un centre de données.</li>
          <li><strong>Ce contre quoi il ne protège pas :</strong> les identifiants serveur compromis, les politiques de stockage cloud mal configurées, les administrateurs malveillants, l'analyse automatisée du contenu ou les réquisitions judiciaires exigeant vos fichiers auprès du fournisseur.</li>
          <li><strong>Détention des clés :</strong> le prestataire génère, stocke et gère les clés de déchiffrement. Puisque le serveur peut déchiffrer votre fichier chaque fois qu'un utilisateur clique sur Télécharger, il peut aussi le déchiffrer sans votre intervention.</li>
        </ul>

        <h2>Comment fonctionne le chiffrement côté client (navigateur)</h2>
        <p>
          Avec le chiffrement côté client, votre navigateur effectue les opérations cryptographiques localement grâce à JavaScript, WebAssembly et la Web Crypto API intégrée au navigateur, <em>avant</em> qu'un seul octet du fichier ne touche le réseau.
        </p>
        <ul>
          <li><strong>Le contenu en clair ne quitte jamais votre appareil :</strong> le nom du fichier, le type MIME et le contenu sont empaquetés et chiffrés en données opaques localement dans l'onglet de votre navigateur.</li>
          <li><strong>Zéro détention de clé sur le serveur :</strong> dans <a href="/">pqdock</a>, la clé privée du destinataire (ML-KEM-768 + X25519) vit uniquement dans la mémoire du navigateur du destinataire. Pour les liens de partage à usage unique, la clé symétrique reste strictement dans le <code>#fragment</code> de l'URL, que les navigateurs n'envoient jamais dans les requêtes HTTP.</li>
          <li><strong>Modèle de relais non fiable :</strong> même si quelqu'un copiait l'intégralité de la base de données du relais et du compartiment de stockage d'objets, il n'obtiendrait que des données chiffrées authentifiées impossibles à déchiffrer sans la clé éphémère détenue par les appareils finaux.</li>
        </ul>

        <h2>Comparaison côte à côte</h2>
        <ul>
          <li><strong>Lieu d'exécution du chiffrement :</strong> côté serveur, il s'exécute sur les serveurs cloud du fournisseur ; côté client, il s'exécute dans votre propre navigateur avant l'envoi.</li>
          <li><strong>Le fournisseur peut-il lire les noms de fichiers ou prévisualiser les images ?</strong> Côté serveur : oui. Côté client (comme pqdock) : non, les noms de fichiers et contenus sont chiffrés dans la charge utile.</li>
          <li><strong>Le fournisseur peut-il récupérer un mot de passe perdu ou une clé expirée ?</strong> Côté serveur : généralement oui. Côté client : non, car le fournisseur n'a jamais détenu la clé.</li>
          <li><strong>Impact d'une fuite serveur :</strong> une compromission côté serveur peut exposer des fichiers lisibles si les clés du serveur sont volées ; une compromission côté client n'expose que des blocs chiffrés.</li>
        </ul>

        <h2>Limites honnêtes de la cryptographie dans le navigateur</h2>
        <p>
          Le chiffrement côté client dans le navigateur est nettement plus solide que le chiffrement côté serveur, mais il n'est pas magique. Une conception de sécurité responsable reste transparente sur ses limites :
        </p>
        <ul>
          <li><strong>Confiance dans la distribution du code :</strong> dans toute application web, votre navigateur télécharge le code JavaScript depuis le serveur à chaque chargement de page. Si un serveur malveillant servait du code altéré, il pourrait voler des clés. C'est pourquoi <a href="https://github.com/pqdock/pqdock" target="_blank" rel="noopener noreferrer">pqdock est 100 % open source sous licence AGPL-3.0</a>, prend en charge l'auto-hébergement et propose une page <a href="/encrypt">Chiffrer</a> entièrement hors ligne verrouillée par une politique de sécurité de contenu stricte <code>connect-src 'none'</code>.</li>
          <li><strong>La sécurité du poste reste primordiale :</strong> si l'ordinateur ou le téléphone lui-même est infecté par un logiciel malveillant ou une extension de navigateur malicieuse, aucun protocole de chiffrement ne peut protéger un fichier en clair une fois que vous l'ouvrez sur cet appareil.</li>
        </ul>

        <h2>Comment vérifier vous-même le chiffrement côté client</h2>
        <p>
          Vous n'avez jamais besoin de croire un site web sur parole. Ouvrez les DevTools de votre navigateur (<code>F12</code>), passez dans l'onglet <strong>Réseau</strong> et envoyez un petit fichier texte brut contenant un mot unique comme <code>VERIFY_TEST_123</code>. Inspectez la charge utile sortante : sur un véritable service chiffré côté client comme <a href="/">pqdock</a>, vous ne verrez que des octets chiffrés aléatoires commençant par l'en-tête <code>PQE1</code>, jamais le nom de votre fichier ni votre texte.
        </p>

        <div class="guide-cta">
          <strong>Envie de voir le chiffrement côté client en action ?</strong>
          <p>Inspectez <a href="/">pqdock Transférer</a> dans les DevTools ou testez <a href="/encrypt">pqdock Chiffrer</a> avec le Wi-Fi complètement désactivé.</p>
        </div>`,
  },

  'instant-phone-to-pc-transfer-qr-code': {
    title: 'Transfert instantané téléphone vers PC par code QR | Guides pqdock',
    html: `<p class="guide-crumb"><a href="/guides">← Tous les guides</a></p>
        <h1>Transfert instantané téléphone vers PC par code QR</h1>
        <p>
          Déplacer une photo ou un PDF d'un iPhone vers un PC Windows, ou d'un téléphone Android vers un MacBook, reste étonnamment pénible. Apple AirDrop ne fonctionne qu'au sein de l'écosystème Apple, Partage à proximité et Quick Share peinent entre systèmes d'exploitation différents, les câbles USB sont rarement à portée de main (et servent souvent uniquement à la charge), et attendre qu'iCloud ou Google Photos synchronise un simple reçu peut prendre plusieurs minutes.
        </p>

        <h2>Pourquoi les transferts QR par navigateur surpassent les câbles et les applications de synchronisation</h2>
        <p>
          Tous les téléphones récents lisent nativement les codes QR avec leur appareil photo, et tous les ordinateurs disposent d'un navigateur web. Associer une session de navigateur temporaire à un lien d'appairage QR supprime presque tous les points de friction des transferts multiplateformes :
        </p>
        <ul>
          <li><strong>Fonctionne entre tous les systèmes :</strong> iPhone vers Windows, Android vers macOS, iPad vers Linux ou Android vers Chromebook suivent exactement le même parcours en trois gestes.</li>
          <li><strong>Pas besoin du même réseau Wi-Fi :</strong> contrairement aux outils de partage en réseau local qui échouent sur les Wi-Fi invités, les réseaux universitaires avec isolation des clients ou les VPN d'entreprise, un relais chiffré fonctionne même si votre téléphone est en 5G et votre PC en Ethernet au bureau.</li>
          <li><strong>Aucune application à installer :</strong> vous n'avez pas à demander à un collègue ou un client d'installer un utilitaire sur son poste ni d'appairer des appareils Bluetooth.</li>
          <li><strong>Aucune erreur de saisie :</strong> scanner le code QR préremplit automatiquement le code d'appairage à 6 chiffres du destinataire, éliminant toute faute de frappe.</li>
        </ul>

        <h2>Pas à pas : du téléphone au PC en moins de 15 secondes</h2>
        <ol>
          <li>Ouvrez <a href="/">pqdock.com</a> dans n'importe quel navigateur sur votre ordinateur Windows, Mac ou Linux.</li>
          <li>Dans le panneau <strong>Recevoir</strong>, votre ordinateur affiche un code actif à 6 chiffres et un bouton <strong>Afficher le QR</strong>. Cliquez sur <strong>Afficher le QR</strong>.</li>
          <li>Pointez l'appareil photo de votre iPhone ou Android vers le code QR sur votre écran et appuyez sur la bannière de lien.</li>
          <li><a href="/">pqdock</a> s'ouvre sur votre téléphone avec le code de réception de votre ordinateur déjà saisi.</li>
          <li>Sélectionnez vos photos, vidéos ou documents (jusqu'à 2 Go) et appuyez sur <strong>Envoyer</strong>. Votre téléphone chiffre localement les fichiers à l'aide des clés post-quantiques hybrides ML-KEM-768 + X25519 récupérées depuis la session de votre ordinateur.</li>
          <li>Cliquez sur <strong>Accepter et télécharger</strong> sur votre PC. Le fichier d'origine non compressé s'enregistre directement dans Téléchargements, et la copie chiffrée sur le relais est supprimée immédiatement.</li>
        </ol>

        <h2>Dans l'autre sens : du PC au téléphone</h2>
        <p>
          Le principe fonctionne exactement de la même manière en sens inverse lorsque vous voulez envoyer une carte d'embarquement, un fichier MP3 ou un aperçu de maquette de votre ordinateur vers votre téléphone :
        </p>
        <ul>
          <li><strong>Option 1 (code à 6 chiffres) :</strong> ouvrez <a href="/">pqdock.com</a> sur votre téléphone, lisez le code à 6 chiffres affiché dans Recevoir, saisissez-le dans le panneau Envoyer sur votre PC, puis cliquez sur Envoyer.</li>
          <li><strong>Option 2 (lien à usage unique) :</strong> déposez votre fichier sur votre PC et cliquez sur <strong>Créer un lien</strong>. Partagez le lien zéro connaissance obtenu ou scannez-le pour lancer directement le téléchargement sur votre téléphone.</li>
        </ul>

        <h2>Pourquoi l'appairage QR est plus sûr que scanner un QR de connexion de messagerie</h2>
        <p>
          Scanner un code QR pour appairer <a href="/">pqdock</a> est fondamentalement différent de scanner un code QR de connexion WhatsApp Web ou Telegram Web. Un QR de connexion de messagerie autorise l'ordinateur à accéder à tout l'historique de votre compte et à vos messages futurs. Un code QR pqdock contient uniquement une adresse de réception éphémère (comme <code>pqdock.com/?to=085-007</code>) qui expire en quelques minutes et ne donne accès à rien d'autre que le fichier précis que vous choisissez d'envoyer.
        </p>

        <h2>Conseils pour des transferts mobiles plus rapides</h2>
        <ul>
          <li><strong>Gardez l'écran allumé pour les vidéos volumineuses :</strong> les navigateurs mobiles peuvent mettre en pause les onglets en arrière-plan lorsque l'écran se verrouille ; gardez donc l'onglet visible jusqu'à la fin de la barre de progression indiquant les Mo et Mbit/s en temps réel.</li>
          <li><strong>Choisissez « Taille réelle » ou « Original » sur iOS :</strong> lorsque iOS demande la taille de l'image dans le sélecteur de photos, vérifiez que Taille réelle est sélectionnée afin qu'Apple ne réduise pas la définition des photos HEIC ou JPEG avant de les remettre au navigateur.</li>
        </ul>

        <div class="guide-cta">
          <strong>Essayez-le sur votre téléphone dès maintenant.</strong>
          <p>Ouvrez <a href="/">pqdock Transférer</a> sur votre ordinateur, cliquez sur <strong>Afficher le QR</strong> et scannez-le avec l'appareil photo de votre téléphone.</p>
        </div>`,
  },
};
