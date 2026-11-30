<?php
// MODÈLE SQL : mêmes noms de fonctions que dans modele-json.php.
// Seule la manière de conserver les tâches change.
function connexion() {
    $base = new PDO('sqlite:../../data/taches.sqlite');
    // IF NOT EXISTS conserve la table et les tâches déjà présentes.
    $base->exec('CREATE TABLE IF NOT EXISTS taches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titre TEXT,
        faite INTEGER DEFAULT 0
    )');
    return $base;
}

// READ : lire les lignes de la table.
function lireTaches() {
    $base = connexion();
    $requete = $base->query('SELECT id, titre, faite FROM taches ORDER BY id');
    return $requete->fetchAll(PDO::FETCH_ASSOC);
}

// CREATE : ajouter une ligne. SQLite choisit son id.
function ajouterTache($titre, $faite) {
    $base = connexion();
    $requete = $base->prepare('INSERT INTO taches (titre, faite) VALUES (:titre, :faite)');
    $requete->execute(['titre' => $titre, 'faite' => $faite]);
}

// UPDATE : WHERE id cible une seule tâche.
function modifierTache($id, $titre, $faite) {
    $base = connexion();
    $requete = $base->prepare('UPDATE taches SET titre = :titre, faite = :faite WHERE id = :id');
    $requete->execute(['titre' => $titre, 'faite' => $faite, 'id' => $id]);
}

// DELETE : supprimer seulement la ligne choisie.
function supprimerTache($id) {
    $base = connexion();
    $requete = $base->prepare('DELETE FROM taches WHERE id = :id');
    $requete->execute(['id' => $id]);
}
