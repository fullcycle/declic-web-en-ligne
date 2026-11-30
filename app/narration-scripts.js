(function(root,factory){const api=typeof module==='object'&&module.exports?factory(require('./slide-decks.js')):factory(root.DeclicDecks);if(typeof module==='object'&&module.exports)module.exports=api;else root.DeclicNarrations=api;})(typeof globalThis!=='undefined'?globalThis:this,function(decks){
'use strict';
// Textes préparés pour une future narration : aucun son n'est généré ici.
// Les segments suivent les vrais identifiants des diapositives, sans durée imposée.
const drafts={
intro:[
 'Cette année, tu inventeras une aventure dont le lecteur choisit la suite.',
 'Ton cahier des charges précisera le jeu, son public et les résultats attendus.',
 'Pas d’idée ? Commence par un personnage, un but et un obstacle intéressant.',
 'Tu écriras son histoire et les changements provoqués par ses décisions.',
 'Le logigramme dessinera les chemins, comme une carte pour guider ton lecteur.',
 'Le format jé son rangera les scènes et leurs choix pour le programme.',
 'H T M L structurera les écrans, puis C S S organisera leur présentation.',
 'JavaScript reliera les actions du lecteur aux changements visibles dans la page.',
 'P H P recevra les demandes côté serveur et préparera les réponses.',
 'La sauvegarde permettra de retrouver la scène et les objets après fermeture.',
 'Tu regrouperas ensuite les traitements et les affichages pour éviter les répétitions.',
 'Un petit atelier de tâches fera découvrir ajouter, lire, modifier et supprimer.',
 'S Q L restera un prolongement, choisi quand le premier projet fonctionne.',
 'Tu montreras des chemins jouables, une lecture agréable et une véritable reprise.',
 'Enfin, tu emporteras ton projet complet et prépareras la remise au professeur.'
],
L01:[
 'Avant de programmer, pense à une commande précise : quel jeu veux-tu proposer, pour qui et avec quelles possibilités ?',
 'Le cahier des charges garde ces décisions. Il ressemble à une liste de repères que toute l’équipe peut comprendre.',
 'Dire que le jeu sera beau reste vague. Dire que ses choix restent lisibles sur petit écran permet une vérification.',
 'Choisis maintenant une possibilité importante pour ton lecteur, puis explique dans quelle situation il en aura réellement besoin.',
 'Pour finir, décris ce que tu montreras. Une démonstration observable transforme une bonne intention en engagement clair pour ton projet.'
],
L02:[
 'Ton histoire commence avec quelqu’un qui veut quelque chose. Sans but ni obstacle, le lecteur ne sait pas pourquoi avancer.',
 'Repère qui aide, qui résiste et qui profite de la quête. Ces rôles rendent les motivations des personnages plus compréhensibles.',
 'Imagine une gardienne qui veut rallumer un phare. La tempête l’arrête, tandis qu’un carnet lui offre une piste.',
 'Écris une ouverture qui présente le lieu, le personnage et son objectif. Termine par un choix dont on comprend les enjeux.',
 'Relis à voix haute : ton camarade comprend-il la situation et la décision, même sans connaître les idées que tu as en tête ?'
],
L03:[
 'Un personnage peut réussir sa quête tout en changeant lui-même. Cette évolution forme un arc, comme un fil dans le récit.',
 'Une branche indique plutôt le chemin choisi. Plusieurs chemins peuvent se rejoindre tout en gardant des conséquences différentes pour le joueur.',
 'Aider quelqu’un peut ouvrir une alliance plus tard. Partir seul peut préserver un objet, mais fermer une autre possibilité.',
 'Prépare une décision importante : précise son effet immédiat, puis la trace que tu veux retrouver dans une scène suivante.',
 'Vérifie ensuite tes fins. Le lecteur doit comprendre comment ses décisions ont contribué à ce qu’il découvre ou devient.'
],
L04:[
 'Le logigramme est la carte de ton histoire. Il montre les situations, les choix possibles et les endroits où ils conduisent.',
 'Un bloc représente un moment ; les flèches indiquent la suite. Une décision propose plusieurs chemins clairement nommés au lecteur.',
 'Partir vers la cabane et courir au port sont deux choix. Chaque flèche doit annoncer lequel on est en train de suivre.',
 'Construis d’abord un début et deux fins. Ajoute ensuite les scènes nécessaires pour relier ces points sans compliquer inutilement ta carte.',
 'Joue les chemins avec un camarade. Le contrôleur repère des liens cassés ; vous vérifiez aussi si l’histoire reste compréhensible.'
],
L05:[
 'Ton cahier des charges devient personnel quand il explique tes décisions. Quelques phrases précises valent mieux qu’un grand texte emprunté.',
 'Pense au lecteur, à ses actions et aux résultats attendus. Les rubriques servent de questions pour t’aider à préciser ton idée.',
 'Une porte fermée devient une règle claire si tu expliques quel objet l’ouvre et ce que verra le joueur sans cet objet.',
 'Complète tes réponses avec tes propres mots. Quand une décision manque encore, note ce qui reste à préciser avec le cours.',
 'Emporte ensuite le projet complet dans son archive. Le dossier pédagogique seul ne transporte pas les fichiers, les images et la base du studio.'
],
L06:[
 'Un projet avance mieux quand chaque étape produit quelque chose que l’on peut regarder, essayer ou expliquer à quelqu’un.',
 'Un jalon ressemble à un rendez-vous avec un résultat concret. Le professeur fixe les échéances ; toi, tu prépares les preuves.',
 'Avant le code, imagine l’accueil, une scène et une fin. Sur un petit écran, les éléments doivent garder une place confortable.',
 'Dessine les zones et les chemins entre tes écrans. Papier ou outil numérique, choisis une méthode qui te permet de réfléchir.',
 'Fais expliquer ta maquette par un camarade. S’il cherche où cliquer ou quoi lire, améliore le dessin avant de programmer.'
],
L07:[
 'Un site ressemble à un dossier de travail organisé : chaque fichier a un rôle, et les liens permettent de retrouver les autres.',
 'Le navigateur lit les pages et leurs ressources. L’éditeur sert à les écrire ; le serveur intervient lorsque le projet utilise P H P.',
 'Un chemin relatif donne des indications depuis un fichier. C’est comme dire : entre dans ce dossier, puis prends cette image.',
 'Crée une petite arborescence et retrouve les chemins de ta feuille de style, de ton script et de ton image.',
 'Déplace le projet dans un autre dossier et vérifie ses ressources. Un chemin lié à ton ordinateur ne voyagerait pas correctement.'
],
L08:[
 'H T M L donne un sens aux éléments de la page. Il indique ce qui est titre, paragraphe ou contenu principal.',
 'Imagine le plan d’un livre : les chapitres organisent la lecture avant même qu’on choisisse les couleurs et la décoration.',
 'Une scène peut commencer avec un titre et deux paragraphes. Chaque élément doit être placé à l’intérieur du bon ensemble.',
 'Construis le début de ton aventure, puis change une phrase. Observe ce qui apparaît et retrouve la partie correspondante du document.',
 'Ne juge pas seulement l’apparence. Vérifie aussi les titres, les accents et l’organisation pour qu’une autre personne comprenne ta page.'
],
L09:[
 'Un lien, une image et un bouton rendent des services différents. Choisis l’élément selon ce que le lecteur veut faire.',
 'Le lien mène vers une ressource ; le bouton déclenche une action. Leur nom doit annoncer clairement ce qui va se passer.',
 'Une image utile doit aussi pouvoir être comprise sans la voir. Sa description explique ce qu’elle apporte réellement au récit.',
 'Ajoute un lien, une image et un choix à ta scène. Essaie ensuite de parcourir ces éléments uniquement avec le clavier.',
 'Demande à un camarade ce qu’il attend de chaque action. Si son attente diffère du résultat, améliore les mots et les repères.'
],
L10:[
 'Un formulaire est une conversation courte : le site pose une question et donne un endroit clair pour répondre sans hésiter.',
 'Un intitulé visible explique le champ. Le bouton indique l’action suivante, tandis qu’un message aide à corriger une réponse manquante.',
 'Pour commencer une partie, on peut demander un pseudo. Un simple exemple écrit dans le champ ne remplace pas son intitulé.',
 'Crée ce formulaire et essaie de l’envoyer sans réponse. Vérifie que le lecteur comprend ce qu’il doit compléter pour continuer.',
 'Le navigateur aide déjà la personne, mais le serveur vérifiera aussi les données reçues. Chacun joue un rôle dans ce trajet.'
],
L11:[
 'C S S choisit comment la page se présente. Une même structure peut ainsi recevoir des couleurs, des espaces et des tailles différentes.',
 'Un sélecteur ressemble à une adresse : il indique quels éléments doivent recevoir une règle de présentation dans la page.',
 'Si deux règles concernent le même bouton, il faut comprendre laquelle l’emporte. Ajouter des exceptions au hasard rendrait les changements moins prévisibles.',
 'Modifie une seule règle, prédis son effet puis observe le résultat. Choisis une présentation personnelle, avec des contrastes faciles à lire.',
 'Vérifie enfin un texte long et un bouton au clavier. La décoration doit accompagner la lecture et rendre les actions plus claires.'
],
L12:[
 'Chaque élément occupe une boîte. Son contenu, son espace intérieur et ses marges expliquent la place qu’il prend sur la page.',
 'Pour organiser ces boîtes, pense à des objets posés sur une étagère : ils doivent pouvoir se répartir sans se cacher.',
 'Flexbox aide à disposer une ligne ou une colonne. Une grille organise plusieurs zones ; les deux peuvent convenir selon ton écran.',
 'Dispose deux choix, puis ajoute un troisième bouton et un texte plus long. Observe comment les éléments retrouvent leur place.',
 'Garde une solution que tu comprends. Une page souple doit continuer à fonctionner lorsque les mots et la largeur changent.'
],
L13:[
 'Une page adaptée aux écrans ne réduit pas simplement tout son contenu. Elle réorganise les zones pour garder une lecture confortable.',
 'Pense à une table que l’on prépare pour plus ou moins de convives : la disposition change, mais chacun doit trouver sa place.',
 'Sur un petit écran, une colonne peut suffire. Avec plus d’espace, récit et inventaire peuvent se placer l’un à côté de l’autre.',
 'Change la largeur de l’aperçu et utilise un récit plus long. Vérifie aussi les images, les boutons et la taille du texte.',
 'Demande une vraie preuve : aucun choix caché, aucune lecture coupée, et un parcours qui reste utilisable à chacune des largeurs essayées.'
],
L14:[
 'Une interface accessible permet à des personnes différentes d’utiliser le jeu. Cela commence avec des mots clairs et des actions repérables.',
 'Imagine arriver dans un lieu inconnu : des indications visibles et un chemin logique t’aident davantage qu’une décoration difficile à comprendre.',
 'Le focus montre où se trouve le clavier. Un message explique une action impossible au lieu de laisser un bouton muet.',
 'Parcours une scène sans souris, agrandis les textes et relis sans les images. Note ce qui empêche de comprendre ou de continuer.',
 'Corrige les obstacles observés, puis recommence le parcours. Le confort se vérifie avec des personnes et des actions, pas seulement des couleurs.'
],
L15:[
 'JavaScript manipule des valeurs pour décider et agir. Une variable ressemble à une étiquette qui permet de retrouver une information.',
 'Une condition choisit un chemin. Une fonction regroupe des instructions pour pouvoir les réutiliser au bon moment dans le programme.',
 'Le personnage peut monter au phare s’il possède assez d’énergie. Changer cette valeur doit donc changer la réponse obtenue.',
 'Prédis ce que fera ton programme avec plusieurs valeurs, puis essaie. Une fonction classique convient ; d’autres écritures viendront progressivement ensuite.',
 'Vérifie les cas où l’énergie manque et ceux où elle suffit. Expliquer le résultat est aussi important que voir un message apparaître.'
],
L16:[
 'Le navigateur garde une représentation de la page. JavaScript peut y retrouver un bouton et lui associer une réaction précise.',
 'Pense à une sonnette : appuyer produit un signal, puis quelque chose répond. Dans la page, le clic joue ce rôle.',
 'Une fonction peut alors changer le texte du récit. Une écriture classique ou une fonction fléchée peuvent porter cette même action.',
 'Fais agir ton premier bouton, puis change aussi son intitulé. Observe ce qu’un deuxième clic provoque avec les règles que tu as écrites.',
 'Vérifie que le nom annoncé et le résultat vont ensemble. Le lecteur doit comprendre ce qui a changé et ce qu’il peut faire ensuite.'
],
L17:[
 'Un tableau garde une liste de valeurs. Un objet rassemble plusieurs informations sur un même élément, comme une fiche de personnage.',
 'Ton inventaire est une liste d’objets obtenus. Il faut prévoir comment ajouter un objet, vérifier sa présence et expliquer son utilité.',
 'Si la clé est unique, repasser dans la cabane ne doit pas en donner dix. La règle vérifie donc si elle est déjà présente.',
 'Essaie deux objets différents, puis reprends le premier. Fais ensuite dépendre l’ouverture d’une porte de la présence de cette clé.',
 'Contrôle l’inventaire et le message affiché sans l’objet. La logique et son explication doivent rester cohérentes pour le joueur qui découvre le jeu.'
],
L18:[
 'Le format jé son range des données dans un texte organisé. Il décrit des informations, sans exécuter les actions du jeu.',
 'Pense à des fiches bien étiquetées : chaque valeur possède un rôle, et les listes regroupent les éléments qui vont ensemble.',
 'Une partie conserve sa scène et son inventaire. L’histoire garde les scènes fixes ; ces documents n’ont pas le même rôle.',
 'Observe les textes, les nombres et les listes de l’exemple. Provoque une petite erreur de ponctuation, puis lis le diagnostic avant de corriger.',
 'Vérifie aussi le sens des données. Un document lisible peut encore citer une scène inexistante ou oublier une information indispensable à la reprise.'
],
L19:[
 'Lire des données revient à demander un document, attendre sa réponse puis vérifier ce qu’il contient avant de l’utiliser.',
 'Comme une commande attendue, la réponse peut arriver en retard, manquer ou contenir autre chose. Le programme doit prévoir ces situations.',
 'Une réponse reçue ne prouve pas que la ressource existe. Commence par distinguer le chemin réussi d’un message qui explique le problème.',
 'Essaie une réponse absente puis un contenu mal formé. Observe à quel endroit la lecture s’arrête et ce que comprendrait ton utilisateur.',
 'Garde un résultat clair, même en cas d’échec. Les outils avancés de gestion des erreurs viendront après la compréhension de ce trajet.'
],
L20:[
 'Un moteur de scènes retrouve les données d’un moment, affiche son récit et prépare les choix qui permettront de continuer.',
 'Imagine un lecteur de fiches : la règle de lecture reste la même, tandis que le contenu change selon la fiche choisie.',
 'Pour avancer, un choix indique une destination. Le programme doit retrouver cette scène et remplacer les informations affichées par les nouvelles.',
 'Ajoute une scène entre le départ et une fin. Vérifie d’abord ce petit chemin avant de multiplier les branches et les effets.',
 'Relie toujours le résultat à ton histoire. Une note sur le logigramme ne devient un effet réel que lorsque ton code l’applique.'
],
L21:[
 'Le navigateur et le serveur échangent des demandes et des réponses. P H P prépare une réponse du côté du serveur.',
 'Imagine un guichet : le lecteur fait une demande, un traitement se déroule derrière, puis une réponse lui est rendue.',
 'Le navigateur reçoit le résultat produit, pas le travail interne du serveur. Ouvrir un fichier directement ne reproduit donc pas toujours ce fonctionnement.',
 'Lance le rendu du studio et suis le trajet d’une action. Identifie ce qui est demandé et ce qui revient à l’écran.',
 'Explique ce trajet avec tes mots avant d’ajouter des traitements. L’éditeur, le serveur et le navigateur ont chacun leur responsabilité dans le projet.'
],
L22:[
 'En P H P, les variables gardent des valeurs et les tableaux regroupent des informations. Commence par lire ces éléments comme des étiquettes.',
 'Un personnage possède une scène, de l’énergie et des objets. Choisis des noms qui expliquent chaque valeur.',
 'Quand une information peut manquer, une valeur de remplacement permet de commencer avec un choix connu, comme ouvrir la liste par défaut.',
 'Change une valeur, affiche son résultat et essaie le cas où elle manque. Suis d’abord les instructions directement, sans ajouter une organisation compliquée.',
 'Tu dois pouvoir dire ce qui entre, ce qui change et ce qui ressort. Les fonctions aideront ensuite à regrouper les actions que tu répètes.'
],
L23:[
 'Un formulaire envoie des informations au serveur. P H P peut récupérer ces champs, les examiner puis produire une réponse adaptée.',
 'Imagine une fiche remise au guichet : comprends la demande, repère ce qui manque et explique comment le corriger.',
 'Un titre saisi par une personne reste du texte. Lorsqu’on le réaffiche, on évite qu’il soit pris pour une partie du langage de la page.',
 'Essaie une réponse vide et des signes particuliers. Distingue le refus d’une donnée de son affichage correct.',
 'Le lecteur doit savoir quoi faire ensuite. Une réponse claire et une donnée utilisée au bon endroit comptent davantage qu’un traitement inutilement compliqué.'
],
L24:[
 'Une session permet au serveur de reconnaître les demandes d’un même navigateur et de leur associer une progression personnelle.',
 'Imagine un ticket de vestiaire : il relie une personne à ses affaires, sans transformer automatiquement ce ticket en compte accessible partout.',
 'Deux navigateurs peuvent ainsi garder des parties différentes. En revanche, deux onglets du même navigateur partagent généralement la même session.',
 'Ouvre deux parties distinctes et fais des choix différents. Vérifie que le second joueur ne reçoit pas les objets du premier.',
 'Essaie aussi de recommencer. La scène, les objets et les autres valeurs doivent retrouver leur état initial pour former une nouvelle partie cohérente.'
],
L25:[
 'Une sauvegarde durable écrit les données dans un fichier. Le format jé son permet de retrouver un tableau à partir de ce texte.',
 'Pense à un carnet fermé : pour reprendre une aventure, il faut avoir écrit les informations utiles avant de le ranger.',
 'La scène et l’inventaire décrivent ensemble une partie. Garder seulement le lieu pourrait faire disparaître la clé obtenue juste avant la pause.',
 'Écris un petit état, relis le fichier et compare les valeurs. Un chemin relatif convient si tu comprends depuis quel dossier il part.',
 'Vérifie une fermeture et une reprise dans le studio. Les premiers contrôles peuvent être des conditions que tu sais expliquer.'
],
L26:[
 'Une demande indique ce que la personne souhaite faire. Le programme choisit alors une action, puis prépare la réponse correspondante.',
 'Pense à un menu : choisir ajouter et choisir modifier ne demandent pas le même travail, même si les actions utilisent certaines données communes.',
 'Les informations placées dans l’adresse aident à choisir le traitement. Une fonction peut ensuite regrouper les instructions de cette action.',
 'Suis une demande de la page jusqu’à son résultat. Donne un nom clair au traitement, puis repère les étapes que tu voudrais réutiliser.',
 'Garde une petite organisation lisible. Le but est de savoir où une action commence et ce qu’elle produit.'
],
L27:[
 'Quand le projet grandit, séparer les rôles aide à se retrouver. Le modèle manipule les données ; la vue montre les informations.',
 'Le contrôleur relie la demande aux bons traitements. Le routeur choisit l’action, comme un accueil qui dirige chaque personne vers le bon guichet.',
 'Un en-tête répété peut devenir une partie d’affichage commune. Tu modifies alors un seul endroit au lieu de corriger plusieurs copies.',
 'Compare d’abord les scripts directs avec leur version regroupée. Retrouve une lecture de données, une décision et un morceau d’affichage dans chaque organisation.',
 'Explique pourquoi les fichiers ont changé de place. Une organisation réussie aide à comprendre le programme sans changer ses actions.'
],
L28:[
 'Une table range des données en lignes et en colonnes. Dans notre atelier, chaque ligne représente une tâche avec son titre et son état.',
 'Tu retrouves les mêmes gestes qu’avec le fichier de données : ajouter, lire, modifier et supprimer, chacun avec une intention précise.',
 'Le numéro automatique distingue les tâches. Une modification doit viser la bonne ligne, même si plusieurs titres se ressemblent dans la liste.',
 'Crée quelques tâches et change seulement celle que tu as choisie. Observe les lignes pour comprendre ce que chaque requête a réellement modifié.',
 'S Q L reste facultatif. Vérifie ces quatre gestes avec le professeur avant d’imaginer des données plus nombreuses.'
],
L29:[
 'P H P peut demander à une base de lire ou de modifier des données. La page conserve les mêmes actions pour son utilisateur.',
 'Imagine changer le rangement derrière un guichet : la personne ajoute toujours une tâche, même si le traitement utilise maintenant une table.',
 'La connexion ouvre le dialogue avec la base. La requête décrit le travail, puis les valeurs transmises précisent la tâche concernée.',
 'Refais les quatre gestes avec S Q L. Les résultats doivent correspondre, mais les deux listes restent indépendantes.',
 'Vérifie qu’une modification touche la tâche prévue. Relie le bouton, la demande, la requête et le résultat visible.'
],
L30:[
 'Tester, c’est préparer une situation, suivre des actions et comparer le résultat à ce que tu avais prévu pour ce parcours.',
 'Imagine une recette pour ton camarade : elle indique le départ, les actions et le résultat attendu, sans explication supplémentaire.',
 'Un test peut suivre une fin, une reprise ou une nouvelle partie. D’autres contrôlent un petit écran, une saisie absente ou un choix impossible.',
 'Écris tes propres parcours et fais-les rejouer. Note ce qui a été obtenu, même lorsque le résultat diffère de ton intention de départ.',
 'Après une correction, rejoue le test et les chemins liés. Une preuve précise aide davantage qu’une simple impression générale.'
],
L31:[
 'Pour corriger un problème, apprends à le reproduire. Décris ce que tu attendais et ce que tu observes.',
 'Pense à une enquête : rassemble les indices avant de déplacer les pièces. La première erreur explique parfois plusieurs symptômes qui apparaissent ensuite.',
 'Un bouton peut agir sans produire le bon résultat. Observe donc les données et les règles, pas seulement la console.',
 'Change une cause à la fois, puis rejoue les mêmes actions. Garde une copie qui fonctionne avant une transformation importante de ton projet.',
 'Conserve la correction et sa preuve. Tu pourras expliquer ce que tu as compris et montrer pourquoi le nouveau comportement répond mieux au besoin.'
],
L32:[
 'Images, sons et vidéos servent ton récit. Leur taille, leur origine et leur utilité font partie des choix du projet.',
 'Pense à un sac de voyage : emporter des fichiers énormes ou inutiles rend le trajet plus lourd, sans forcément améliorer ce que l’on découvre.',
 'Une ressource trouvée sur internet n’est pas automatiquement réutilisable. Garde son auteur, sa source et les conditions qui autorisent son emploi.',
 'Allège les médias selon leur usage et vérifie leurs chemins après déplacement. Remplace une ressource dont tu ne peux pas expliquer l’origine.',
 'Complète la notice et les crédits. Ton camarade doit pouvoir lancer le jeu et comprendre son contenu sans ton aide.'
],
L33:[
 'La remise rassemble les documents et le site pour que le professeur puisse comprendre ton travail sans chercher des fichiers manquants.',
 'Pense à un colis complet : le contenu, son organisation et sa notice comptent autant que le nom écrit sur l’emballage.',
 'La sauvegarde complète permet de reprendre ton travail. La remise rassemble les livrables ; le dossier pédagogique seul transporte moins de choses.',
 'Extrais ton archive et fais suivre sa notice par un camarade. Vérifie les médias, les données et la vidéo demandée.',
 'Dépose ensuite le bon fichier dans le devoir courant sur Teams. Les attentes et les échéances sont celles données pour cette nouvelle remise.'
],
L34:[
 'Présenter ton projet, c’est expliquer tes décisions et leurs résultats à une personne qui découvre l’aventure que tu as construite.',
 'Garde un fil clair : le besoin, un parcours jouable, l’organisation du programme, une difficulté résolue et les preuves que tu as préparées.',
 'Choisis une scène et suis son trajet jusqu’à la sauvegarde. Tu peux ainsi relier ton histoire, tes données, les actions et l’affichage obtenu.',
 'Explique avec tes propres mots. Montre un résultat observé plutôt que de réciter des fichiers ou des lignes de code.',
 'Présente aussi les limites et une amélioration possible. Comprendre ce qui fonctionne et ce qui manque montre ton chemin parcouru.'
],
W01:[
 'Quand l’idée ne vient pas, inutile d’attendre l’histoire parfaite. Un personnage, un but et un obstacle donnent déjà un point de départ.',
 'Choisis un univers qui t’intrigue et rassemble plusieurs possibilités. Une amorce est une invitation à inventer, pas une histoire que tu dois recopier.',
 'Une gardienne veut sauver le port, mais la lumière manque. Ce qui devient intéressant, c’est la décision qu’elle doit prendre pour avancer.',
 'Garde l’idée qui donne envie de connaître la suite. Transforme ses détails pour qu’elle ressemble vraiment à ton aventure.',
 'Explique pourquoi ton personnage agit maintenant. Emporte cette première étape avec les questions que tu souhaites encore explorer pour la suite.'
],
W02:[
 'Le carnet accueille ton histoire en construction. Raconte, essaie une autre version et garde des notes pour y revenir.',
 'Comme dans un atelier d’auteur, récit, images et annotations trouvent leur place avant de devenir des éléments du jeu.',
 'Une image précise l’ambiance ; une note rappelle une décision à revoir. Le joueur ne verra pas forcément tout ce travail.',
 'Écris une ouverture et une décision. Relis leur enchaînement et utilise la mise en forme pour clarifier ton récit.',
 'Reporte le texte voulu dans ton scénario. En exportant le carnet, vérifie que ses illustrations et tes notes restent présentes.'
],
W03:[
 'Ton récit raconte ce que le lecteur vit. Le logigramme montre comment il passe d’une situation à une autre selon ses décisions.',
 'Relis ton texte comme une carte en préparation : repère les moments importants, les bifurcations et les endroits où une fin devient possible.',
 'Une porte fermée crée une situation. Chercher la clé ou demander de l’aide crée une décision avec deux destinations à prévoir.',
 'Donne un identifiant aux scènes et nomme les choix. Dessine les liens puis joue les chemins pour vérifier leur cohérence.',
 'Compare carte et récit avec un camarade : chaque flèche raconte un choix prévu, et chaque décision importante retrouve sa place.'
],
W04:[
 'Le format jé son range les scènes de ta carte dans un document que le programme peut lire et utiliser.',
 'Imagine classer tes fiches narratives : chacune garde son texte et ses destinations, avec le même identifiant que sur la carte.',
 'Une flèche vers une scène doit retrouver exactement son nom dans les données. Une petite différence suffit à empêcher le programme de la retrouver.',
 'Ouvre les fichiers préparés depuis ton scénario. Compare une scène avec le dessin, puis change son texte et teste le jeu.',
 'Après chaque changement volontaire, actualise tes documents. La carte, les données et le récit doivent expliquer la même aventure.'
],
W05:[
 'Quand le premier projet fonctionne, découvre une autre façon de ranger les données. S Q L reste un prolongement choisi ensemble.',
 'Commence avec une petite liste de tâches : ajouter, lire, modifier et supprimer gardent le même sens dans les deux versions.',
 'Dans la base, chaque tâche occupe une ligne avec un numéro. La requête retrouve celle qui correspond à ton action.',
 'Refais les quatre gestes et compare les résultats. Changer de mode conserve deux listes indépendantes, sans transfert automatique des tâches.',
 'Explique le trajet du bouton jusqu’à la donnée modifiée. Réfléchis ensuite aux besoins de ton histoire, en gardant une solution compréhensible.'
],
W06:[
 'Préparer une remise, c’est rendre ton travail compréhensible pour quelqu’un qui découvre les décisions prises pendant la création.',
 'Relis le devoir courant et rassemble les résultats attendus. Une étape intermédiaire peut encore contenir des questions, à condition de les expliquer clairement.',
 'Scénario, arcs et carte doivent correspondre à la version présentée. Les tests montrent ce que tu as essayé et corrigé.',
 'Crée l’archive demandée, extrais-la et ouvre son document de départ. Un camarade doit pouvoir retrouver les éléments importants avec les indications fournies.',
 'Dépose le bon fichier sur Teams et garde une sauvegarde complète, pour reprendre les fichiers et les données sur un autre poste.'
]
};
const voiceDirection=Object.freeze({locale:'fr-FR',tone:'Français naturel, chaleureux, clair et vivant ; adresse directe à l’élève, sans réciter le code.',pronunciation:'Épeler les lettres en français ; conserver les mots français et les noms de produits sans accent anglophone ajouté.'});
const pronunciation=Object.freeze({HTML:'H T M L',CSS:'C S S',PHP:'P H P',SQL:'S Q L',JSON:'jé son',JavaScript:'JavaScript'});
function wordCount(text){return String(text||'').trim().split(/\s+/).filter(Boolean).length;}
const deckList=typeof decks.all==='function'?decks.all():Array.isArray(decks.all)?decks.all:Object.values(decks.all||{});
const all=Object.freeze(deckList.map(deck=>{
 const texts=drafts[deck.id];if(!texts||texts.length!==deck.slides.length)throw Error('Narration à aligner avec les diapositives : '+deck.id);
 const segments=Object.freeze(deck.slides.map((slide,index)=>Object.freeze({slideId:slide.id,slideIndex:index,text:texts[index]})));
 const text=texts.join('\n\n');return Object.freeze({id:deck.id,deckId:deck.id,title:deck.title,locale:'fr-FR',state:'script-prepared',segments,text,wordCount:wordCount(text)});
}));
const scripts=Object.freeze(Object.fromEntries(all.map(item=>[item.id,item])));
const segmentsById=Object.freeze(Object.fromEntries(all.flatMap(item=>item.segments.map(segment=>[segment.slideId,segment]))));
return Object.freeze({version:1,voiceDirection,pronunciation,all,scripts,segmentsById,get:id=>scripts[id]||null,wordCount});
});
