<article>
    <h2>Une histoire à explorer</h2>
    <p>Chaque décision ouvre un autre chemin. Qui sera le héros de ta prochaine partie ?</p>
    <p><a href="routeur.php?page=arrivee">Choisir mon pseudo et commencer</a></p>
    <p><a href="routeur.php?page=jeu">Reprendre le parcours de cette session</a></p>
</article>
<aside>
    <h2>Entrer dans l’aventure</h2>
    <form method="post" action="routeur.php?page=arrivee">
        <label for="pseudoAccueil">Ton pseudo</label>
        <input id="pseudoAccueil" name="pseudo" maxlength="40" required autocomplete="nickname">
        <button type="submit">Commencer une nouvelle partie</button>
    </form>
    <p>Commencer remet la scène et les objets de cette variante à leur état initial.</p>
</aside>
