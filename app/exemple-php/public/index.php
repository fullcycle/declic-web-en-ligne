<?php
declare(strict_types=1);
require dirname(__DIR__).'/game.php';
$erreur = null;
try {
    $data = dirname(__DIR__).'/data';
    if (!is_dir($data.'/sessions') && !mkdir($data.'/sessions',0700,true) && !is_dir($data.'/sessions')) throw new RuntimeException('Dossier de sauvegarde non accessible en écriture.');
    ini_set('session.use_strict_mode','1');
    ini_set('session.gc_maxlifetime','2592000');
    session_save_path($data.'/sessions');
    session_set_cookie_params(['lifetime'=>2592000,'path'=>'/','httponly'=>true,'samesite'=>'Strict','secure'=>false]);
    if (!session_start()) throw new RuntimeException('Session indisponible.');
    $_SESSION['dossier'] ??= bin2hex(random_bytes(16));
    $_SESSION['csrf'] ??= bin2hex(random_bytes(32));
    $h = lireHistoire(dirname(__DIR__).'/histoire.json');
    $chemin = $data.'/partie-'.$_SESSION['dossier'].'.json';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        if (!is_string($_POST['csrf'] ?? null) || !hash_equals($_SESSION['csrf'],$_POST['csrf'])) throw new RuntimeException('Formulaire expiré. Recharge la page et réessaie.');
        $action = $_POST['action'] ?? null;
        if (!is_string($action)) throw new RuntimeException('Action invalide.');
        if ($action === 'choisir') {
            $choix = $_POST['choix'] ?? null;
            if (!is_string($choix)) throw new RuntimeException('Choix invalide.');
            transactionPartie($chemin,$h,fn($p)=>appliquerChoix($p,$h,$choix));
        } elseif ($action === 'recommencer') {
            transactionPartie($chemin,$h,fn($p)=>nouvellePartie($h));
        } elseif ($action === 'sauver') {
            transactionPartie($chemin,$h,fn($p)=>$p);
        } else throw new RuntimeException('Action inconnue.');
        header('Location: /?enregistre=1',true,303);exit;
    }
    $p = transactionPartie($chemin,$h);
    $scene = $h['scenes'][$p['scene']];
} catch (Throwable $e) { http_response_code(400); $erreur=$e->getMessage(); }
?><!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Le phare des brumes</title><link rel="stylesheet" href="style.css"></head>
<body><header><p>Une aventure dont tu es le héros</p><h1>Le phare des brumes</h1></header><main>
<?php if ($erreur !== null): ?>
<section role="alert"><h2>Une action demande ton attention</h2><p><?=html($erreur)?></p><a href="/">Recharger le jeu</a><p>Si le problème concerne le JSON, conserve sa copie et répare-le avant de rejouer. Les données se trouvent dans le dossier data, en dehors de public.</p></section>
<?php else: ?>
<article><p class="scene">Scène <?=html($p['scene'])?></p><h2><?=html($scene['titre'])?></h2><p><?=html($scene['texte'])?></p>
<?php if ($scene['fin']): ?><p><strong>Fin du parcours.</strong></p><?php endif ?>
<div class="choix"><?php foreach ($scene['choix'] as $id=>$c): $possible=!isset($c['besoin'])||in_array($c['besoin'],$p['inventaire'],true); ?>
<form method="post"><input type="hidden" name="csrf" value="<?=html($_SESSION['csrf'])?>"><input type="hidden" name="action" value="choisir"><input type="hidden" name="choix" value="<?=html($id)?>"><button <?=!$possible?'disabled':''?>><?=html($c['label'])?></button><?php if(!$possible): ?><p>Il te manque : <?=html($c['besoin'])?></p><?php endif ?></form>
<?php endforeach ?></div></article>
<aside><h2>Ton inventaire</h2><p><?=html($p['inventaire']?implode(', ',$p['inventaire']):'Aucun objet pour le moment.')?></p><p>Chaque choix valide est enregistré automatiquement pour cette session de navigateur. Pour reprendre, rouvre la même adresse avec le même navigateur.</p>
<form method="post"><input type="hidden" name="csrf" value="<?=html($_SESSION['csrf'])?>"><button name="action" value="sauver">Sauvegarder ma partie</button><button name="action" value="recommencer">Recommencer depuis le début</button></form>
<?php if(isset($_GET['enregistre'])): ?><p role="status">Partie enregistrée.</p><?php endif ?></aside>
<?php endif ?></main><footer>Prototype pédagogique local · HTML, CSS, PHP et JSON · Les deux onglets d’un même navigateur partagent la même session.</footer></body></html>
