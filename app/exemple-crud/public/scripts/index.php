<?php
// Première version : chaque script lit directement le même fichier JSON.
$donnees = json_decode(file_get_contents('../../taches.json'), true);
$taches = $donnees['taches'];
?>
<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Quatre scripts — Mes tâches</title><link rel="stylesheet" href="../style.css"></head>
<body><header class="bandeau"><span class="badge">Étape 1 · quatre scripts JSON</span><h1>Mes tâches, sans MVC.</h1><p>Un fichier PHP pour chaque action. Repère le code répété.</p></header>
<main>
<p class="repere">Cette version utilise le même <strong>taches.json</strong> que le MVC JSON. Les changements sont donc visibles dans les deux versions.</p>
<a id="nouvelleTache" class="primaire" href="ajouter.php">Ajouter une tâche</a>
<p id="nombreTaches"><?= count($taches) ?> tâche(s).</p>
<?php if (count($taches) === 0): ?><p id="listeVide">La liste est vide.</p><?php endif ?>
<ul id="listeTaches" class="taches">
<?php foreach ($taches as $tache): ?>
    <li class="tache" data-tache-id="<?= $tache['id'] ?>">
        <div><h2 class="titre-tache"><?= htmlspecialchars($tache['titre']) ?></h2><p class="etat-tache"><?= $tache['faite'] ? 'Terminée' : 'À faire' ?></p></div>
        <div class="actions">
            <a data-modifier="<?= $tache['id'] ?>" href="modifier.php?id=<?= $tache['id'] ?>">Modifier</a>
            <form method="post" action="supprimer.php" data-supprimer-id="<?= $tache['id'] ?>">
                <input type="hidden" name="id" value="<?= $tache['id'] ?>">
                <button class="supprimer" data-supprimer="<?= $tache['id'] ?>" type="submit">Supprimer</button>
            </form>
        </div>
    </li>
<?php endforeach ?>
</ul>
</main><footer><a id="ouvrirMVC" href="../index.php?stockage=json">Comparer avec le petit MVC JSON</a><a href="../notice.html">Mode d’emploi et carte des fichiers</a></footer></body></html>
