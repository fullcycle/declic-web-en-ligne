<?php
// CONTRÔLEUR : recevoir la demande, appeler le modèle, choisir la vue.
function liste($stockage, $message = '') {
    $titrePage = 'Mes tâches';
    $taches = lireTaches();
    require '../vues/entete.php';
    require '../vues/liste.php';
    require '../vues/pied.php';
}

function ajouter($stockage) {
    $titrePage = 'Ajouter une tâche';
    $actionFormulaire = 'ajouter';
    $tache = ['id' => 0, 'titre' => '', 'faite' => 0];
    $message = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $tache['titre'] = trim($_POST['titre'] ?? '');
        $tache['faite'] = isset($_POST['faite']) ? 1 : 0;
        if ($tache['titre'] === '') {
            $message = 'Écris le titre de la tâche.';
        } else {
            ajouterTache($tache['titre'], $tache['faite']);
            // Retourner à la liste évite de refaire l’ajout au rechargement.
            header('Location: index.php?stockage=' . $stockage);
            exit;
        }
    }
    require '../vues/entete.php';
    require '../vues/formulaire.php';
    require '../vues/pied.php';
}

function modifier($stockage) {
    $id = (int) ($_GET['id'] ?? 0);
    $tache = null;
    foreach (lireTaches() as $element) {
        if ($element['id'] == $id) {
            $tache = $element;
        }
    }
    if ($tache === null) {
        liste($stockage, 'Cette tâche n’existe plus.');
        return;
    }
    $titrePage = 'Modifier une tâche';
    $actionFormulaire = 'modifier';
    $message = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $tache['titre'] = trim($_POST['titre'] ?? '');
        $tache['faite'] = isset($_POST['faite']) ? 1 : 0;
        if ($tache['titre'] === '') {
            $message = 'Écris le titre de la tâche.';
        } else {
            modifierTache($id, $tache['titre'], $tache['faite']);
            header('Location: index.php?stockage=' . $stockage);
            exit;
        }
    }
    require '../vues/entete.php';
    require '../vues/formulaire.php';
    require '../vues/pied.php';
}

function supprimer($stockage) {
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        supprimerTache((int) ($_POST['id'] ?? 0));
    }
    header('Location: index.php?stockage=' . $stockage);
    exit;
}
