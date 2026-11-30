<?php
// MODÈLE JSON : ces fonctions lisent et modifient les données.
// index.php est dans public : ../ remonte au dossier de l’atelier.
function lireDonnees() {
    $texte = file_get_contents('../taches.json');
    return json_decode($texte, true);
}

function enregistrerDonnees($donnees) {
    $texte = json_encode($donnees, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    file_put_contents('../taches.json', $texte);
}

// READ : obtenir la liste, sans la modifier.
function lireTaches() {
    $donnees = lireDonnees();
    return $donnees['taches'];
}

// CREATE : ajouter une tâche avec un numéro qui lui appartient.
function ajouterTache($titre, $faite) {
    $donnees = lireDonnees();
    $donnees['taches'][] = [
        'id' => $donnees['prochainId'],
        'titre' => $titre,
        'faite' => $faite
    ];
    $donnees['prochainId'] = $donnees['prochainId'] + 1;
    enregistrerDonnees($donnees);
}

// UPDATE : retrouver la tâche par son id, puis changer ses valeurs.
function modifierTache($id, $titre, $faite) {
    $donnees = lireDonnees();
    foreach ($donnees['taches'] as $position => $tache) {
        if ($tache['id'] == $id) {
            $donnees['taches'][$position]['titre'] = $titre;
            $donnees['taches'][$position]['faite'] = $faite;
        }
    }
    enregistrerDonnees($donnees);
}

// DELETE : reconstruire une liste qui ne contient plus la tâche choisie.
function supprimerTache($id) {
    $donnees = lireDonnees();
    $aGarder = [];
    foreach ($donnees['taches'] as $tache) {
        if ($tache['id'] != $id) {
            $aGarder[] = $tache;
        }
    }
    $donnees['taches'] = $aGarder;
    enregistrerDonnees($donnees);
}
