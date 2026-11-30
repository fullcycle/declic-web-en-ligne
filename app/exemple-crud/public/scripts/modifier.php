<?php
$donnees = json_decode(file_get_contents('../../taches.json'), true);
$id = (int) ($_GET['id'] ?? 0);
$position = -1;
foreach ($donnees['taches'] as $numero => $element) {
    if ($element['id'] == $id) {
        $position = $numero;
    }
}
$message = '';
if ($position !== -1) {
    $tache = $donnees['taches'][$position];
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $tache['titre'] = trim($_POST['titre'] ?? '');
        $tache['faite'] = isset($_POST['faite']) ? 1 : 0;
        if ($tache['titre'] !== '') {
            $donnees['taches'][$position] = $tache;
            file_put_contents('../../taches.json', json_encode($donnees, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
            header('Location: index.php');
            exit;
        }
        $message = 'Écris le titre de la tâche.';
    }
}
?>
<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Script — Modifier</title><link rel="stylesheet" href="../style.css"></head>
<body><header class="bandeau"><span class="badge">Script modifier.php</span><h1>Modifier une tâche.</h1></header><main>
<?php if ($position === -1): ?>
    <p class="message">Cette tâche n’existe plus.</p><a href="index.php">Revenir à la liste</a>
<?php else: ?>
    <?php if ($message !== ''): ?><p class="message" role="status"><?= htmlspecialchars($message) ?></p><?php endif ?>
    <form id="tacheForm" class="carte" method="post" action="modifier.php?id=<?= $id ?>">
        <label for="titre">Ce que je veux faire</label><input id="titre" name="titre" value="<?= htmlspecialchars($tache['titre']) ?>" required maxlength="120" autofocus>
        <label class="case" for="faite"><input id="faite" name="faite" type="checkbox" <?= $tache['faite'] ? 'checked' : '' ?>> La tâche est terminée</label>
        <div class="actions"><button id="enregistrerTache" class="primaire" type="submit">Enregistrer</button><a href="index.php">Revenir à la liste</a></div>
    </form>
<?php endif ?>
</main><footer>Le numéro id permet de retrouver la tâche à modifier.</footer></body></html>
