(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DeclicPosition=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const pages=new Set(['home','course','workshops','brief','story','lab','ide','mockup','tests','teacher','guided','learning']);
const tabs=new Set(['comprendre','exemples','entrainement','memo']);
const identifier=/^[A-Za-z][A-Za-z0-9_-]{0,24}$/;
function bounded(value,min,max,fallback=0){return typeof value==='number'&&Number.isFinite(value)?Math.max(min,Math.min(max,Math.trunc(value))):fallback;}
function relativeFile(value){return typeof value==='string'&&value.length<=220&&!/[\\:\u0000-\u001f]/.test(value)&&!value.startsWith('/')&&value.split('/').every(part=>part&&!part.startsWith('.'));}
function normalize(value,context){
 const input=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
 const sceneList=Array.isArray(context?.scenes)?context.scenes.map(scene=>typeof scene==='string'?scene:scene?.id).filter(id=>typeof id==='string'&&identifier.test(id)):null;
 const requestedScene=typeof input.selectedScene==='string'&&identifier.test(input.selectedScene)?input.selectedScene:'S1';
 const selectedScene=sceneList?.length&&!sceneList.includes(requestedScene)?sceneList[0]:requestedScene;
 return {
  page:pages.has(input.page)?input.page:'home',
  lessonIndex:bounded(input.lessonIndex,0,33),
  lessonTab:tabs.has(input.lessonTab)?input.lessonTab:'comprendre',
  notionIndex:bounded(input.notionIndex,0,15),
  workshopIndex:bounded(input.workshopIndex,0,5),
  briefIndex:bounded(input.briefIndex,0,19),
  selectedScene,
  ideActive:input.ideActive===''?'':relativeFile(input.ideActive)?input.ideActive:'public/index.php',
  graphZoom:typeof input.graphZoom==='number'&&Number.isFinite(input.graphZoom)?Math.max(0.05,Math.min(1.5,input.graphZoom)):null
 };
}
function capture(state,context){return normalize(state,context);}
return {normalize,capture};
});
