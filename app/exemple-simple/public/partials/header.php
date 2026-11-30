<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= afficherTexte($histoire['titre'] ?? 'Mon aventure') ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<header>
    <p>Mon aventure, plusieurs pages</p>
    <h1><?= afficherTexte($histoire['titre'] ?? 'Mon aventure') ?></h1>
    <nav aria-label="Pages du jeu">
        <a href="routeur.php?page=accueil">Accueil</a> ·
        <a href="routeur.php?page=arrivee">Commencer une partie</a> ·
        <a href="routeur.php?page=jeu">Reprendre dans cette session</a>
    </nav>
</header>
<main>
