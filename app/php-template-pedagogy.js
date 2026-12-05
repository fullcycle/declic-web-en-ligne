'use strict';
const PHP_TEMPLATES=[
{title:'Afficher avec le short echo',why:'<?= uneExpression ?> est une manière courte d’écrire <?php echo uneExpression; ?>. PHP produit le HTML, puis le navigateur l’affiche.',code:`<?php $nom = 'Mira'; ?>
<h1>Bienvenue <?= $nom ?> !</h1>
<p>Cette ligne est du HTML ; seul le nom vient de PHP.</p>`,result:'Le titre affiche Bienvenue Mira !'},
{title:'Choisir un affichage avec des accolades',why:'Les accolades regroupent les instructions d’un if ou d’un else. echo permet ici d’envoyer un petit morceau de HTML.',code:`<?php
$aUneCle = true;
if ($aUneCle) {
  echo '<p>Tu peux ouvrir la porte.</p>';
} else {
  echo '<p>Il faut chercher une clé.</p>';
}
?>`,result:'Change true en false et observe le paragraphe affiché.'},
{title:'Placer if / endif dans le HTML',why:'La syntaxe avec deux-points permet de laisser le HTML hors des chaînes. endif; ferme ce if. Elle fait le même choix que les accolades.',code:`<?php $aUneCle = true; ?>
<h2>Devant la porte</h2>
<?php if ($aUneCle): ?>
  <button>Ouvrir la porte</button>
<?php else: ?>
  <p>Cherche une clé avant de continuer.</p>
<?php endif; ?>`,result:'Un seul des deux morceaux de HTML apparaît.'},
{title:'Répéter avec foreach / endforeach',why:'foreach parcourt une collection. Ici, un élément de liste HTML est produit pour chaque objet du joueur.',code:`<?php $inventaire = ['carte', 'clé', 'lampe']; ?>
<h2>Mon inventaire</h2>
<ul>
<?php foreach ($inventaire as $objet): ?>
  <li><?= $objet ?></li>
<?php endforeach; ?>
</ul>`,result:'Ajoute un objet dans le tableau : un li supplémentaire apparaît.'},
{title:'Compter avec for / endfor',why:'for répète un bloc avec un compteur. Les deux-points commencent le bloc et endfor; le termine. Avec des accolades, tu écrirais for (...) { ... }.',code:`<h2>Choisis un chapitre</h2>
<?php for ($numero = 1; $numero <= 3; $numero++): ?>
  <button>Chapitre <?= $numero ?></button>
<?php endfor; ?>`,result:'Les trois boutons portent les nombres 1, 2 et 3.'},
{title:'Répéter avec while / endwhile',why:'while répète tant qu’une condition est vraie. Le compteur change dans le bloc pour que la boucle puisse se terminer.',code:`<?php $vie = 3; ?>
<ul>
<?php while ($vie > 0): ?>
  <li>Il reste <?= $vie ?> points de vie.</li>
  <?php $vie--; ?>
<?php endwhile; ?>
</ul>`,result:'Le texte affiche 3, puis 2, puis 1. endwhile; est un mot-clé complet ; end seul ne ferme pas la boucle.'},
{title:'Transmettre une donnée PHP à JavaScript',why:'PHP s’exécute d’abord sur le serveur. json_encode transforme sa valeur en une valeur écrite correctement pour JavaScript. Le navigateur exécute ensuite le script reçu.',code:`<?php $nom = 'Mira'; $objets = ['carte', 'clé']; ?>
<p id="message"></p>
<script>
  const nom = <?= json_encode($nom) ?>;
  const inventaire = <?= json_encode($objets) ?>;
  document.querySelector('#message').textContent =
    nom + ' possède ' + inventaire.length + ' objets.';
</script>`,result:'Dans une page du studio, le navigateur affiche Mira possède 2 objets. Le laboratoire PHP montre le HTML et JavaScript produits : il ne les exécute pas comme une page HTTP.'},
{title:'Garder les paragraphes de mon récit',why:'Dans un texte, un retour à la ligne est un caractère. HTML rassemble les espaces et retours à la ligne. htmlspecialchars affiche le texte sans le prendre pour des balises ; nl2br ajoute ensuite des balises br pour conserver les retours visibles.',code:`<?php
$texte = "La gare s’éteint.\n\nUne luciole appelle à l’aide.";
?>
<h2>Mon récit</h2>
<p><?= nl2br(htmlspecialchars($texte)) ?></p>`,result:'Les deux paragraphes restent séparés. Enlève seulement nl2br puis compare. Pour des paragraphes HTML plus détaillés, tu pourras ensuite créer plusieurs éléments p.'}
];
function installPHPTemplates(){if(LESSONS[lessonIndex].phase!=='PHP & données')return;const box=document.createElement('details');box.className='definition-panel';box.id='phpTemplates';box.innerHTML='<summary>PHP dans le HTML : afficher, choisir et répéter</summary><p>Deux écritures possibles, le même raisonnement. Choisis celle que tu comprends. Ces exemples utilisent des valeurs écrites dans le code pour observer une notion à la fois.</p><div id="phpTemplateTabs" class="workshop-tabs"></div><div id="phpTemplateBody"></div>';document.querySelector('.lesson-body').append(box);let selected=0;function draw(){const t=PHP_TEMPLATES[selected];$('#phpTemplateTabs').innerHTML=PHP_TEMPLATES.map((t,i)=>'<button data-template="'+i+'" class="'+(i===selected?'active':'')+'">T'+(i+1)+' · '+E(t.title)+'</button>').join('');$('#phpTemplateBody').innerHTML='<h2>'+E(t.title)+'</h2><p>'+E(t.why)+'</p><pre class="code">'+E(t.code)+'</pre><p><strong>À observer :</strong> '+E(t.result)+'</p><div class="toolbar"><button id="copyPHPTemplate">Copier cet exemple</button><button id="tryPHPTemplate" class="primary">Essayer dans le laboratoire PHP</button></div>';getMonaco().then(m=>m.editor.colorize(t.code,'php',{})).then(html=>{const pre=$('#phpTemplateBody pre');if(pre){pre.innerHTML=html.replace(/&nbsp;|&#160;|\u00a0/g,' ').replace(/<br\s*\/?\s*>/gi,'\n');pre.classList.add('monaco-editor','vs-dark');}}).catch(()=>{});document.querySelectorAll('[data-template]').forEach(b=>b.onclick=()=>{selected=+b.dataset.template;draw();});$('#copyPHPTemplate').onclick=()=>navigator.clipboard.writeText(t.code).then(()=>toast('Exemple copié.')).catch(()=>toast('Sélectionne le code et utilise Ctrl+C.'));$('#tryPHPTemplate').onclick=()=>{if(!project){toast('Crée un dossier pour conserver ton essai.');return;}const use=()=>{labLang='php';project.code.php=t.code;changed();navigate('lab');};if(project.code.php?.trim()&&project.code.php!==t.code)confirmReplacement('Remplacer mon essai PHP ?', 'Cet exemple remplacera uniquement l’essai PHP du laboratoire.',use);else use();};}draw();}
