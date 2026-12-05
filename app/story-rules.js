(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.StoryRules=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const MAX_OBJECT_NAME=120;
function prepareRule(ajout='',besoin=''){
 const rule={};
 for(const [key,value] of Object.entries({ajout,besoin})){
  if(typeof value!=='string'||value.trim().length>MAX_OBJECT_NAME)throw Error('Écris un nom d’objet de 120 caractères maximum.');
  const name=value.trim();if(name)rule[key]=name;
 }
 return rule;
}
function withRule(choice,rule){
 const result={...choice};delete result.ajout;delete result.besoin;
 return Object.assign(result,prepareRule(rule.ajout||'',rule.besoin||''));
}
function previewChoice(choice,rule){
 const value=withRule(choice,rule);
 return {label:value.label,destination:value.target,effetNarratif:value.effect||'',...prepareRule(value.ajout||'',value.besoin||'')};
}
function evaluateChoice(choice,inventory,rule=prepareRule(choice.ajout||'',choice.besoin||'')){
 if(!Array.isArray(inventory)||inventory.some(item=>typeof item!=='string'))throw Error('Le sac doit être une liste de noms d’objets.');
 const bag=[...inventory],value=prepareRule(rule.ajout||'',rule.besoin||'');
 if(value.besoin&&!bag.includes(value.besoin))return {allowed:false,destination:null,inventory:bag,message:'Il te manque : '+value.besoin+'.'};
 if(value.ajout&&!bag.includes(value.ajout))bag.push(value.ajout);
 return {allowed:true,destination:choice.target,inventory:bag,message:'Choix autorisé : le joueur arrive en '+choice.target+'.'};
}
function patchHistory(history,sceneId,choice,rule){
 if(!history||typeof history!=='object'||Array.isArray(history)||!history.scenes||typeof history.scenes!=='object')throw Error('Ce JSON utilise une autre organisation. Compare-le avec ta carte avant de modifier sa règle. Aucun fichier n’a été remplacé.');
 const scene=history.scenes[sceneId];
 if(!scene||!scene.choix||typeof scene.choix!=='object'||Array.isArray(scene.choix))throw Error('Cette scène n’est pas rangée comme dans le modèle. Aucun fichier n’a été remplacé.');
 const matches=Object.entries(scene.choix).filter(([,candidate])=>candidate&&candidate.label===choice.label&&candidate.destination===choice.target);
 if(matches.length!==1)throw Error('Le choix du JSON ne correspond pas exactement à celui de la carte. Compare son texte et sa destination dans le studio. Aucun fichier n’a été remplacé.');
 if(history.objets!==undefined&&(!Array.isArray(history.objets)||history.objets.some(item=>typeof item!=='string')))throw Error('La liste objets a été personnalisée. Complète la règle dans le studio pour conserver ton organisation.');
 const result=JSON.parse(JSON.stringify(history)),[key]=matches[0],value=prepareRule(rule.ajout||'',rule.besoin||'');
 delete result.scenes[sceneId].choix[key].ajout;delete result.scenes[sceneId].choix[key].besoin;
 Object.assign(result.scenes[sceneId].choix[key],value);
 result.objets=[...new Set([...(result.objets||[]),...Object.values(value)])];
 return {history:result,key,before:JSON.parse(JSON.stringify(scene.choix[key])),after:result.scenes[sceneId].choix[key]};
}
return {MAX_OBJECT_NAME,prepareRule,withRule,previewChoice,evaluateChoice,patchHistory};
});
