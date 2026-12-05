'use strict';
(function(){
 const drawings={
  home:'<path d="M4 6h6v5H4zM14 14h6v5h-6zM7 11v6h7M10 8h7v6"/>',
  brief:'<path d="M8 5H5v16h14V5h-3M8 3h8v5H8zM8 12h8M8 16h5"/>',
  workshops:'<path d="m5 16 11-11 3 3L8 19l-4 1zM13 8l3 3M5 16l3 3"/>',
  story:'<rect x="8" y="2" width="8" height="5" rx="1"/><rect x="2" y="17" width="7" height="5" rx="1"/><rect x="15" y="17" width="7" height="5" rx="1"/><path d="M12 7v5M5 17v-5h14v5"/>',
  mockup:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18M10 8v13M14 12h4M14 16h4"/>',
  course:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zM12 5v15"/>',
  lab:'<path d="M8 3h8M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10M10 12h4"/>',
  ide:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="m8 9-3 3 3 3m8-6 3 3-3 3m-3-8-2 10"/>',
  tests:'<rect x="4" y="3" width="16" height="19" rx="2"/><path d="m8 9 2 2 4-4M8 16h8"/>',
  teacher:'<path d="M8 18h13V4H4v5M12 8h5M12 12h5M3 22v-4a3 3 0 0 1 6 0v4"/><circle cx="6" cy="12" r="2"/>'
 };
 function icon(button,key){if(button.querySelector('.nav-tool-icon'))return;const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.classList.add('nav-tool-icon');svg.innerHTML=drawings[key]||drawings.brief;button.prepend(svg);}
 function syncExperience(){
  const active=document.querySelector('.sidebar nav [data-page].active');
  const area=active?.dataset.page||(typeof page==='string'?page:'home');document.body.dataset.area=area;
  document.querySelectorAll('.sidebar nav [data-page]').forEach(button=>{if(button===active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
  const stages=[...document.querySelectorAll('.timeline .stage')];if(!stages.length)return;
  const next=typeof LESSONS!=='undefined'?LESSONS.find(lesson=>!lesson.optional&&(typeof project==='undefined'||!project?.lessons?.[lesson.id]?.done)):null;
  stages.forEach(stage=>{const current=!!next&&stage.querySelector('[data-phase]')?.dataset.phase===next.phase;stage.classList.toggle('current-stage',current);if(current)stage.id='phaseactive';else if(stage.id==='phaseactive')stage.removeAttribute('id');});
 }
 function installExperience(){
  const nav=document.querySelector('.sidebar nav');if(!nav)return;
  if(!nav.dataset.grouped){
   const buttons=Object.fromEntries([...nav.querySelectorAll('[data-page]')].map(button=>[button.dataset.page,button]));
   for(const [key,button] of Object.entries(buttons))icon(button,key);
   const nodes=[];if(buttons.home)nodes.push(buttons.home);
   for(const [title,keys] of [['Mon aventure',['brief','workshops','story','mockup']],['J’apprends et je crée',['course','learning','guided','lab','ide']],['Je partage',['tests','teacher']]]){
    const group=document.createElement('div');group.className='nav-tool-group';const label=document.createElement('div');label.className='nav-group-label';label.textContent=title;group.append(label);for(const key of keys)if(buttons[key])group.append(buttons[key]);nodes.push(group);
   }
   nav.replaceChildren(...nodes);nav.dataset.grouped='true';
   const backup=document.querySelector('#backupProject'),submission=document.querySelector('#submissionButton'),footer=document.querySelector('.side-bottom');
   if(backup&&footer){footer.prepend(backup);backup.classList.add('primary');}if(submission){submission.classList.remove('primary');submission.classList.add('submission-secondary');}
  }
  syncExperience();
  if(!nav.dataset.observing){const crumb=document.querySelector('#crumb');if(crumb){new MutationObserver(syncExperience).observe(crumb,{childList:true,characterData:true,subtree:true});nav.dataset.observing='true';}}
 }
 window.installExperience=installExperience;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installExperience,{once:true});else installExperience();
})();
