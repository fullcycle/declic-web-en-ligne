<?php
// Le routeur reçoit la demande et appelle la bonne fonction du contrôleur.
// Les sessions et redirections se traitent avant d'afficher le HTML.
session_start();
require '../controleur-routeur.php';

$page = $_GET['page'] ?? 'accueil';
if (!is_string($page)) {
    $page = 'inconnue';
}

switch ($page) {
    case 'accueil':
        afficherAccueil();
        break;
    case 'arrivee':
        gererArrivee();
        break;
    case 'jeu':
        afficherJeu();
        break;
    default:
        afficherPageInconnue();
}
