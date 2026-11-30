<?php
// Une suppression vient du formulaire POST de la liste.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int) ($_POST['id'] ?? 0);
    $donnees = json_decode(file_get_contents('../../taches.json'), true);
    $aGarder = [];
    foreach ($donnees['taches'] as $tache) {
        if ($tache['id'] != $id) {
            $aGarder[] = $tache;
        }
    }
    $donnees['taches'] = $aGarder;
    file_put_contents('../../taches.json', json_encode($donnees, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}
header('Location: index.php');
exit;
