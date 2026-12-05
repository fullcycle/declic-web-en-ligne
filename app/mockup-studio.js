(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.MockupStudio=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const BLOCKS=['titre','media','recit','choix','inventaire','sauvegarde'];
  const KINDS={accueil:'Accueil',scene:'Scène',fin:'Fin'};
  const FORMATS={mobile:'Téléphone',wide:'Ordinateur'};
  const LABELS={titre:'Titre',media:'Image et ambiance',recit:'Récit',choix:'Actions du joueur',inventaire:'État et inventaire',sauvegarde:'Sauvegarde et navigation'};
  const TEXT_KEYS=BLOCKS.filter(key=>key!=='media');
  const MAX_IMAGE_BYTES=4*1024*1024;
  let renderSerial=0;
  const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const clone=value=>JSON.parse(JSON.stringify(value));
  const own=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
  function safeImage(src){return typeof src==='string'&&src.length<=Math.ceil(MAX_IMAGE_BYTES*4/3)+100&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(src);}
  function firstImage(project){
    let result=null;
    function walk(node){if(result||!node||typeof node!=='object')return;if(node.type==='image'&&safeImage(node.attrs?.src))result={src:node.attrs.src,alt:String(node.attrs.alt||'')};for(const child of node.content||[])walk(child);}
    walk(project.notebook?.doc);
    return result;
  }
  function sceneFor(project,kind,id){
    const scenes=project.scenes||[];
    return scenes.find(scene=>scene.id===id)||scenes.find(scene=>kind==='fin'?scene.type==='fin':kind==='accueil'?scene.type==='debut':scene.type!=='fin')||scenes[0]||{id:'',title:'Une scène à écrire',text:'',choices:[]};
  }
  function createScreen(project,kind,format){
    return {id:kind+'-'+format,kind,format,title:KINDS[kind]+' — '+FORMATS[format].toLowerCase(),sceneId:sceneFor(project,kind).id,order:[...BLOCKS],texts:{},image:null,notes:''};
  }
  function create(project){
    return {version:1,active:'accueil-mobile',screens:Object.keys(KINDS).flatMap(kind=>Object.keys(FORMATS).map(format=>createScreen(project,kind,format)))};
  }
  function validate(state){
    if(!state||Array.isArray(state)||state.version!==1||typeof state.active!=='string'||!Array.isArray(state.screens)||state.screens.length<1||state.screens.length>6)throw Error('Les maquettes ne sont pas dans un format reconnu.');
    const ids=new Set();
    for(const screen of state.screens){
      if(!screen||!own(KINDS,screen.kind)||!own(FORMATS,screen.format)||screen.id!==screen.kind+'-'+screen.format||ids.has(screen.id))throw Error('Une maquette possède un type, un format ou un identifiant incorrect.');
      ids.add(screen.id);
      if(typeof screen.title!=='string'||screen.title.length>160||typeof screen.sceneId!=='string'||screen.sceneId.length>25||typeof screen.notes!=='string'||screen.notes.length>10000)throw Error('Le titre ou les notes de la maquette sont à vérifier.');
      if(!Array.isArray(screen.order)||screen.order.length!==BLOCKS.length||new Set(screen.order).size!==BLOCKS.length||screen.order.some(key=>!BLOCKS.includes(key)))throw Error('Les zones de la maquette sont à vérifier.');
      if(!screen.texts||Array.isArray(screen.texts)||typeof screen.texts!=='object'||Object.keys(screen.texts).some(key=>!TEXT_KEYS.includes(key)||typeof screen.texts[key]!=='string'||screen.texts[key].length>4000))throw Error('Le texte personnalisé de la maquette est à vérifier.');
      if(screen.image!==null&&(!screen.image||!safeImage(screen.image.src)||typeof screen.image.alt!=='string'||screen.image.alt.length>1000))throw Error('Utilise une image PNG, JPEG ou WebP de moins de 4 Mo dans ta maquette.');
    }
    if(!ids.has(state.active))throw Error('La maquette sélectionnée est introuvable.');
    return clone(state);
  }
  function normalize(project,state=project.mockups){
    if(state===undefined||state===null)return create(project);
    const result=validate(state);
    for(const kind of Object.keys(KINDS))for(const format of Object.keys(FORMATS))if(!result.screens.some(screen=>screen.id===kind+'-'+format))result.screens.push(createScreen(project,kind,format));
    return result;
  }
  function moveBlock(order,id,destination){
    if(!Array.isArray(order)||order.length!==BLOCKS.length||new Set(order).size!==BLOCKS.length||order.some(key=>!BLOCKS.includes(key)))throw Error('Ordre de zones invalide.');
    const next=[...order],from=next.indexOf(id);
    if(from===-1||!Number.isInteger(destination))return next;
    const target=Math.max(0,Math.min(next.length-1,destination));
    next.splice(from,1);next.splice(target,0,id);
    return next;
  }
  function projectScreen(project,screen){
    const scene=sceneFor(project,screen.kind,screen.sceneId);
    const defaults={
      titre:screen.kind==='accueil'?(project.name||'Mon aventure'):scene.title,
      recit:screen.kind==='accueil'?(project.fields?.pitch||scene.text||'Présente le personnage, son but et le premier problème.'):(scene.text||'Écris ici le passage que le joueur découvrira.'),
      choix:screen.kind==='accueil'?'Ton prénom\nCommencer l’aventure\nReprendre ma partie':screen.kind==='fin'?'Recommencer\nRetour à l’accueil':(scene.choices||[]).map(choice=>choice.label||'Un choix à nommer').join('\n')||'Ajoute les choix dans ton logigramme.',
      inventaire:screen.kind==='accueil'?'Une nouvelle aventure commence avec un sac vide.':screen.kind==='fin'?'Montrer les objets conservés et un court bilan du parcours.':'Le prénom du joueur · les objets déjà obtenus',
      sauvegarde:screen.kind==='accueil'?'Indiquer comment reprendre une partie.':screen.kind==='fin'?'Retour à l’accueil':'Sauvegarder ma partie\nRetour à l’accueil'
    };
    const text=Object.fromEntries(TEXT_KEYS.map(key=>[key,own(screen.texts,key)?screen.texts[key]:String(defaults[key]||'')]));
    return {id:screen.id,kind:screen.kind,format:screen.format,title:screen.title,sceneId:scene.id,order:[...screen.order],text,image:screen.image||(screen.kind==='accueil'?firstImage(project):null),notes:screen.notes};
  }
  function excerpt(text,length=1000){return text.length>length?text.slice(0,length).trimEnd()+'…':text;}
  function blockMarkup(data,key){
    const text=esc(excerpt(data.text[key]||''));
    if(key==='media')return data.image?'<img src="'+esc(data.image.src)+'" alt="'+esc(data.image.alt)+'"><p class="mockup-image-caption">'+esc(data.image.alt||'Ajoute une description de cette image.')+'</p>':'<div class="mockup-media-placeholder"><span aria-hidden="true">▧</span><p>Une image utile pour ce moment du récit</p></div>';
    if(key==='titre')return '<h3>'+text+'</h3>';
    if(key==='choix')return (data.text.choix||'').split('\n').filter(Boolean).map(label=>'<div class="mockup-preview-choice">'+esc(excerpt(label,300))+'</div>').join('');
    if(key==='sauvegarde')return '<p class="mockup-preview-links">'+text.replace(/\n/g,'<br>')+'</p>';
    return '<p>'+text.replace(/\n/g,'<br>')+'</p>';
  }
  function screenMarkup(project,screen){
    const data=projectScreen(project,screen);
    return '<div class="mockup-page" data-format="'+data.format+'" aria-label="Maquette '+esc(KINDS[data.kind])+' '+esc(FORMATS[data.format])+'">'+data.order.map(key=>'<section class="mockup-preview-block" data-zone="'+key+'"><span class="mockup-zone-name">'+LABELS[key]+'</span>'+blockMarkup(data,key)+'</section>').join('')+'</div>';
  }
  function wrap(text,max){
    const lines=[];
    for(const paragraph of String(text).split('\n')){
      if(!paragraph){lines.push('');continue;}
      let line='';
      for(let word of paragraph.split(/\s+/)){
        while(word.length>max){if(line){lines.push(line);line='';}lines.push(word.slice(0,max));word=word.slice(max);}
        if(!word)continue;
        if(line&&line.length+word.length+1>max){lines.push(line);line=word;}else line+=(line?' ':'')+word;
      }
      if(line)lines.push(line);
    }
    return lines;
  }
  function layout(project,screen){
    const data=projectScreen(project,screen),width=data.format==='mobile'?360:960,pad=20,gap=14,full=width-pad*2,half=(full-gap)/2;
    const entries=[];let y=84,row=null;
    for(const key of data.order){
      const wide=data.format==='wide'&&!['titre','media'].includes(key),w=wide?half:full;
      const fontSize=key==='titre'?25:16,lineHeight=key==='titre'?31:24;
      const body=key==='media'?(data.image?.alt||'Une image utile pour ce moment du récit'):excerpt(data.text[key]||'');
      const lines=wrap(body,Math.max(10,Math.floor((w-28)/(fontSize*.54))));
      const h=key==='media'?210+Math.min(lines.length,4)*20:Math.max(78,48+lines.length*lineHeight);
      if(!wide&&row){y=row.y+row.h+gap;row=null;}
      if(wide&&row){entries.push({key,x:pad+half+gap,y:row.y,w,h,fontSize,lineHeight,lines});y=row.y+Math.max(row.h,h)+gap;row=null;}
      else if(wide){entries.push({key,x:pad,y,w,h,fontSize,lineHeight,lines});row={y,h};}
      else{entries.push({key,x:pad,y,w,h,fontSize,lineHeight,lines});y+=h+gap;}
    }
    if(row)y=row.y+row.h+gap;
    return {data,width,height:y+20,entries};
  }
  function exportSvg(project,screen){
    const drawing=layout(project,screen);
    const body=drawing.entries.map(entry=>{
      const {key,x,y,w,h,lines,lineHeight,fontSize}=entry;
      let result='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="white" stroke="#9ab1c5"/><text x="'+(x+14)+'" y="'+(y+23)+'" fill="#4c6579" font-size="12">'+LABELS[key]+'</text>';
      if(key==='media'){
        if(drawing.data.image)result+='<image href="'+esc(drawing.data.image.src)+'" x="'+(x+14)+'" y="'+(y+36)+'" width="'+(w-28)+'" height="160" preserveAspectRatio="xMidYMid slice"/>';
        else result+='<rect x="'+(x+14)+'" y="'+(y+36)+'" width="'+(w-28)+'" height="160" fill="#e5eef6"/><path d="M'+(x+28)+' '+(y+172)+' l50 -60 40 38 55 -75 60 97" fill="none" stroke="#6587a2" stroke-width="3"/>';
        result+=lines.slice(0,4).map((line,i)=>'<text x="'+(x+14)+'" y="'+(y+220+i*20)+'" font-size="13" fill="#4c6579">'+esc(line)+'</text>').join('');
      }else result+=lines.map((line,i)=>'<text x="'+(x+14)+'" y="'+(y+52+i*lineHeight)+'" font-size="'+fontSize+'" fill="#18334a"'+(key==='titre'?' font-weight="bold"':'')+'>'+esc(line)+'</text>').join('');
      return result;
    }).join('');
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+drawing.width+'" height="'+drawing.height+'" viewBox="0 0 '+drawing.width+' '+drawing.height+'" role="img" aria-label="'+esc(drawing.data.title)+'"><title>'+esc(drawing.data.title)+'</title><rect width="100%" height="100%" fill="#eef3f8"/><g font-family="Segoe UI,Arial,sans-serif"><text x="20" y="30" font-size="18" font-weight="bold" fill="#18334a">'+esc(excerpt(drawing.data.title,70))+'</text><text x="20" y="55" font-size="13" fill="#4c6579">'+esc(KINDS[drawing.data.kind]+' · '+FORMATS[drawing.data.format]+' · '+drawing.width+' px')+'</text>'+body+'</g></svg>';
  }
  function exportHTML(project){
    const state=normalize(project);
    return '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Maquettes — '+esc(project.name)+'</title><style>body{font:16px/1.6 "Segoe UI",sans-serif;color:#18334a;background:#eef3f8;margin:2rem}main{max-width:1000px;margin:auto}article{margin:2rem 0;padding:1.5rem;background:white;border:1px solid #9ab1c5}img{max-width:100%;height:auto}.mockup-page{max-width:360px;background:#eef3f8;padding:16px}.mockup-page[data-format=wide]{max-width:960px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.mockup-preview-block{background:white;border:1px solid #9ab1c5;border-radius:8px;padding:14px;margin:12px 0;overflow-wrap:anywhere;min-width:0}.mockup-preview-block[data-zone=titre],.mockup-preview-block[data-zone=media]{grid-column:1/-1}.mockup-zone-name{font-size:12px;color:#4c6579}.mockup-preview-choice{border:1px solid #174d7a;padding:10px;margin:8px 0}.mockup-media-placeholder{background:#e5eef6;padding:20px;text-align:center}.notes{white-space:pre-wrap}@media(max-width:600px){body{margin:1rem}.mockup-page[data-format=wide]{grid-template-columns:1fr}article{padding:.8rem}}</style><main><h1>Les écrans de '+esc(project.name)+'</h1><p>Ces maquettes montrent l’organisation prévue. Les textes personnalisés appartiennent aux maquettes et ne remplacent pas les scènes du récit.</p>'+state.screens.map(screen=>'<article><h2>'+esc(screen.title)+'</h2><p>'+esc(KINDS[screen.kind]+' · '+FORMATS[screen.format])+'</p>'+screenMarkup(project,screen)+'<h3>Mes décisions</h3><p class="notes">'+esc(screen.notes||'Notes à compléter.')+'</p></article>').join('')+'</main></html>';
  }
  async function pngBytes(project,screen){
    const drawing=layout(project,screen),scale=2;
    const canvas=document.createElement('canvas');canvas.width=drawing.width*scale;canvas.height=drawing.height*scale;
    const context=canvas.getContext('2d');
    if(!context)throw Error('Ce navigateur ne permet pas de créer une image. Utilise l’export SVG.');
    context.scale(scale,scale);context.fillStyle='#eef3f8';context.fillRect(0,0,drawing.width,drawing.height);
    context.fillStyle='#18334a';context.font='bold 18px "Segoe UI", Arial';context.fillText(excerpt(drawing.data.title,70),20,30);
    context.fillStyle='#4c6579';context.font='13px "Segoe UI", Arial';context.fillText(KINDS[screen.kind]+' · '+FORMATS[screen.format]+' · '+drawing.width+' px',20,55);
    let image=null;
    if(drawing.data.image){image=new Image();image.src=drawing.data.image.src;await image.decode();}
    for(const entry of drawing.entries){
      const {key,x,y,w,h,fontSize,lineHeight,lines}=entry;
      context.fillStyle='white';context.fillRect(x,y,w,h);context.strokeStyle='#9ab1c5';context.strokeRect(x,y,w,h);
      context.fillStyle='#4c6579';context.font='12px "Segoe UI", Arial';context.fillText(LABELS[key],x+14,y+23);
      if(key==='media'){
        const px=x+14,py=y+36,pw=w-28,ph=160;
        context.fillStyle='#e5eef6';context.fillRect(px,py,pw,ph);
        if(image){const crop=Math.max(pw/image.naturalWidth,ph/image.naturalHeight);const iw=pw/crop,ih=ph/crop;context.drawImage(image,(image.naturalWidth-iw)/2,(image.naturalHeight-ih)/2,iw,ih,px,py,pw,ph);}
        context.fillStyle='#4c6579';context.font='13px "Segoe UI", Arial';lines.slice(0,4).forEach((line,i)=>context.fillText(line,px,y+220+i*20));
      }else{
        context.fillStyle='#18334a';context.font=(key==='titre'?'bold ':'')+fontSize+'px "Segoe UI", Arial';
        lines.forEach((line,i)=>context.fillText(line,x+14,y+52+i*lineHeight));
      }
    }
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!blob)throw Error('L’image n’a pas pu être créée. Essaie l’export SVG.');
    return new Uint8Array(await blob.arrayBuffer());
  }
  function fileName(project,screen,extension){
    const slug=String(project.name||'mon-projet').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70)||'mon-projet';
    return slug+'-maquette-'+screen.id+'.'+extension;
  }
  async function deliver(options,file){
    if(options.onExport)return options.onExport(file);
    const blob=new Blob([file.bytes],{type:file.mime}),url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=file.name;link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
    return file.name;
  }
  function render(options){
    const {project,container}=options;
    if(!project||!container)throw Error('Choisis un dossier pour créer tes maquettes.');
    const wasEmpty=project.mockups===undefined,owner=String(++renderSerial);
    container.dataset.mockupStudioOwner=owner;
    const isCurrent=()=>container.dataset.mockupStudioOwner===owner&&!!container.querySelector('.mockup-studio');
    let state=normalize(project),selected='recit',dragging=null;
    function save(){project.mockups=clone(state);options.onChange?.();}
    function active(){return state.screens.find(screen=>screen.id===state.active);}
    function status(message,error=false){const output=container.querySelector('#mockupStatus');if(output){output.textContent=message;output.classList.toggle('errors',error);}}
    function updatePreview(){container.querySelector('#mockupPreview').innerHTML=screenMarkup(project,active());}
    function draw(){
      const screen=active(),projection=projectScreen(project,screen);
      container.innerHTML='<div class="mockup-studio"><span class="pill">Préparer les écrans de ton aventure</span><h1>Compose l’écran avant de le coder.</h1><p class="lead">Place ton récit, tes images et les actions dans l’ordre où le joueur en a besoin. Tout se prépare ici et reste dans ton dossier.</p><details class="mockup-definition"><summary><span>D48</span> · Qu’est-ce qu’une maquette ?</summary><p>Une maquette est un dessin d’écran. Elle aide à organiser les titres, le récit, les images et les actions avant de programmer leur fonctionnement.</p><p><strong>Q48.</strong> Quelle information et quelle action le joueur doit-il trouver en premier sur cet écran ?</p></details><ol class="mockup-route"><li>Choisis un écran.</li><li>Agence ses zones.</li><li>Explique puis emporte tes décisions.</li></ol><div class="mockup-screen-tools"><div role="group" aria-label="Écran à préparer">'+Object.keys(KINDS).map(kind=>'<button type="button" data-mock-kind="'+kind+'" aria-pressed="'+(screen.kind===kind)+'" class="'+(screen.kind===kind?'active':'')+'">'+KINDS[kind]+'</button>').join('')+'</div><label>Format<select id="mockFormat"><option value="mobile" '+(screen.format==='mobile'?'selected':'')+'>Téléphone · 360 pixels</option><option value="wide" '+(screen.format==='wide'?'selected':'')+'>Ordinateur · 960 pixels</option></select></label></div><div class="mockup-workspace"><section class="mockup-controls panel" aria-label="Réglages de ma maquette"><h2>1. Choisir et agencer</h2><label>Nom de cette maquette<input id="mockTitle" maxlength="160" value="'+esc(screen.title)+'"></label><p class="field-help">Ce nom sert à retrouver ton dessin. Il ne change pas le titre de ton histoire.</p><label>Scène dont je reprends le contenu<select id="mockScene">'+(project.scenes||[]).map(scene=>'<option value="'+esc(scene.id)+'" '+(scene.id===projection.sceneId?'selected':'')+'>'+esc(scene.id+' — '+scene.title)+'</option>').join('')+'</select></label><p class="field-help">Les textes viennent de ton projet. Tu peux essayer une autre disposition sans changer le récit.</p><h3>Mes zones, dans l’ordre de lecture</h3><p class="field-help">Glisse une zone ou utilise Monter et Descendre. Sur une zone sélectionnée, Alt + ↑ / ↓ fonctionne aussi.</p><ol id="mockupZones" class="mockup-zones">'+screen.order.map((key,index)=>'<li draggable="true" data-mock-zone="'+key+'" class="'+(key===selected?'selected':'')+'"><button type="button" class="mockup-zone-select" draggable="true" data-mock-edit="'+key+'" aria-pressed="'+(key===selected)+'"><span aria-hidden="true">⠿</span> '+LABELS[key]+'</button><div class="mockup-move"><button type="button" data-mock-up="'+key+'" aria-label="Monter '+LABELS[key]+'" '+(index===0?'disabled':'')+'>↑</button><button type="button" data-mock-down="'+key+'" aria-label="Descendre '+LABELS[key]+'" '+(index===screen.order.length-1?'disabled':'')+'>↓</button></div></li>').join('')+'</ol><div id="mockupBlockEditor"></div></section><section class="mockup-preview-area" aria-label="Prévisualisation de ma maquette"><div class="mockup-preview-head"><h2>2. Lire comme le joueur</h2><p>Un dessin pour préparer la disposition. Les boutons du jeu seront programmés dans le studio.</p></div><div class="mockup-preview-scroll"><div id="mockupPreview">'+screenMarkup(project,screen)+'</div></div></section></div><section class="panel mockup-conclusion"><h2>3. Garder mes décisions</h2><label>Mes décisions et mes sources d’images<textarea id="mockupNotes" rows="3" maxlength="10000" placeholder="Pourquoi cet ordre ? Que verra le joueur en premier ? Si tu ajoutes une image : auteur, source et licence.">'+esc(screen.notes)+'</textarea></label><div class="toolbar"><button type="button" class="primary" id="mockupPNG">Exporter cette maquette en PNG</button><button type="button" id="mockupSVG">Exporter en SVG</button><button type="button" id="mockupHTML">Exporter mes six écrans en HTML</button><button type="button" id="mockBrief">Décrire mes écrans dans le cahier</button></div><p class="field-help">Tes six variantes sont enregistrées avec le dossier et le ZIP complet. Les exports sont utiles pour montrer tes écrans dans une remise Teams.</p><p id="mockupStatus" role="status" aria-live="polite"></p></section></div>';
      installEvents();drawEditor();
    }
    function drawEditor(){
      const screen=active(),data=projectScreen(project,screen),editor=container.querySelector('#mockupBlockEditor');
      if(selected==='media'){
        editor.innerHTML='<h3>Image et ambiance</h3><p class="field-help">Choisis une image utile au récit. PNG, JPEG ou WebP, au maximum 4 Mo.</p><label>Ajouter une image<input type="file" id="mockupImage" accept="image/png,image/jpeg,image/webp"></label><button type="button" id="mockupUseNotebook">Utiliser l’image du carnet</button><label>Description de l’image<input id="mockupImageAlt" maxlength="1000" value="'+esc(data.image?.alt||'')+'" placeholder="Ce que cette image apporte au joueur"></label>';
        editor.querySelector('#mockupUseNotebook').onclick=()=>{const image=firstImage(project);if(!image){status('Ajoute d’abord une image PNG, JPEG ou WebP dans ton carnet, ou importe-la ici.');return;}screen.image=image;save();drawEditor();updatePreview();status('L’image du carnet est reprise dans cette maquette.');};
        editor.querySelector('#mockupImageAlt').oninput=event=>{if(!screen.image&&data.image)screen.image=clone(data.image);if(!screen.image){status('Choisis d’abord une image.');return;}screen.image.alt=event.target.value;save();updatePreview();};
        editor.querySelector('#mockupImage').onchange=async event=>{
          const file=event.target.files?.[0];if(!file)return;
          if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>MAX_IMAGE_BYTES){status('Choisis une image PNG, JPEG ou WebP de moins de 4 Mo.',true);event.target.value='';return;}
          try{const src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Cette image ne peut pas être lue.'));reader.readAsDataURL(file);});if(!safeImage(src))throw Error('Cette image ne peut pas être incorporée.');const image=new Image();image.src=src;await image.decode();if(!isCurrent())return;screen.image={src,alt:''};save();drawEditor();updatePreview();status('Image ajoutée. Décris-la puis indique sa source dans tes notes.');}catch(error){if(isCurrent())status(error.message||'Cette image ne peut pas être ouverte.',true);}
        };
      }else{
        editor.innerHTML='<h3>Essayer le texte de cette zone</h3><label>'+esc(LABELS[selected])+'<textarea id="mockupText" rows="5" maxlength="4000">'+esc(excerpt(data.text[selected]||'',4000))+'</textarea></label><p class="field-help">Cet essai appartient à la maquette. Le texte du scénario reste intact. Pour les actions, écris une action par ligne.</p><button type="button" id="mockupResetText" '+(!own(screen.texts,selected)?'disabled':'')+'>Reprendre le texte du projet</button>';
        editor.querySelector('#mockupText').oninput=event=>{screen.texts[selected]=event.target.value;save();updatePreview();editor.querySelector('#mockupResetText').disabled=false;};
        editor.querySelector('#mockupResetText').onclick=()=>{delete screen.texts[selected];save();drawEditor();updatePreview();status('Le texte du projet est à nouveau affiché.');};
      }
    }
    function selectVariant(kind,format){state.active=kind+'-'+format;save();draw();container.querySelector('[data-mock-kind="'+kind+'"]').focus({preventScroll:true});}
    function reorder(key,destination){const screen=active();screen.order=moveBlock(screen.order,key,destination);selected=key;save();draw();container.querySelector('[data-mock-edit="'+key+'"]').focus({preventScroll:true});status(LABELS[key]+' déplacé.');}
    function installEvents(){
      for(const button of container.querySelectorAll('[data-mock-kind]'))button.onclick=()=>selectVariant(button.dataset.mockKind,active().format);
      container.querySelector('#mockFormat').onchange=event=>selectVariant(active().kind,event.target.value);
      container.querySelector('#mockTitle').oninput=event=>{active().title=event.target.value;save();};
      container.querySelector('#mockScene').onchange=event=>{active().sceneId=event.target.value;save();drawEditor();updatePreview();};
      container.querySelector('#mockupNotes').oninput=event=>{active().notes=event.target.value;save();};
      for(const button of container.querySelectorAll('[data-mock-edit]')){
        button.onclick=()=>{selected=button.dataset.mockEdit;for(const row of container.querySelectorAll('[data-mock-zone]')){row.classList.toggle('selected',row.dataset.mockZone===selected);row.querySelector('[data-mock-edit]').setAttribute('aria-pressed',String(row.dataset.mockZone===selected));}drawEditor();};
        button.onkeydown=event=>{if(event.altKey&&['ArrowUp','ArrowDown'].includes(event.key)){event.preventDefault();const key=button.dataset.mockEdit;reorder(key,active().order.indexOf(key)+(event.key==='ArrowUp'?-1:1));}};
      }
      for(const button of container.querySelectorAll('[data-mock-up]'))button.onclick=()=>reorder(button.dataset.mockUp,active().order.indexOf(button.dataset.mockUp)-1);
      for(const button of container.querySelectorAll('[data-mock-down]'))button.onclick=()=>reorder(button.dataset.mockDown,active().order.indexOf(button.dataset.mockDown)+1);
      for(const row of container.querySelectorAll('[data-mock-zone]')){
        row.ondragstart=event=>{dragging=row.dataset.mockZone;event.dataTransfer?.setData('text/plain',dragging);if(event.dataTransfer)event.dataTransfer.effectAllowed='move';};
        row.ondragover=event=>{if(!dragging)return;event.preventDefault();row.classList.add('drop-target');};
        row.ondragleave=()=>row.classList.remove('drop-target');
        row.ondrop=event=>{if(!dragging)return;event.preventDefault();const key=dragging;dragging=null;reorder(key,active().order.indexOf(row.dataset.mockZone));};
        row.ondragend=()=>{dragging=null;for(const zone of container.querySelectorAll('.drop-target'))zone.classList.remove('drop-target');};
      }
      container.querySelector('#mockBrief').onclick=()=>{save();options.onBrief?.();};
      const exportButton=(id,build)=>{container.querySelector(id).onclick=async event=>{const button=event.currentTarget;button.disabled=true;save();status('Je prépare ton export…');try{const file=await build();const result=await deliver(options,file);if(isCurrent())status(result===null||result===false?'Export annulé. Ton travail reste enregistré.':'Export créé : '+file.name);}catch(error){if(isCurrent())status(error.message||'L’export n’a pas pu être créé. Ton travail reste enregistré.',true);}finally{button.disabled=false;}};};
      exportButton('#mockupPNG',async()=>({name:fileName(project,active(),'png'),mime:'image/png',bytes:await pngBytes(project,active())}));
      exportButton('#mockupSVG',async()=>({name:fileName(project,active(),'svg'),mime:'image/svg+xml',bytes:new TextEncoder().encode(exportSvg(project,active()))}));
      exportButton('#mockupHTML',async()=>({name:fileName(project,{id:'tous-les-ecrans'},'html'),mime:'text/html',bytes:new TextEncoder().encode(exportHTML(project))}));
    }
    project.mockups=clone(state);draw();if(wasEmpty)options.onChange?.();
    return {getState:()=>clone(state),exportPng:()=>pngBytes(project,active()),exportSvg:()=>exportSvg(project,active()),destroy:()=>{if(container.dataset.mockupStudioOwner===owner){container.innerHTML='';delete container.dataset.mockupStudioOwner;}}};
  }
  return {BLOCKS,KINDS,FORMATS,LABELS,MAX_IMAGE_BYTES,create,validate,normalize,moveBlock,projectScreen,exportSvg,exportHTML,layout,fileName,pngBytes,render};
});

