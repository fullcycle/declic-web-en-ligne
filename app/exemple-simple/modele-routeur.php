<?php
// Le modèle s'occupe du contenu et des règles de la partie, sans produire de HTML.
function chargerHistoireJSON($chemin)
{
    if (!file_exists($chemin)) {
        return null;
    }
    $histoire = json_decode(file_get_contents($chemin), true);
    if (!is_array($histoire) || !isset($histoire['scenes'][$histoire['depart'] ?? ''])) {
        return null;
    }
    return $histoire;
}

function retrouverPartieRouteur($histoire)
{
    $idScene = $_SESSION['scene'] ?? $histoire['depart'];
    if (!is_string($idScene) || !isset($histoire['scenes'][$idScene])) {
        $idScene = $histoire['depart'];
    }
    $inventaire = $_SESSION['inventaire'] ?? [];
    return ['scene' => $idScene, 'inventaire' => $inventaire];
}

function recommencerPartieRouteur($histoire)
{
    $_SESSION['scene'] = $histoire['depart'];
    $_SESSION['inventaire'] = [];
}

function commencerPartieRouteur($pseudo, $histoire)
{
    if (!is_string($pseudo) || trim($pseudo) === '') {
        return 'Écris un pseudo avant de commencer.';
    }
    $_SESSION['pseudo'] = trim($pseudo);
    recommencerPartieRouteur($histoire);
    return '';
}

function avancerPartieRouteur($nomChoix, $histoire)
{
    $partie = retrouverPartieRouteur($histoire);
    $scene = $histoire['scenes'][$partie['scene']];
    if (!is_string($nomChoix) || !isset($scene['choix'][$nomChoix])) {
        return "Ce choix n'est pas proposé dans cette scène.";
    }
    $choix = $scene['choix'][$nomChoix];
    $destination = $choix['destination'] ?? '';
    if (!is_string($destination) || !isset($histoire['scenes'][$destination])) {
        return "Ce choix n'a pas de destination connue. Vérifie histoire.json.";
    }
    if (isset($choix['besoin']) && !in_array($choix['besoin'], $partie['inventaire'])) {
        return 'Il te manque : ' . $choix['besoin'];
    }
    if (isset($choix['ajout']) && !in_array($choix['ajout'], $partie['inventaire'])) {
        $partie['inventaire'][] = $choix['ajout'];
    }
    $_SESSION['scene'] = $destination;
    $_SESSION['inventaire'] = $partie['inventaire'];
    return '';
}
