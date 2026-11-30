<?php
$message = '';
$titre = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $titre = trim($_POST['titre'] ?? '');
    if ($titre !== '') {
        // Ces lignes de lecture/écriture reviennent dans les autres scripts.
        $donnees = json_decode(file_get_contents('../../taches.json'), true);
        $donnees['taches'][] = [
            'id' => $donnees['prochainId'],
            'titre' => $titre,
            'faite' => isset($_POST['faite']) ? 1 : 0
        ];
        $donnees['prochainId'] = $donnees['prochainId'] + 1;
        file_put_contents('../../taches.json', json_encode($donnees, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        header('Location: index.php');
        exit;
    }
    $message = 'Écris le titre de la tâche.';
}
?>
<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Script — Ajouter</title><link rel="stylesheet" href="../style.css"></head>
<body><header class="bandeau"><span class="badge">Script ajouter.php</span><h1>Ajouter une tâche.</h1></header><main>
<?php if ($message !== ''): ?><p class="message" role="status"><?= htmlspecialchars($message) ?></p><?php endif ?>
<form id="tacheForm" class="carte" method="post" action="ajouter.php">
    <label for="titre">Ce que je veux faire</label><input id="titre" name="titre" value="<?= htmlspecialchars($titre) ?>" required maxlength="120" autofocus>
    <label class="case" for="faite"><input id="faite" name="faite" type="checkbox"> La tâche est terminée</label>
    <div class="actions"><button id="enregistrerTache" class="primaire" type="submit">Enregistrer</button><a href="index.php">Revenir à la liste</a></div>
</form></main><footer>Après l’ajout, le script redirige vers index.php : recharger la liste ne refait pas l’ajout.</footer></body></html>
