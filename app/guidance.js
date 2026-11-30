'use strict';
// Repères du premier parcours : toujours disponibles, sans imposer une durée.
function firstSteps(){
 const panel=document.createElement('section');panel.className='panel first-steps';panel.id='firstSteps';
 panel.innerHTML='<h2>Je découvre le projet : par où commencer ?</h2><p>Tu vas créer un site où le lecteur choisit la suite d’une histoire. Tu apprendras les outils en construisant une petite aventure, puis tu l’enrichiras.</p><ol><li><strong>Mon dossier.</strong> Crée un dossier à ton nom. Il conserve ton travail sur cet ordinateur.</li><li><strong>Je prépare mon jeu.</strong> Le cahier des charges te pose des questions simples. Il t’aide à prévoir la suite sans déjà connaître la programmation.</li><li><strong>J’imagine et je prévois.</strong> Les ateliers W01 à W03 t’aident à écrire, développer les personnages et dessiner les choix. Complète ton cahier des charges au fil des décisions.</li><li><strong>Je construis.</strong> Le laboratoire sert aux essais courts des cours. Le studio sert à ton site complet : fichiers, médias, serveur PHP et base de données.</li><li><strong>Je vérifie et j’emporte.</strong> Joue les chemins, conserve les preuves et utilise « Emporter tout mon projet ZIP ». Pour le professeur, utilise « Préparer ma remise ZIP » ou l’export de l’atelier demandé.</li></ol><p><strong>En panne ?</strong> « Mon fil rouge du projet » rappelle tes décisions et propose une prochaine action. Le lexique explique les mots. Tu peux revenir sur chaque étape.</p><div class="toolbar"><button id="beginnerCreate">'+(project?'Revoir mon dossier':'1. Créer mon dossier')+'</button><button id="beginnerLesson" class="primary">'+(project?'Préparer mon cahier des charges':'Découvrir les questions du projet')+'</button></div>';
 content.querySelector('.intro').after(panel);
 $('#beginnerCreate').onclick=()=>{if(project)navigate('brief');else $('#newDialog').showModal();};
 $('#beginnerLesson').onclick=()=>navigate('brief');
}
function confirmReplacement(title,description,action){
 $('#suiteDialogBody').innerHTML='<h2>'+E(title)+'</h2><p>'+E(description)+'</p><p>Si tu veux garder une copie, annule puis utilise « Emporter tout mon projet ZIP ».</p><div class="toolbar"><button id="keepCurrent">Garder mon travail actuel</button><button class="primary" id="replaceCurrent">Remplacer</button></div>';
 $('#keepCurrent').onclick=()=>$('#suiteDialog').close();
 $('#replaceCurrent').onclick=()=>{$('#suiteDialog').close();action();};
 $('#suiteDialog').showModal();
}
function courseProjectBridge(){
 if(!['L21','L24','L27','L29'].includes(LESSONS[lessonIndex].id))return;
 const box=document.createElement('section');box.className='note';box.innerHTML='<h2>Essayer dans un vrai site</h2><p>Le laboratoire montre un extrait. Pour tester une page, un formulaire ou la sauvegarde entre deux visites, ouvre ton studio : « Créer mes fichiers depuis mon scénario », puis « Lancer le rendu ». Le serveur PHP est déjà fourni. Les aides de l’éditeur ne remplacent pas l’exécution.</p><div class="toolbar"><button id="lessonStudio">Ouvrir mon studio de création</button><button id="lessonServerExample">Copier la référence PHP approfondie</button></div><p>Le studio commence par une version simple, avec des chemins relatifs et des if. La référence approfondie est copiée dans un dossier de ton choix avec sa notice ; elle montre ensuite davantage de protections, sans imposer son architecture à ton travail.</p>';
 $('#part-exemples').append(box);$('#lessonStudio').onclick=()=>navigate('ide');
 $('#lessonServerExample').onclick=async()=>{try{const file=await api('example');if(file)toast('Projet exemple copié dans '+file);}catch(e){toast(e.message);}};
}
