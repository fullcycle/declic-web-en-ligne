<article>
    <p>Scène <?= afficherTexte($idScene) ?></p>
    <h2><?= afficherTexte($scene['titre'] ?? '') ?></h2>
    <p><?= afficherTexte($scene['texte'] ?? '') ?></p>
    <?php if ($scene['fin'] ?? false): ?>
        <p>Fin du parcours.</p>
    <?php endif; ?>
    <div class="choix">
        <?php foreach (($scene['choix'] ?? []) as $nom => $option): ?>
            <form method="post" action="routeur.php?page=jeu">
                <input type="hidden" name="action" value="choisir">
                <button name="choix" value="<?= afficherTexte($nom) ?>"><?= afficherTexte($option['label'] ?? '') ?></button>
            </form>
        <?php endforeach; ?>
    </div>
</article>
<aside>
    <h2>Ta partie</h2>
    <p>Joueur : <?= afficherTexte($_SESSION['pseudo'] ?? 'Visiteur') ?></p>
    <p>Inventaire : <?= afficherTexte(implode(', ', $inventaire) ?: 'Aucun objet pour le moment.') ?></p>
    <p role="status"><?= afficherTexte($message) ?></p>
    <form method="post" action="routeur.php?page=jeu">
        <button name="action" value="recommencer">Recommencer cette variante</button>
    </form>
    <p>Cette variante conserve la progression dans la session. Le jeu principal montre en plus la sauvegarde dans un fichier JSON.</p>
</aside>
