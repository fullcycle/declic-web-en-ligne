'use strict';
const $=selector=>document.querySelector(selector),parameters=new URLSearchParams(location.search),projectId=parameters.get('project');
const studioId=()=>projectId;let ideDatabase='atelier.sqlite';
async function api(name,...args){const result=await desktop[name](...args);if(!result.ok)throw Error(result.error);return result.value;}
let externalEditor=null,externalFile='',externalDirty=false,externalTimer=null,externalWrites=Promise.resolve(),externalOpening=Promise.resolve(),externalLocked=false;
const externalSavedValues=new Map();
let externalOptionsReceived=false;
desktop.onEditorOptions(options=>{externalOptionsReceived=true;setExternalEditorOptions(options);});
function externalStatus(message,error=false){$('#externalStatus').textContent=message;$('#externalStatus').classList.toggle('error',error);}
async function saveExternalCurrent(force=false){
 clearTimeout(externalTimer);if(!externalEditor)return externalWrites;
 // Une demande explicite prend toujours le texte présent, même si le drapeau
 // de modification a été remis à zéro par une autre écriture en cours.
 const file=externalFile,value=externalEditor.getValue();
 if(!force&&!externalDirty&&externalSavedValues.get(file)===value)return externalWrites;
 const write=externalWrites.catch(()=>{}).then(()=>api('ideWrite',projectId,file,value));externalWrites=write;
 try{await write;externalSavedValues.set(file,value);if(externalFile===file&&externalEditor?.getValue()===value){externalDirty=false;externalStatus('Enregistré · '+file);}}
 catch(e){if(externalFile===file)externalDirty=true;externalStatus('Écriture à terminer : '+e.message,true);throw e;}
}
async function flushExternal(closing=false){
 await externalOpening;
 // Capturer la dernière frappe avant le changement d’options de l’éditeur.
 const saving=saveExternalCurrent(true);
 if(closing){externalLocked=true;externalEditor?.updateOptions({readOnly:true});$('#externalFiles').disabled=true;}
 await saving;await externalWrites;
}
function openExternalFile(name){externalOpening=externalOpening.catch(()=>{}).then(async()=>{await saveExternalCurrent();const value=await api('ideRead',projectId,name);externalEditor?.dispose();externalEditor=null;$('#externalEditor').innerHTML='';externalFile=name;externalEditor=await createCodeEditor($('#externalEditor'),value,name);externalEditor.updateOptions({readOnly:externalLocked});externalDirty=false;externalEditor.onDidChangeModelContent(()=>{externalDirty=true;externalStatus('Modification en cours · '+externalFile);clearTimeout(externalTimer);externalTimer=setTimeout(()=>saveExternalCurrent().catch(()=>{}),600);});externalEditor.addCommand(monaco.KeyMod.CtrlCmd|monaco.KeyCode.KeyS,()=>flushExternal().catch(()=>{}));$('#externalFiles').value=name;externalStatus('Fichier ouvert · '+name);});return externalOpening;}
async function refreshExternalFiles(preferred){const files=(await api('ideList',projectId)).filter(file=>file.editable);const select=$('#externalFiles');select.innerHTML='';for(const file of files){const option=document.createElement('option');option.value=file.name;option.textContent=file.name;select.append(option);}const name=files.some(f=>f.name===preferred)?preferred:files.some(f=>f.name===externalFile)?externalFile:files[0]?.name;select.disabled=!name;if(name&&name!==externalFile)await openExternalFile(name);else if(name)select.value=name;else externalStatus('Crée d’abord un fichier texte dans la fenêtre principale.');}
desktop.onEditorFlush(async({nonce,closing})=>{try{await flushExternal(closing);await api('editorFlushAck',nonce,null);}catch(e){await api('editorFlushAck',nonce,e.message).catch(()=>{});}});
desktop.onEditorSaveError(message=>{externalLocked=false;externalEditor?.updateOptions({readOnly:false});$('#externalFiles').disabled=false;externalStatus('Sauvegarde à terminer : '+message,true);});
$('#externalFiles').onchange=()=>openExternalFile($('#externalFiles').value).catch(e=>externalStatus(e.message,true));
$('#externalRefresh').onclick=async()=>{try{await flushExternal();await refreshExternalFiles(externalFile);}catch(e){externalStatus(e.message,true);}};
$('#externalSave').onclick=()=>flushExternal().catch(e=>externalStatus(e.message,true));$('#externalClose').onclick=async()=>{try{$('#externalClose').disabled=true;await flushExternal();window.close();}catch(e){$('#externalClose').disabled=false;externalStatus('Sauvegarde à terminer : '+e.message,true);}};
addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='s'){event.preventDefault();flushExternal().catch(e=>externalStatus(e.message,true));}},true);
(async()=>{try{let saved=null;try{saved=await api('open',projectId);}catch{}if(!externalOptionsReceived){let initial=saved?.editorOptions;try{if(parameters.has('editorOptions'))initial=JSON.parse(parameters.get('editorOptions'));}catch{}setExternalEditorOptions(initial);}await refreshExternalFiles(parameters.get('file'));await api('editorReady',null);}catch(e){externalStatus('Ouverture impossible : '+e.message,true);await api('editorReady',e.message).catch(()=>{});}})();
