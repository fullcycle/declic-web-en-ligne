<?php
// POINT D’ENTRÉE / ROUTEUR : choisir les fichiers et l’action.
$stockage = $_GET['stockage'] ?? 'json';
if ($stockage === 'sql') {
    require '../modele-sql.php';
} else {
    $stockage = 'json';
    require '../modele-json.php';
}
require '../controleur.php';

$action = $_GET['action'] ?? 'liste';
switch ($action) {
    case 'ajouter':
        ajouter($stockage);
        break;
    case 'modifier':
        modifier($stockage);
        break;
    case 'supprimer':
        supprimer($stockage);
        break;
    default:
        liste($stockage);
}
