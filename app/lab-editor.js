'use strict';
let labEditorInstance=null,labEditorGeneration=0,labEditorCleanup=null;
function disposeLabEditor(){
 labEditorGeneration++;
 if(labEditorCleanup){labEditorCleanup();labEditorCleanup=null;}
 if(labEditorInstance){const previous=labEditorInstance;labEditorInstance=null;previous.dispose();if(window.declicEditors?.labMonaco===previous)delete window.declicEditors.labMonaco;}
}
async function mountLabEditor(){
 disposeLabEditor();
 const generation=labEditorGeneration,proxy=document.querySelector('#codeEditor'),button=document.querySelector('#runCode'),language=labLang;
 if(!proxy||!button||page!=='lab')return;
 const current=()=>generation===labEditorGeneration&&proxy.isConnected&&button.isConnected&&page==='lab'&&labLang===language;
 const wrapper=proxy.closest('.code-numbered'),numbers=document.querySelector('#codeNumbers'),host=document.createElement('div');
 host.id='labMonaco';host.setAttribute('role','group');host.style.cssText='height:520px;min-height:300px;max-height:75vh;min-width:0;width:100%;border-radius:12px;overflow:hidden;';
 host.setAttribute('aria-label','Éditeur du laboratoire en '+({html:'HTML, CSS et JavaScript',js:'JavaScript',php:'PHP',sql:'SQL',json:'JSON'}[language]||language));
 (wrapper||proxy).before(host);
 const originalHidden=proxy.hidden,originalWrapperHidden=wrapper?.hidden,originalNumbersHidden=numbers?.hidden;
 proxy.hidden=true;if(wrapper)wrapper.hidden=true;if(numbers)numbers.hidden=true;button.disabled=true;
 const label=document.querySelector('label[for="codeEditor"]');if(label)label.htmlFor='labMonaco';
 let observer=null,proxyListener=null,changeListener=null;
 labEditorCleanup=()=>{observer?.disconnect();if(proxyListener)proxy.removeEventListener('input',proxyListener);changeListener?.dispose();host.remove();proxy.hidden=originalHidden;if(wrapper)wrapper.hidden=originalWrapperHidden;if(numbers)numbers.hidden=originalNumbersHidden;if(label?.htmlFor==='labMonaco')label.htmlFor='codeEditor';};
 try{
  await getMonaco();if(!current())return;
  const extension={html:'html',js:'js',php:'php',sql:'sql',json:'json'}[language]||'txt';
  const editor=await createCodeEditor(host,proxy.value,'laboratoire.'+extension);
  if(!current()){editor.dispose();if(window.declicEditors?.labMonaco===editor)delete window.declicEditors.labMonaco;return;}
  labEditorInstance=editor;editor.updateOptions({ariaLabel:host.getAttribute('aria-label')});
  let synchronizing=false;
  changeListener=editor.onDidChangeModelContent(()=>{
   if(!current()||synchronizing)return;
   const value=editor.getValue();if(proxy.value===value)return;
   synchronizing=true;
   try{proxy.value=value;proxy.dispatchEvent(new Event('input',{bubbles:true}));}finally{synchronizing=false;}
  });
  proxyListener=()=>{if(current()&&!synchronizing&&editor.getValue()!==proxy.value){synchronizing=true;try{editor.setValue(proxy.value);}finally{synchronizing=false;}}};
  proxy.addEventListener('input',proxyListener);
  const m=window.monaco;
  editor.addCommand(m.KeyMod.CtrlCmd|m.KeyCode.Enter,()=>{if(current()&&!button.disabled)button.click();});
  editor.addCommand(m.KeyMod.CtrlCmd|m.KeyCode.KeyS,()=>{if(current())Promise.resolve(flush()).catch(error=>toast(error.message));});
  observer=new MutationObserver(()=>{if(!proxy.isConnected&&generation===labEditorGeneration)disposeLabEditor();});
  observer.observe(document.querySelector('#content')||document.body,{childList:true,subtree:true});
  button.disabled=false;
 }catch(error){
  if(!current())return;
  if(labEditorInstance){labEditorInstance.dispose();labEditorInstance=null;}
  if(labEditorCleanup){labEditorCleanup();labEditorCleanup=null;}
  host.remove();proxy.hidden=originalHidden;if(wrapper)wrapper.hidden=originalWrapperHidden;if(numbers)numbers.hidden=originalNumbersHidden;
  if(label)label.htmlFor='codeEditor';button.disabled=false;
  toast('L’éditeur du laboratoire n’a pas pu s’ouvrir. Ton code est conservé : '+error.message);
 }
}
