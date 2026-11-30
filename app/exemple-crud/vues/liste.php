<?php if ($message !== ''): ?>
    <p class="message" role="status"><?= htmlspecialchars($message) ?></p>
<?php endif ?>
<div class="actions">
    <a id="nouvelleTache" class="primaire" href="index.php?action=ajouter&amp;stockage=<?= $stockage ?>">Ajouter une tâche</a>
    <p id="nombreTaches"><?= count($taches) ?> tâche(s) dans cette liste.</p>
</div>
<?php if (count($taches) === 0): ?>
    <p id="listeVide">La liste est vide. Ajoute ta première tâche.</p>
<?php endif ?>
<ul id="listeTaches" class="taches">
<?php foreach ($taches as $tache): ?>
    <li class="tache" data-tache-id="<?= $tache['id'] ?>">
        <div>
            <h2 class="titre-tache"><?= htmlspecialchars($tache['titre']) ?></h2>
            <p class="etat-tache"><?= $tache['faite'] ? 'Terminée' : 'À faire' ?> · n° <?= $tache['id'] ?></p>
        </div>
        <div class="actions">
            <a data-modifier="<?= $tache['id'] ?>" href="index.php?action=modifier&amp;stockage=<?= $stockage ?>&amp;id=<?= $tache['id'] ?>">Modifier</a>
            <form method="post" action="index.php?action=supprimer&amp;stockage=<?= $stockage ?>" data-supprimer-id="<?= $tache['id'] ?>">
                <input type="hidden" name="id" value="<?= $tache['id'] ?>">
                <button class="supprimer" data-supprimer="<?= $tache['id'] ?>" type="submit">Supprimer</button>
            </form>
        </div>
    </li>
<?php endforeach ?>
</ul>
