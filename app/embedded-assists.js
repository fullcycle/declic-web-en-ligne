/* Aides contextuelles des blocs JavaScript/CSS dans les pages HTML et PHP. */
(function(root){'use strict';
 const cache=new WeakMap();
 function blank(text){return text.replace(/[^\r\n]/g,' ');}
 function phpRanges(text){
  const ranges=[],start=/<\?(?:php\b|=)/gi;let match;
  while((match=start.exec(text))){let i=start.lastIndex,quote='',comment='';
   for(;i<text.length;i++){
    const c=text[i],next=text[i+1];
    if(quote){if(c==='\\'){i++;continue;}if(c===quote)quote='';continue;}
    if(comment==='block'){if(c==='*'&&next==='/'){comment='';i++;}continue;}
    if(c==='?'&&next==='>'){i+=2;break;}
    if(comment==='line'){if(c==='\n'||c==='\r')comment='';continue;}
    if(c==='"'||c==="'"||c==='`'){quote=c;continue;}
    if(c==='/'&&next==='*'){comment='block';i++;continue;}
    if((c==='/'&&next==='/')||c==='#'){comment='line';if(c==='/')i++;}
   }
   ranges.push({start:match.index,end:Math.min(i,text.length),closed:i<=text.length&&text.slice(i-2,i)==='?>'});start.lastIndex=Math.max(i,start.lastIndex);
  }return ranges;
 }
 function analyseEmbedded(text){
  const php=phpRanges(text),chars=text.split('');for(const r of php)for(let i=r.start;i<r.end;i++)if(chars[i]!=='\n'&&chars[i]!=='\r')chars[i]=' ';
  const masked=chars.join(''),blocks=[],rawBlocks=[],tag=/<!--|<(script|style)\b/gi;let match;
  while((match=tag.exec(masked))){
   if(match[0]==='<!--'){const close=masked.indexOf('-->',tag.lastIndex);tag.lastIndex=close<0?masked.length:close+3;continue;}
   let end=tag.lastIndex,quote='';for(;end<masked.length;end++){const c=masked[end];if(quote){if(c===quote)quote='';}else if(c==='"'||c==="'")quote=c;else if(c==='>')break;}
   if(end>=masked.length)break;
   const name=match[1].toLowerCase(),opening=masked.slice(match.index,end+1),type=opening.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i),mime=(type?.[1]??type?.[2]??type?.[3]??'').trim().toLowerCase();
   const js=!mime||mime==='module'||/^(?:text|application)\/(?:java|ecma)script$/.test(mime),css=!mime||mime==='text/css';
   const close=new RegExp('</'+name+'\\s*>','gi');close.lastIndex=end+1;const closing=close.exec(masked);
   rawBlocks.push({start:end+1,end:closing?closing.index:masked.length,name});
   if((name==='script'&&js)||(name==='style'&&css))blocks.push({start:end+1,end:closing?closing.index:masked.length,language:name==='script'?'javascript':'css'});
   tag.lastIndex=closing?close.lastIndex:masked.length;
  }return {text,masked,php,blocks,rawBlocks};
 }
 function analysis(model){const text=model.getValue(),prior=cache.get(model);if(prior?.text===text)return prior;const data=analyseEmbedded(text);cache.set(model,data);return data;}
 function languageAtOffset(data,offset,language='html'){
  if(data.php.some(r=>offset>r.start&&(offset<r.end||(!r.closed&&offset===r.end))))return 'php';
  const block=data.blocks.find(b=>offset>=b.start&&offset<=b.end);if(block)return block.language;
  if(language==='php'&&!data.php.length&&!/<[a-z!]/i.test(data.text))return 'php';return 'html';
 }
 function embeddedLanguageAt(model,position){const language=model.getLanguageId();if(!['html','php'].includes(language))return null;return languageAtOffset(analysis(model),model.getOffsetAt(position),language);}
 function virtualJavaScript(text){const data=analyseEmbedded(text),chars=blank(text).split('');for(const block of data.blocks)if(block.language==='javascript')for(let i=block.start;i<block.end;i++)chars[i]=data.masked[i];return chars.join('');}
 function virtualHTML(text){return analyseEmbedded(text).masked;}
 function lspRangeToMonaco(range){if(!range)return undefined;return {startLineNumber:range.start.line+1,startColumn:range.start.character+1,endLineNumber:range.end.line+1,endColumn:range.end.character+1};}
 function htmlCompletionRange(edit,fallback){return edit?.insert&&edit?.replace?{insert:lspRangeToMonaco(edit.insert),replace:lspRangeToMonaco(edit.replace)}:edit?.range?lspRangeToMonaco(edit.range):fallback;}
 function installEmbeddedAssists(m){
  const virtuals=new WeakMap(),htmlVirtuals=new WeakMap(),disposables=[];let serial=0,htmlWorker=null,htmlWorkerFactory=null;
  function virtual(model){let item=virtuals.get(model),text=virtualJavaScript(model.getValue());if(!item){const uri=m.Uri.parse('inmemory://declic-embedded/page-'+(++serial)+'.js');item={model:m.editor.createModel(text,'javascript',uri)};virtuals.set(model,item);disposables.push(item.model);if(model.onWillDispose)disposables.push(model.onWillDispose(()=>item.model.dispose()));}else if(item.model.getValue()!==text)item.model.setValue(text);return item.model;}
  async function worker(model,position,token){if(embeddedLanguageAt(model,position)!=='javascript'||token?.isCancellationRequested)return null;const sourceVersion=model.getVersionId(),v=virtual(model),factory=await m.languages.typescript.getJavaScriptWorker(),service=await factory(v.uri);if(model.isDisposed()||sourceVersion!==model.getVersionId()||token?.isCancellationRequested)return null;return {service,uri:v.uri.toString(),offset:model.getOffsetAt(position),version:sourceVersion};}
  function valid(model,context,token){return !model.isDisposed()&&model.getVersionId()===context.version&&!token?.isCancellationRequested;}
  function rangeFor(model,span,fallback){if(!span)return fallback;const start=model.getPositionAt(span.start),end=model.getPositionAt(span.start+span.length);return new m.Range(start.lineNumber,start.column,end.lineNumber,end.column);}
  const parts=items=>(items||[]).map(p=>p.text||'').join('');
  function kind(value){const K=m.languages.CompletionItemKind;return ({keyword:K.Keyword,'primitive type':K.Keyword,var:K.Variable,'local var':K.Variable,let:K.Variable,const:K.Constant,property:K.Property,getter:K.Property,setter:K.Property,method:K.Method,function:K.Function,class:K.Class,interface:K.Interface,module:K.Module,enum:K.Enum})[value]??K.Property;}
  const completion={triggerCharacters:['.'],async provideCompletionItems(model,position,_context,token){
   try{const context=await worker(model,position,token);if(!context)return {suggestions:[]};const result=await context.service.getCompletionsAtPosition(context.uri,context.offset);if(!result||!valid(model,context,token))return {suggestions:[]};const word=model.getWordUntilPosition(position),fallback=new m.Range(position.lineNumber,word.startColumn,position.lineNumber,word.endColumn);
    return {suggestions:result.entries.map(entry=>({label:entry.name,insertText:entry.name,sortText:entry.sortText,kind:kind(entry.kind),range:rangeFor(model,entry.replacementSpan,fallback),__embedded:{model,context,name:entry.name}}))};
   }catch{return {suggestions:[]};}
  },async resolveCompletionItem(item,token){try{const data=item.__embedded;if(!data||!valid(data.model,data.context,token))return item;const detail=await data.context.service.getCompletionEntryDetails(data.context.uri,data.context.offset,data.name);return detail?{...item,detail:parts(detail.displayParts),documentation:{value:parts(detail.documentation),isTrusted:false}}:item;}catch{return item;}}};
  const hover={async provideHover(model,position,token){try{const context=await worker(model,position,token);if(!context)return null;const info=await context.service.getQuickInfoAtPosition(context.uri,context.offset);if(!info||!valid(model,context,token))return null;return {range:rangeFor(model,info.textSpan),contents:[{value:'```javascript\n'+parts(info.displayParts)+'\n```'},{value:parts(info.documentation),isTrusted:false}]};}catch{return null;}}};
  const signature={signatureHelpTriggerCharacters:['(',','],signatureHelpRetriggerCharacters:[','],async provideSignatureHelp(model,position,token){try{const context=await worker(model,position,token);if(!context)return null;const info=await context.service.getSignatureHelpItems(context.uri,context.offset,{triggerReason:{kind:'invoked'}});if(!info||!valid(model,context,token))return null;return {value:{activeSignature:info.selectedItemIndex,activeParameter:info.argumentIndex,signatures:info.items.map(item=>({label:parts(item.prefixDisplayParts)+item.parameters.map(p=>parts(p.displayParts)).join(parts(item.separatorDisplayParts))+parts(item.suffixDisplayParts),documentation:{value:parts(item.documentation)},parameters:item.parameters.map(p=>({label:parts(p.displayParts),documentation:{value:parts(p.documentation)}}))}))},dispose(){}};}catch{return null;}}};
  const cssValues={color:['#3155d9','white','black','transparent'],background:['#f7f5ee','transparent','linear-gradient(${1:90deg}, ${2:#3155d9}, ${3:#ffe071})'],'background-color':['#f7f5ee','white','transparent'],display:['block','flex','grid','inline-block','none'],position:['relative','absolute','fixed','sticky'],width:['100%','auto','${1:20}rem'],height:['auto','100%','${1:10}rem'],'max-width':['100%','${1:60}rem'],margin:['0','auto','${1:1}rem','0 auto'],padding:['${1:1}rem','${1:1}rem ${2:2}rem'],gap:['${1:1}rem'],border:['${1:1}px solid ${2:#3155d9}','none'],'border-radius':['${1:0.5}rem'],'font-size':['${1:1}rem','${1:18}px'],'font-family':['system-ui, sans-serif','Arial, sans-serif'],'font-weight':['normal','bold','400','700'],'line-height':['1.5','1.7'],'text-align':['left','center','right'],'justify-content':['center','space-between','flex-start','flex-end'],'align-items':['center','stretch','flex-start'],'flex-direction':['row','column'],'flex-wrap':['wrap','nowrap'],flex:['1','1 1 ${1:12}rem'],'grid-template-columns':['1fr','repeat(${1:2}, 1fr)','${1:2fr} ${2:1fr}'],overflow:['auto','hidden','visible'],'box-sizing':['border-box','content-box'],'object-fit':['cover','contain'],cursor:['pointer','default'],opacity:['1','0.5'],transition:['${1:background-color} ${2:0.2s} ease']};
  const cssProvider={triggerCharacters:[':', '-', ' '],provideCompletionItems(model,position){if(embeddedLanguageAt(model,position)!=='css')return {suggestions:[]};const data=analysis(model),offset=model.getOffsetAt(position),block=data.blocks.find(b=>b.language==='css'&&offset>=b.start&&offset<=b.end),before=data.masked.slice(block.start,offset).replace(/\/\*[\s\S]*?\*\//g,'');if(before.lastIndexOf('{')<=before.lastIndexOf('}'))return {suggestions:[]};const tail=before.slice(Math.max(before.lastIndexOf('{'),before.lastIndexOf(';'))+1),value=tail.match(/^\s*([-\w]+)\s*:\s*([^{};]*)$/),typed=(model.getValue().slice(0,offset).match(/[-\w%#]*$/)||[''])[0],start=model.getPositionAt(offset-typed.length),range=new m.Range(start.lineNumber,start.column,position.lineNumber,position.column),K=m.languages.CompletionItemKind,R=m.languages.CompletionItemInsertTextRule.InsertAsSnippet;
   if(value)return {suggestions:(cssValues[value[1].toLowerCase()]||['${1:valeur}']).map(label=>({label:label.replace(/\$\{\d+:([^}]+)\}/g,'$1'),insertText:label,insertTextRules:R,kind:K.Value,range,detail:'Valeur pour '+value[1]}))};
   return {suggestions:Object.keys(cssValues).map(label=>({label,insertText:model.getValue().slice(offset).match(/^\s*:/)?label:label+': ${1:'+cssValues[label][0].replace(/\$\{\d+:([^}]+)\}/g,'$1')+'};',insertTextRules:R,kind:K.Property,range,detail:'Propriété CSS · présentation du contenu'}))};
  }};
  function isPHPHTML(model,position){if(model.getLanguageId()!=='php'||embeddedLanguageAt(model,position)!=='html')return false;const offset=model.getOffsetAt(position);return !analysis(model).rawBlocks.some(block=>offset>=block.start&&offset<=block.end);}
  function virtualHTMLModel(model){let item=htmlVirtuals.get(model);const text=virtualHTML(model.getValue());if(!item){item=m.editor.createModel(text,'html',m.Uri.parse('inmemory://declic-embedded/html-page-'+(++serial)+'.html'));htmlVirtuals.set(model,item);disposables.push(item);if(model.onWillDispose)disposables.push(model.onWillDispose(()=>item.dispose()));}else if(item.getValue()!==text)item.setValue(text);return item;}
  async function htmlContext(model,position,token){
   if(!isPHPHTML(model,position)||token?.isCancellationRequested)return null;
   const version=model.getVersionId(),v=virtualHTMLModel(model);let service;
   if(typeof m.languages.html?.getHTMLWorker==='function'){const factory=await m.languages.html.getHTMLWorker();service=await factory(v.uri);}
   else{
    // En 0.58, editor.createWebWorker attend déjà une promesse de Worker.
    // Le module utilisé par HTML WorkerManager ajoute le protocole initial
    // ("ignore", puis createData) avant d’appeler cette API de bas niveau.
    // Employer son adaptateur évite de lancer un worker sans configuration.
    if(!htmlWorker){
     htmlWorkerFactory??=new Promise((resolve,reject)=>root.require(['vs/workers-B_Zs9c54'],module=>resolve(module.createWebWorker),reject));
     const createHTMLWorker=await htmlWorkerFactory;
     if(!htmlWorker){htmlWorker=createHTMLWorker({moduleId:'vs/language/html/htmlWorker',label:'html',createWorker:()=>root.MonacoEnvironment.getWorker('','html'),createData:{languageId:'html',languageSettings:m.languages.html?.htmlDefaults?.options||{suggest:{},data:{useDefaultDataProvider:true}}}});disposables.push(htmlWorker);}
    }
    service=await htmlWorker.getProxy();await htmlWorker.withSyncedResources([v.uri]);
   }
   if(!valid(model,{version},token))return null;return {service,uri:v.uri.toString(),version,position:{line:position.lineNumber-1,character:position.column-1}};
  }
  const htmlKinds=[null,'Text','Method','Function','Constructor','Field','Variable','Class','Interface','Module','Property','Unit','Value','Enum','Keyword','Snippet','Color','File','Reference','Folder','EnumMember','Constant','Struct','Event','Operator','TypeParameter'];
  function htmlDocumentation(content){if(typeof content==='string')return content;if(content?.kind==='plaintext')return content.value;return content?.value?{value:content.value,isTrusted:false,supportHtml:false}:undefined;}
  const phpHTMLCompletion={triggerCharacters:['.',':','<','"','=','/',' '],async provideCompletionItems(model,position,_context,token){
   try{const context=await htmlContext(model,position,token);if(!context)return {suggestions:[]};const result=await context.service.doComplete(context.uri,context.position);if(!result||!valid(model,context,token))return {suggestions:[]};const word=model.getWordUntilPosition(position),fallback={startLineNumber:position.lineNumber,endLineNumber:position.lineNumber,startColumn:word.startColumn,endColumn:word.endColumn};
    return {incomplete:!!result.isIncomplete,suggestions:result.items.map(entry=>{const item={label:entry.label,insertText:entry.textEdit?.newText??entry.insertText??entry.label,sortText:entry.sortText,filterText:entry.filterText,detail:entry.detail,documentation:htmlDocumentation(entry.documentation),range:htmlCompletionRange(entry.textEdit,fallback),kind:m.languages.CompletionItemKind[htmlKinds[entry.kind]]??m.languages.CompletionItemKind.Property};if(entry.insertTextFormat===2)item.insertTextRules=m.languages.CompletionItemInsertTextRule.InsertAsSnippet;if(entry.additionalTextEdits)item.additionalTextEdits=entry.additionalTextEdits.map(edit=>({range:lspRangeToMonaco(edit.range),text:edit.newText}));if(entry.command?.command==='editor.action.triggerSuggest')item.command={id:entry.command.command,title:entry.command.title||'Proposer une valeur'};return item;})};
   }catch{return {suggestions:[]};}
  }};
  const phpHTMLHover={async provideHover(model,position,token){try{const context=await htmlContext(model,position,token);if(!context)return null;const result=await context.service.doHover(context.uri,context.position);if(!result||!valid(model,context,token))return null;const contents=(Array.isArray(result.contents)?result.contents:[result.contents]).filter(Boolean).map(content=>{if(typeof content==='string')return {value:content,isTrusted:false};if(content.kind==='plaintext')return {value:content.value.replace(/[\\`*_{}[\]()#+\-.!]/g,'\\$&'),isTrusted:false};if(content.language)return {value:'```'+content.language+'\n'+content.value+'\n```',isTrusted:false};return {value:content.value,isTrusted:false,supportHtml:false};});return {range:lspRangeToMonaco(result.range),contents};}catch{return null;}}};
  disposables.push(m.languages.registerCompletionItemProvider('php',phpHTMLCompletion),m.languages.registerHoverProvider('php',phpHTMLHover));
  for(const language of ['html','php']){disposables.push(m.languages.registerCompletionItemProvider(language,completion),m.languages.registerHoverProvider(language,hover),m.languages.registerSignatureHelpProvider(language,signature),m.languages.registerCompletionItemProvider(language,cssProvider));}
  return {dispose(){for(const d of disposables)d.dispose();}};
 }
 const exports={analyseEmbedded,languageAtOffset,virtualJavaScript,virtualHTML,lspRangeToMonaco,htmlCompletionRange,embeddedLanguageAt,installEmbeddedAssists};
 if(typeof module==='object'&&module.exports)module.exports=exports;else Object.assign(root,exports);
})(typeof globalThis!=='undefined'?globalThis:this);
