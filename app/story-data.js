(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.StoryData=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const imagePattern=/^data:image\/(png|jpeg|webp|gif);base64,[a-zA-Z0-9+/=]+$/;
function validateIllustrations(value){if(value===undefined)return;if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).length>200||JSON.stringify(value).length>8000000)throw Error('Illustrations de scènes invalides ou trop volumineuses.');for(const [id,image] of Object.entries(value))if(!/^[A-Za-z][A-Za-z0-9_-]{0,24}$/.test(id)||!image||typeof image.src!=='string'||!imagePattern.test(image.src)||typeof image.alt!=='string'||image.alt.length>1000)throw Error('Illustration de scène invalide.');}
function assetName(id,image){validateIllustrations({[id]:image});const type=image.src.slice(11,image.src.indexOf(';'));return 'public/media/illustration-'+id+'.'+(type==='jpeg'?'jpg':type);}
function assets(project){validateIllustrations(project.sceneIllustrations);return Object.fromEntries(Object.entries(project.sceneIllustrations||{}).filter(([id])=>project.scenes.some(s=>s.id===id)).map(([id,image])=>[assetName(id,image),image]));}
function toHistory(project){
 validateIllustrations(project.sceneIllustrations);
 const rule=choice=>Object.fromEntries(['ajout','besoin'].filter(key=>choice[key]?.trim()).map(key=>[key,choice[key].trim()]));
 const objets=[...new Set(project.scenes.flatMap(scene=>scene.choices.flatMap(choice=>Object.values(rule(choice)))))];
 return {version:1,titre:project.submission?.titre||project.name,depart:project.scenes.find(scene=>scene.type==='debut')?.id||project.scenes[0].id,objets,scenes:Object.fromEntries(project.scenes.map(scene=>[scene.id,{titre:scene.title,texte:scene.text,fin:scene.type==='fin',...(project.sceneIllustrations?.[scene.id]?{illustration:{src:assetName(scene.id,project.sceneIllustrations[scene.id]).slice(7),alt:project.sceneIllustrations[scene.id].alt}}:{}),choix:Object.fromEntries(scene.choices.map((choice,index)=>['choix'+(index+1),{label:choice.label,destination:choice.target,effetNarratif:choice.effect,...rule(choice)}]))}]))};
}
function notebookImages(doc){const images=[];function visit(node){if(node?.type==='image'&&imagePattern.test(node.attrs?.src||''))images.push({src:node.attrs.src,alt:String(node.attrs.alt||'Illustration de mon récit').slice(0,1000)});(node?.content||[]).forEach(visit);}visit(doc);return images;}
return {toHistory,validateIllustrations,notebookImages,assetName,assets};
});
