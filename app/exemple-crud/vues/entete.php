<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title><?= htmlspecialchars($titrePage) ?> — Mon atelier CRUD</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<header class="bandeau">
    <span class="badge">Déclic Web · un petit MVC</span>
    <h1><?= htmlspecialchars($titrePage) ?></h1>
    <p>Ajouter, lire, modifier, supprimer : quatre gestes à comprendre.</p>
    <nav aria-label="Choisir le stockage">
        <a id="choixJSON" href="index.php?stockage=json" <?= $stockage === 'json' ? 'aria-current="page"' : '' ?>>Mon fichier JSON</a>
        <a id="choixSQL" href="index.php?stockage=sql" <?= $stockage === 'sql' ? 'aria-current="page"' : '' ?>>Ma table SQLite</a>
    </nav>
</header>
<main>
    <p class="repere">Stockage utilisé : <strong><?= $stockage === 'sql' ? 'taches.sqlite · une table SQL' : 'taches.json · un fichier JSON' ?></strong>.<br>Les deux listes sont indépendantes. Changer de mode conserve les tâches de chaque liste.</p>
