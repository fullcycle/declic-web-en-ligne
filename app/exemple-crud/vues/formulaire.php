<?php if ($message !== ''): ?>
    <p class="message" role="status"><?= htmlspecialchars($message) ?></p>
<?php endif ?>
<form id="tacheForm" class="carte" method="post" action="index.php?action=<?= $actionFormulaire ?>&amp;stockage=<?= $stockage ?>&amp;id=<?= $tache['id'] ?>">
    <label for="titre">Ce que je veux faire</label>
    <input id="titre" name="titre" value="<?= htmlspecialchars($tache['titre']) ?>" required maxlength="120" autofocus>
    <label class="case" for="faite"><input id="faite" name="faite" type="checkbox" <?= $tache['faite'] ? 'checked' : '' ?>> La tâche est terminée</label>
    <div class="actions">
        <button id="enregistrerTache" class="primaire" type="submit">Enregistrer</button>
        <a id="annulerModification" href="index.php?stockage=<?= $stockage ?>">Revenir à la liste</a>
    </div>
</form>
