<?php
// Étape 1 : retrouver le joueur et lire le contenu de l'histoire.
session_set_cookie_params(2592000); // Le navigateur peut retrouver la partie après fermeture.
session_start();
$histoire = json_decode(file_get_contents('../histoire.json'), true);
if (!is_array($histoire) || !isset($histoire['scenes'][$histoire['depart']])) {
    echo "Le fichier histoire.json est à vérifier. Garde une copie avant de le corriger.";
    exit;
}

// Étape 2 : retrouver la sauvegarde de CE joueur.
$fichier = '../data/partie-' . session_id() . '.json';
$partie = ['scene' => $histoire['depart'], 'inventaire' => []];
if (file_exists($fichier)) {
    $sauvegarde = json_decode(file_get_contents($fichier), true);
    if (!is_array($sauvegarde) || !isset($histoire['scenes'][$sauvegarde['scene'] ?? '']) || !is_array($sauvegarde['inventaire'] ?? null)) {
        echo "La sauvegarde est à vérifier. Elle n'a pas été effacée.";
        exit;
    }
    $partie = $sauvegarde;
}

// Étape 3 : appliquer seulement un choix proposé dans la scène actuelle.
$scene = $histoire['scenes'][$partie['scene']];
$action = $_POST['action'] ?? '';
$message = isset($_GET['enregistre']) ? 'Partie enregistrée.' : '';
if ($action === 'choisir') {
    $choix = $_POST['choix'] ?? '';
    if (is_string($choix) && isset($scene['choix'][$choix])) {
        $suite = $scene['choix'][$choix];
        $besoin = $suite['besoin'] ?? ''; // Sans besoin, ce choix est libre.
        if ($besoin !== '' && !in_array($besoin, $partie['inventaire'])) {
            $message = "Il te manque : " . $besoin;
        } elseif (isset($histoire['scenes'][$suite['destination']])) {
            $partie['scene'] = $suite['destination'];
            if (isset($suite['ajout']) && !in_array($suite['ajout'], $partie['inventaire'])) {
                $partie['inventaire'][] = $suite['ajout'];
            }
        }
    } else {
        $message = "Ce choix n'est pas proposé ici.";
    }
}
if ($action === 'recommencer') {
    $partie = ['scene' => $histoire['depart'], 'inventaire' => []];
}

// Étape 4 : écrire la scène ET les objets, puis afficher le résultat.
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($message === '' || $message === 'Partie enregistrée.')) {
    $texte = json_encode($partie, JSON_PRETTY_PRINT);
    if (file_put_contents($fichier, $texte, LOCK_EX) === false) {
        $message = "La sauvegarde n'a pas pu être écrite. Vérifie le dossier data.";
    } else {
        // Recharger la page ne doit pas rejouer le dernier choix.
        header('Location: ' . $_SERVER['SCRIPT_NAME'] . '?enregistre=1');
        exit;
    }
}
$scene = $histoire['scenes'][$partie['scene']];
?>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= htmlspecialchars($histoire['titre']) ?></title>
    <link rel="stylesheet" href="style.css">
    <?php if (file_exists('mon-ecran.css')): ?><link rel="stylesheet" href="mon-ecran.css"><?php endif; ?>
</head>
<body>
<header><p>Mon premier jeu PHP</p><h1><?= htmlspecialchars($histoire['titre']) ?></h1>
<?php if (file_exists('mon-ecran.js')): ?><button id="aideLecture" type="button" aria-pressed="false">Lecture confort</button><?php endif; ?>
</header>
<main>
    <article>
        <p>Scène <?= htmlspecialchars($partie['scene']) ?></p>
        <h2><?= htmlspecialchars($scene['titre']) ?></h2>
        <?php if (!empty($scene['illustration'])): ?>
        <figure><img style="max-width:100%;height:auto" src="<?= htmlspecialchars($scene['illustration']['src']) ?>" alt="<?= htmlspecialchars($scene['illustration']['alt']) ?>"></figure>
        <?php endif; ?>
        <!-- htmlspecialchars affiche le texte ; nl2br garde ses retours à la ligne. -->
        <p><?= nl2br(htmlspecialchars($scene['texte'])) ?></p>
        <?php if ($scene['fin']): ?><p>Fin du parcours.</p><?php endif; ?>
        <div class="choix">
        <?php foreach ($scene['choix'] as $nom => $option): ?>
            <?php
            // Une note narrative raconte l'intention. besoin est la règle lue par PHP.
            $besoin = $option['besoin'] ?? '';
            $possible = $besoin === '' || in_array($besoin, $partie['inventaire']);
            ?>
            <form method="post">
                <input type="hidden" name="action" value="choisir">
                <button name="choix" value="<?= htmlspecialchars($nom) ?>" <?= $possible ? '' : 'disabled' ?> aria-describedby="besoin-<?= htmlspecialchars($nom) ?>"><?= htmlspecialchars($option['label']) ?></button>
                <small id="besoin-<?= htmlspecialchars($nom) ?>"><?php if (!$possible): ?>Il te manque : <?= htmlspecialchars($besoin) ?>.<?php endif; ?></small>
            </form>
        <?php endforeach; ?>
        </div>
    </article>
    <aside>
        <h2>Ton inventaire</h2>
        <p><?= htmlspecialchars(implode(', ', $partie['inventaire']) ?: 'Aucun objet pour le moment.') ?></p>
        <form method="post">
            <button name="action" value="sauver">Sauvegarder ma partie</button>
            <button name="action" value="recommencer">Recommencer depuis le début</button>
        </form>
        <p role="status"><?= htmlspecialchars($message) ?></p>
    </aside>
</main>
<footer>Version d’apprentissage locale : lis les quatre étapes du fichier index.php, puis personnalise ton jeu.</footer>
<?php if (file_exists('mon-ecran.js')): ?><script src="mon-ecran.js"></script><?php endif; ?>
</body>
</html>
