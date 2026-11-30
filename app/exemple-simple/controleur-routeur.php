<?php
require '../modele-routeur.php';

// Cette aide d'affichage est réutilisée par les vues.
function afficherTexte($texte)
{
    return htmlspecialchars((string) $texte, ENT_QUOTES, 'UTF-8');
}

function preparerHistoireRouteur()
{
    $histoire = chargerHistoireJSON('../histoire.json');
    if ($histoire === null) {
        echo "L'histoire est à vérifier dans histoire.json. Aucune donnée n'a été effacée.";
        exit;
    }
    return $histoire;
}

function afficherAccueil()
{
    $histoire = preparerHistoireRouteur();
    include 'partials/header.php';
    include 'partials/accueil.php';
    include 'partials/footer.php';
}

function gererArrivee()
{
    $histoire = preparerHistoireRouteur();
    $message = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $message = commencerPartieRouteur($_POST['pseudo'] ?? '', $histoire);
        if ($message === '') {
            header('Location: routeur.php?page=jeu');
            exit;
        }
    }
    include 'partials/header.php';
    include 'partials/arrivee.php';
    include 'partials/footer.php';
}

function afficherJeu()
{
    $histoire = preparerHistoireRouteur();
    $message = '';
    // Le contrôleur reçoit l'action, puis demande au modèle d'appliquer la règle.
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $action = $_POST['action'] ?? '';
        if ($action === 'recommencer') {
            recommencerPartieRouteur($histoire);
            header('Location: routeur.php?page=jeu');
            exit;
        }
        if ($action === 'choisir') {
            $message = avancerPartieRouteur($_POST['choix'] ?? '', $histoire);
        } else {
            $message = "Cette action n'est pas proposée ici.";
        }
        if ($message === '') {
            // GET après POST : actualiser ne doit pas rejouer le dernier choix.
            header('Location: routeur.php?page=jeu');
            exit;
        }
    }
    $partie = retrouverPartieRouteur($histoire);
    $idScene = $partie['scene'];
    $inventaire = $partie['inventaire'];
    $scene = $histoire['scenes'][$idScene];

    include 'partials/header.php';
    // Une vue spécifique est possible pour une scène connue de l'histoire.
    if (isset($histoire['scenes'][$idScene]) && preg_match('/^[A-Za-z][A-Za-z0-9_-]*$/', $idScene) && file_exists('partials/scenes/' . $idScene . '.php')) {
        include 'partials/scenes/' . $idScene . '.php';
    } else {
        include 'partials/scene.php';
    }
    include 'partials/footer.php';
}

function afficherPageInconnue()
{
    http_response_code(404);
    $histoire = preparerHistoireRouteur();
    include 'partials/header.php';
    include 'partials/inconnue.php';
    include 'partials/footer.php';
}
