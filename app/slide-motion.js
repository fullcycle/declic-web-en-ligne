(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DeclicSlideMotion=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const CYCLE=6.4,NS='http://www.w3.org/2000/svg',active=new WeakMap();
function route(id,points,focus,label,pathIndex){return Object.freeze({id,points:Object.freeze(points.map(([x,y])=>Object.freeze({x,y}))),focus:Object.freeze({x:focus[0],y:focus[1],width:focus[2],height:focus[3]}),label,...(Number.isInteger(pathIndex)?{pathIndex}:{})});}
const routes={
 overview:[route('du-carnet-au-jeu',[[282,205],[378,205],[475,205]],[490,95,270,225],'Le récit devient une scène jouable.',0)],
 brief:[route('du-besoin-a-la-preuve',[[390,203],[452,203],[515,203]],[537,98,225,241],'Relier ce que veut le joueur au résultat à montrer.',0)],
 idea:[route('personnage-but',[[235,194],[257,160],[280,126]],[280,65,218,95],'Partir de la personne qui agit.',0),route('but-obstacle',[[500,115],[545,143],[590,172]],[496,175,238,95],'Donner une direction à son envie.',1),route('obstacle-recit',[[550,288],[522,307],[495,326]],[280,286,218,91],'Un obstacle donne une raison de choisir.',2)],
 story:[route('du-passage-au-choix',[[575,226],[610,212.5],[645,199]],[595,100,169,94],'Un passage du récit prépare une décision.',0)],
 arc:[route('attitude-decision',[[225,225],[275,225],[325,225]],[333,135,164,151],'La tension conduit à une décision.',0),route('decision-changement',[[505,225],[549.5,225],[594,225]],[610,115,120,235],'La décision transforme la suite.',1)],
 flow:[route('depart-decision',[[220,207],[275,207],[330,207]],[320,110,200,194],'Le lecteur atteint le moment du choix.',0),route('choix-aider',[[505,178],[565.5,144.5],[626,111]],[641,63,155,85],'Aider conduit à cette fin.',1),route('choix-partir',[[505,237],[565.5,274.5],[626,312]],[641,288,155,85],'Partir conduit à une autre fin.',2)],
 layout:[route('du-dessin-a-la-page',[[328,211],[380,211],[432,211]],[471,73,292,266],'Retrouver la même organisation dans la page.',0)],
 files:[route('retrouver-page',[[304,210],[359,154.5],[414,99]],[441,58,248,76],'Le dossier permet de retrouver la page.',0),route('retrouver-style',[[304,221],[359,221],[414,221]],[441,182,248,76],'Le style garde sa place et son nom.',1),route('retrouver-images',[[304,232],[359,288],[414,344]],[441,306,248,76],'Les images ont aussi un chemin.',2)],
 html:[route('balises-rendu',[[332,222],[390.5,222],[449,222]],[484,69,285,278],'Les balises organisent le contenu visible.',0)],
 css:[route('presentation-change',[[334,215],[402,215],[470,215]],[500,104,255,225],'Même contenu, autre présentation.',0)],
 boxes:[route('espace-gauche',[[172,208],[188.5,208],[205,208]],[148,103,544,213],'L’espace intérieur éloigne le texte du bord.',0),route('espace-droit',[[671,208],[654,208],[637,208]],[207,153,426,113],'Le contenu garde sa place dans la boîte.',1)],
 responsive:[route('ordinateur-tablette',[[398,223],[427,223],[427,215],[458,215]],[458,75,175,278],'La même scène se réorganise sur tablette.'),route('tablette-telephone',[[633,235],[655,235],[655,252],[679,252]],[679,152,112,199],'Les choix restent lisibles sur téléphone.')],
 accessibility:[route('touche-focus',[[590,179],[574.5,212],[559,245]],[115,222,200,66],'Le clavier place le focus sur le choix.',0)],
 variables:[route('valeur-entree',[[225,210],[272,210],[319,210]],[337,106,211,205],'La valeur entre dans la fonction.',0),route('valeur-sortie',[[564,210],[603,210],[642,210]],[660,150,127,122],'Le résultat revient au programme.',1)],
 event:[route('clic-reaction',[[334,194],[400,194],[466,194]],[500,75,272,244],'Un clic appelle la réaction prévue.',0)],
 inventory:[route('objets-et-etat',[[545,207],[586.5,207],[628,207]],[645,121,148,170],'Les objets obtenus font partie de l’état.',0)],
 json:[route('fiche-scene',[[375,213],[422.5,213],[470,213]],[503,78,246,120],'Le programme retrouve la fiche de la scène.',0)],
 request:[route('demande-vers-php',[[325,174],[404,174],[483,174]],[522,77,240,269],'La demande arrive au serveur PHP.',0),route('reponse-vers-navigateur',[[483,275],[404,275],[325,275]],[55,142,251,212],'Le résultat préparé revient au navigateur.',1)],
 form:[route('champ-vers-post',[[375,213],[425,213],[475,213],[533,213],[533,257]],[533,257,241,89],'Le nom du champ permet de retrouver sa réponse.')],
 session:[route('ticket-a',[[385,118],[440,118],[495,118]],[547,77,209,123],'Le ticket A retrouve la partie A.',0),route('ticket-b',[[385,307],[440,307],[495,307]],[547,223,209,123],'Le ticket B retrouve une autre partie.',1)],
 defaults:[route('valeur-absente',[[288,128],[345,128],[402,128]],[437,75,309,111],'Une valeur absente reçoit le remplacement.',0),route('zero-conserve',[[288,309],[345,309],[402,309]],[437,257,309,111],'Le nombre zéro reste une valeur présente.',1)],
 persistence:[route('ecrire-fichier',[[270,164],[316,164],[362,164]],[386,71,188,271],'Le fichier garde les informations écrites.',0),route('relire-fichier',[[594,240],[640.5,240],[687,240]],[697,169,113,107],'La lecture retrouve la même partie.',1)],
 function:[route('choix-vers-fonction',[[275,162],[313,162],[351,162]],[376,76,250,224],'La fonction reçoit le nom du choix.',0),route('return-vers-programme',[[493,352],[369.5,352],[246,352]],[61,274,160,98],'Return renvoie la destination au programme.',1)],
 engine:[route('fiche-vers-moteur',[[250,211],[301.5,211],[353,211]],[374,138,143,151],'La fonction retrouve la scène demandée.',0),route('moteur-vers-page',[[533,211],[567.5,211],[602,211]],[621,103,182,220],'Le texte et les choix de cette scène apparaissent.',1)],
 mvc:[route('url-controleur',[[420,55],[420,80.5],[420,106]],[300,115,240,103],'La route appelle une fonction du contrôleur.',0),route('controleur-modele',[[286,169],[246,169],[206,169]],[46,102,174,236],'Le contrôleur demande les données au modèle.',1),route('controleur-vue',[[556,169],[598,169],[640,169]],[644,104,164,222],'La vue présente les informations préparées.',2)],
 crud:[route('ajouter-puis-lire',[[128,84],[128,56],[330,56],[330,84]],[241,84,179,268],'Après l’ajout, on peut relire la tâche.'),route('lire-puis-modifier',[[330,84],[330,56],[532,56],[532,84]],[443,84,179,268],'Modifier change une tâche déjà présente.'),route('modifier-puis-retirer',[[532,84],[532,56],[734,56],[734,84]],[645,84,179,268],'Supprimer retire la tâche choisie.')],
 sql:[route('numero-vers-ligne',[[677,267],[664.5,267],[652,267]],[57,76,593,276],'Le numéro permet de retrouver une ligne.',0),route('lire-cases-ligne',[[110,176],[180,176],[300,176],[510,176],[565,176]],[70,142,565,54],'Une ligne rassemble le numéro, le titre et l’état.')],
 testing:[route('attendu-observe',[[361,208],[418,208],[475,208]],[503,81,261,232],'Comparer le résultat observé au résultat attendu.',0)],
 debugging:[route('suivre-destination',[[258,202],[326,202],[394,202]],[415,149,177,111],'Le texte du bouton et sa destination ont deux rôles.',0)],
 media:[route('image-vers-source',[[484,211],[524.5,211],[565,211]],[594,99,191,222],'La source accompagne le média utilisé.',0)],
 export:[route('archive-vers-usb',[[626,170],[665,144.5],[704,119]],[719,59,98,88],'Le ZIP complet permet de continuer ailleurs.',1),route('archive-vers-remise',[[626,277],[665,301],[704,325]],[701,298,125,88],'La remise présente une étape au professeur.',2)],
 present:[route('intention-code',[[392,253],[392,290],[533,290],[533,253]],[472,144,122,109],'Relier l’intention à la fonction qui agit.'),route('code-resultat',[[533,253],[533,290],[672,290],[672,253]],[612,144,121,109],'Montrer ensuite le résultat dans le jeu.')]
};
for(const list of Object.values(routes))Object.freeze(list);
function motionRoutes(sceneId){const id=Object.hasOwn(routes,sceneId)?sceneId:'overview';return {sceneId:id,cycleDuration:CYCLE,routes:routes[id],focusZones:routes[id].map(item=>item.focus)};}
function lengths(points){let total=0;const pieces=[];for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],length=Math.hypot(b.x-a.x,b.y-a.y);pieces.push({a,b,length,from:total});total+=length;}return {total,pieces};}
function frameAt(sceneId,time){const model=motionRoutes(sceneId),t=Number.isFinite(time)?Math.max(0,time):0,routeDuration=CYCLE/model.routes.length,routeIndex=Math.floor((t%CYCLE)/routeDuration),item=model.routes[routeIndex],phase=((t%CYCLE)-routeIndex*routeDuration)/routeDuration,progress=Math.min(1,phase/.84),geometry=lengths(item.points),distance=geometry.total*progress,trail=[item.points[0]];let point=item.points[0],angle=0;
 for(const piece of geometry.pieces){if(distance>=piece.from+piece.length){trail.push(piece.b);point=piece.b;angle=Math.atan2(piece.b.y-piece.a.y,piece.b.x-piece.a.x);continue;}const part=piece.length?(distance-piece.from)/piece.length:0;point={x:piece.a.x+(piece.b.x-piece.a.x)*part,y:piece.a.y+(piece.b.y-piece.a.y)*part};angle=Math.atan2(piece.b.y-piece.a.y,piece.b.x-piece.a.x);trail.push(point);break;}
 return {sceneId:model.sceneId,time:t,cycleDuration:CYCLE,routeIndex,progress,point:{x:point.x,y:point.y,angle},trail,route:item.points,focus:item.focus,label:item.label,arrived:progress===1,pathIndex:item.pathIndex,focusOpacity:progress===1?.88:.34+.15*Math.sin(t*4)};
}
function pathData(points){return points.map((point,index)=>(index?'L':'M')+point.x+' '+point.y).join(' ');}
function attach(svg,options={}){
 if(!svg||!svg.ownerDocument||typeof svg.appendChild!=='function')throw TypeError('Une illustration SVG locale est nécessaire.');active.get(svg)?.destroy();
 const global=typeof window!=='undefined'?window:globalThis,reduced=options.reducedMotion===true||options.gentleEffects===false||!!global.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 let destroyed=false,paused=false,raf=null,previousNow=null,previewTime=0,hasPlayed=false,lastFrame=null;
 const request=global.requestAnimationFrame?.bind(global),cancel=global.cancelAnimationFrame?.bind(global),document=svg.ownerDocument;
 const element=(name,attributes={})=>{const node=document.createElementNS(NS,name);for(const [key,value] of Object.entries(attributes))node.setAttribute(key,String(value));return node;};
 const overlay=element('g',{'class':'declic-motion-overlay','aria-hidden':'true','pointer-events':'none'}),focus=element('rect',{rx:13,fill:'none',stroke:'#edab25','stroke-width':6}),trace=element('path',{fill:'none',stroke:'#edab25','stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'}),packet=element('g',{'class':'declic-motion-packet'});
 packet.appendChild(element('circle',{r:15,fill:'#fffdf4',stroke:'#17284e','stroke-width':3}));packet.appendChild(element('rect',{x:-10,y:-7,width:20,height:14,rx:2,fill:'#ffd84b',stroke:'#17284e','stroke-width':2}));packet.appendChild(element('path',{d:'M-9-6L0 1 9-6',fill:'none',stroke:'#17284e','stroke-width':2}));
 const guide=element('g',{'class':'declic-motion-guide',transform:'translate(38 383)',stroke:'#17284e','stroke-width':2.5,fill:'none','stroke-linecap':'round'});guide.appendChild(element('circle',{cx:0,cy:-12,r:5,fill:'#ffd84b'}));guide.appendChild(element('path',{d:'M0-6V6M-6-1L0 0 6-3M0 6L-5 14M0 6L5 14'}));
 overlay.appendChild(focus);overlay.appendChild(trace);overlay.appendChild(packet);
 const paths=[...svg.querySelectorAll('path[marker-end]')];
 function paint(frame){lastFrame=frame;let point=frame.point;const source=Number.isInteger(frame.pathIndex)?paths[frame.pathIndex]:null;if(source?.getTotalLength&&source.getPointAtLength){try{const total=source.getTotalLength();if(total>0){const sampled=source.getPointAtLength(total*frame.progress);point={...point,x:sampled.x,y:sampled.y};}}catch{}}
  trace.setAttribute('d',pathData(frame.trail));packet.setAttribute('transform','translate('+point.x+' '+point.y+')');focus.setAttribute('x',Math.max(2,frame.focus.x-7));focus.setAttribute('y',Math.max(2,frame.focus.y-7));focus.setAttribute('width',Math.min(836-frame.focus.x+7,frame.focus.width+14));focus.setAttribute('height',frame.focus.height+14);focus.setAttribute('opacity',frame.focusOpacity.toFixed(3));overlay.setAttribute('data-route',String(frame.routeIndex));overlay.setAttribute('data-motion-time',frame.time.toFixed(3));overlay.setAttribute('data-arrived',String(frame.arrived));
 }
 function schedule(){if(!destroyed&&!paused&&!reduced&&request&&raf===null)raf=request(tick);}
 function tick(now){raf=null;if(destroyed||paused||reduced)return;let clock;try{clock=typeof options.clock==='function'?options.clock():{time:0,playing:false};}catch{clock={time:0,playing:false};}const playing=clock?.playing===true;
  if(playing){hasPlayed=true;paint(frameAt(options.sceneId,clock.time));overlay.setAttribute('data-preview','false');previousNow=now;schedule();return;}
  if(!hasPlayed&&options.preview!==false){if(previousNow!==null)previewTime+=Math.min(.1,Math.max(0,(now-previousNow)/1000));previousNow=now;paint(frameAt(options.sceneId,previewTime));overlay.setAttribute('data-preview','true');schedule();return;}
  previousNow=null;
 }
 const controller={pause(){paused=true;previousNow=null;if(raf!==null&&cancel)cancel(raf);raf=null;overlay.setAttribute('data-paused','true');},resume(){if(destroyed)return;paused=false;previousNow=null;overlay.setAttribute('data-paused','false');schedule();},destroy(){if(destroyed)return;destroyed=true;if(raf!==null&&cancel)cancel(raf);raf=null;overlay.remove();if(active.get(svg)===controller)active.delete(svg);},getFrame(){return lastFrame;}};
 active.set(svg,controller);if(!reduced){svg.appendChild(overlay);paint(frameAt(options.sceneId,0));schedule();}return controller;
}
return {motionRoutes,frameAt,attach,pathData,sceneIds:Object.keys(routes),cycleDuration:CYCLE};
});
