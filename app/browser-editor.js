'use strict';
try{
 const query=new URLSearchParams(location.search);
 if(!window.opener||window.opener.closed||window.opener.location.origin!==location.origin)throw Error('Rouvre le code détaché depuis le studio de ton projet.');
 window.desktop=window.opener.DeclicDetached.attach(query.get('project'),query.get('token'),window);
 addEventListener('beforeunload',()=>{
  try{desktop.closed(typeof externalEditor!=='undefined'&&externalEditor?{file:externalFile,value:externalEditor.getValue()}:null);}catch{}
 });
}catch(error){
 addEventListener('DOMContentLoaded',()=>{document.querySelector('#externalStatus').textContent=error.message;document.querySelector('#externalStatus').classList.add('error');});
}
