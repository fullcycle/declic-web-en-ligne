<article>
    <h2>Comment t’appelles-tu dans cette aventure ?</h2>
    <p>Ton pseudo est conservé dans ta session sur ce navigateur.</p>
    <form method="post" action="routeur.php?page=arrivee">
        <label for="pseudoArrivee">Ton pseudo</label>
        <input id="pseudoArrivee" name="pseudo" maxlength="40" required autocomplete="nickname" value="<?= afficherTexte($_SESSION['pseudo'] ?? '') ?>">
        <button type="submit">Commencer une nouvelle partie</button>
    </form>
    <p role="status"><?= afficherTexte($message) ?></p>
    <p>Une nouvelle partie repart du début, avec un inventaire vide.</p>
</article>
