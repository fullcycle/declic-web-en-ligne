<?php
declare(strict_types=1);
function lireHistoire(string $fichier): array {
    $texte = file_get_contents($fichier);
    if ($texte === false) throw new RuntimeException('Histoire introuvable.');
    $h = json_decode($texte, true, 512, JSON_THROW_ON_ERROR);
    if (!is_array($h) || ($h['version'] ?? null) !== 1 || !is_array($h['scenes'] ?? null)
        || !is_array($h['objets'] ?? null) || !is_string($h['depart'] ?? null)
        || !isset($h['scenes'][$h['depart']])) throw new RuntimeException('Histoire invalide.');
    foreach ($h['scenes'] as $id => $s) {
        if (!is_string($id) || !preg_match('/^[A-Za-z][A-Za-z0-9_-]{0,24}$/D', $id)
            || !is_string($s['titre'] ?? null) || !is_string($s['texte'] ?? null)
            || !is_bool($s['fin'] ?? null) || !is_array($s['choix'] ?? null)) throw new RuntimeException('Scène mal définie.');
        foreach ($s['choix'] as $c) {
            if (!is_string($c['label'] ?? null) || !isset($h['scenes'][$c['destination'] ?? ''])) throw new RuntimeException('Destination de choix absente.');
            foreach (['besoin','ajout'] as $cle) if (isset($c[$cle]) && !in_array($c[$cle], $h['objets'], true)) throw new RuntimeException('Objet inconnu.');
        }
    }
    return $h;
}
function nouvellePartie(array $h): array { return ['version'=>1,'scene'=>$h['depart'],'inventaire'=>[]]; }
function validerPartie(mixed $p, array $h): array {
    if (!is_array($p) || ($p['version'] ?? null) !== 1 || !is_string($p['scene'] ?? null)
        || !isset($h['scenes'][$p['scene']]) || !is_array($p['inventaire'] ?? null)
        || !array_is_list($p['inventaire'])) throw new RuntimeException('Sauvegarde invalide. Garde une copie du fichier avant de le réparer.');
    foreach ($p['inventaire'] as $objet) if (!is_string($objet) || !in_array($objet, $h['objets'], true)) throw new RuntimeException('Objet invalide dans la sauvegarde.');
    if (count(array_unique($p['inventaire'])) !== count($p['inventaire'])) throw new RuntimeException('Inventaire avec doublons.');
    return $p;
}
function appliquerChoix(array $p, array $h, string $choix): array {
    $p = validerPartie($p, $h);
    $c = $h['scenes'][$p['scene']]['choix'][$choix] ?? null;
    if (!is_array($c)) throw new RuntimeException('Ce choix n’est pas autorisé dans cette scène.');
    if (isset($c['besoin']) && !in_array($c['besoin'], $p['inventaire'], true)) throw new RuntimeException('Il te manque : '.$c['besoin']);
    if (isset($c['ajout']) && !in_array($c['ajout'], $p['inventaire'], true)) $p['inventaire'][] = $c['ajout'];
    $p['scene'] = $c['destination'];
    return validerPartie($p, $h);
}
/* Un verrou stable protège toute la lecture-modification-écriture.
   L’histoire ne change jamais pendant une sauvegarde de partie. */
function transactionPartie(string $chemin, array $h, ?callable $modifier = null): array {
    $verrou = fopen($chemin.'.lock', 'c');
    if ($verrou === false || !flock($verrou, LOCK_EX)) throw new RuntimeException('Impossible de verrouiller la sauvegarde.');
    $temp = $chemin.'.tmp';
    try {
        $p = nouvellePartie($h);
        if (is_file($chemin)) {
            $texte = file_get_contents($chemin);
            if ($texte === false) throw new RuntimeException('Lecture impossible.');
            $p = validerPartie(json_decode($texte,true,512,JSON_THROW_ON_ERROR),$h);
        }
        if ($modifier !== null) {
            $p = validerPartie($modifier($p),$h);
            $texte = json_encode($p, JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
            $octets = file_put_contents($temp,$texte);
            if ($octets !== strlen($texte)) throw new RuntimeException('Écriture incomplète. Ancienne sauvegarde conservée.');
            if (is_file($chemin) && !copy($chemin,$chemin.'.bak')) throw new RuntimeException('Copie de sécurité impossible.');
            if (!rename($temp,$chemin)) throw new RuntimeException('Remplacement de la sauvegarde impossible.');
        }
        return $p;
    } finally {
        if (is_file($temp)) unlink($temp);
        flock($verrou,LOCK_UN);fclose($verrou);
    }
}
function html(string $texte): string { return htmlspecialchars($texte,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8'); }
