'use strict';
function installStudioLayout(){
 const shell=$('.studio-shell'),controls=document.createElement('div');controls.className='studio-layout-controls';
 controls.innerHTML='<label for="studioLayout">Disposition des volets<select id="studioLayout"><option value="code">Code à gauche, rendu à droite</option><option value="preview">Rendu à gauche, code à droite</option><option value="stack">Volets empilés</option></select></label><p>Sur plusieurs écrans : utilise « Détacher le code », « Détacher l’aperçu » ou « Détacher la console ». Tu peux déplacer et redimensionner ces fenêtres. Le projet reste dans la fenêtre principale ; pendant l’édition détachée, son aperçu de code reste en lecture seule. Fermer la fenêtre de code enregistre puis rattache l’éditeur.</p><button id="resetStudioLayout">Revenir à la disposition de départ</button>';
 shell.before(controls);$('#studioLayout').value=['code','preview','stack'].includes(project.studioLayout)?project.studioLayout:'code';
 function apply(save=true){const value=$('#studioLayout').value;shell.dataset.layout=value;project.studioLayout=value;if(save)changed();requestAnimationFrame(updateIDEBounds);}
 $('#studioLayout').onchange=()=>apply();$('#resetStudioLayout').onclick=()=>{$('#studioLayout').value='code';shell.classList.remove('focus-editor');$('#ideFocus').textContent='Agrandir l’éditeur';apply();};apply(false);
}
function rememberPosition(){if(!project)return;project.resume=DeclicPosition.capture({page,lessonIndex,lessonTab,notionIndex,workshopIndex,briefIndex,selectedScene,ideActive,graphZoom},{scenes:project.scenes});}
function restorePosition(){if(!project)return;const saved=DeclicPosition.normalize(project.resume,{scenes:project.scenes});({page,lessonIndex,lessonTab,notionIndex,workshopIndex,briefIndex,selectedScene,ideActive,graphZoom}=saved);}

function releaseIDE(){clearTimeout(ideTimer);ideOpenRequest++;const detached=ideDetachedId;ideCodeDetached=false;ideDetachedId=null;if(detached)api('ideEditorClose',detached).catch(e=>toast('La fenêtre du projet précédent reste ouverte : '+e.message));if(ideEditor){ideEditor.dispose();ideEditor=null;}if(databaseEditor){databaseEditor.dispose();databaseEditor=null;}ideTabs=[];ideSelected=null;ideActive='public/index.php';ideLoading=false;}
