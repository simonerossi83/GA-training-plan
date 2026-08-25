const nodeData = [
  { id:'welcome', x:95, y:380, title:'Welcome to the Company', type:'Video', icon:'video', status:'completed', branch:'core', duration:'18 min', difficulty:'Base', xp:50, skills:['Company Culture +10'], description:'Scopri cultura, valori e persone che rendono unica la nostra organizzazione.' },
  { id:'digital', x:245, y:380, title:'Digital Fundamentals', type:'Training', icon:'book', status:'completed', branch:'core', duration:'35 min', difficulty:'Base', xp:100, skills:['Digital Mindset +15'], description:'Le basi del digitale, dei modelli di business e dell’innovazione.' },
  { id:'customer', x:390, y:380, title:'Customer Centricity', type:'Training', icon:'target', status:'completed', branch:'core', duration:'45 min', difficulty:'Base', xp:100, skills:['Customer Focus +20'], description:'Metti i bisogni reali delle persone al centro delle decisioni.' },
  { id:'agile-found', x:535, y:380, title:'Agile Fundamentals', type:'Quiz', icon:'quiz', status:'completed', branch:'core', duration:'30 min', difficulty:'Base', xp:150, skills:['Agile +15'], description:'Principi, rituali e mindset per lavorare in modo agile.' },
  { id:'product-found', x:675, y:380, title:'Product Fundamentals', type:'Milestone', icon:'flag', status:'completed', branch:'core', kind:'milestone', duration:'1 h 20', difficulty:'Intermedia', xp:300, skills:['Product Thinking +20','Strategy +10'], description:'Hai consolidato le fondamenta del product management.' },
  { id:'discovery', x:820, y:250, title:'Product Discovery', type:'Training', icon:'target', status:'current', branch:'product', duration:'45 min', difficulty:'Intermedia', xp:150, skills:['Customer Research +20','Product Thinking +15'], description:'Impara a identificare problemi reali e trasformarli in opportunità di prodotto validate.', prerequisite:'Product Fundamentals' },
  { id:'customer-research', x:980, y:190, title:'Customer Research', type:'Workshop', icon:'user', status:'locked', branch:'product', duration:'2 h', difficulty:'Intermedia', xp:200, skills:['Customer Research +25','Communication +10'], description:'Progetta e conduci interviste efficaci con clienti e stakeholder.', prerequisite:'Product Discovery' },
  { id:'user-stories', x:1125, y:250, title:'User Stories', type:'Assignment', icon:'book', status:'locked', branch:'product', duration:'55 min', difficulty:'Intermedia', xp:200, skills:['Product Craft +20'], description:'Trasforma insight e bisogni in user story chiare e azionabili.', prerequisite:'Customer Research' },
  { id:'po-challenge', x:1275, y:180, title:'PO Boss Challenge', type:'Boss challenge', icon:'flame', status:'locked', branch:'product', duration:'3 h', difficulty:'Avanzata', xp:500, skills:['Product Thinking +30','Strategy +20'], description:'Affronta una sfida completa di discovery, prioritizzazione e metriche.', prerequisite:'User Stories + Product Metrics' },
  { id:'po-role', x:1390, y:285, title:'Product Owner Ready', type:'Role readiness', icon:'award', status:'locked', branch:'product', kind:'destination', duration:'—', difficulty:'82% readiness', xp:1000, skills:['Product +40','Leadership +15'], description:'Dimostra la readiness necessaria per il ruolo di Product Owner.', prerequisite:'PO Boss Challenge' },
  { id:'scrum', x:820, y:430, title:'Scrum', type:'Training', icon:'branch', status:'available', branch:'agile', duration:'50 min', difficulty:'Intermedia', xp:100, skills:['Agile +20','Teamwork +10'], description:'Ruoli, eventi e artefatti per un framework Scrum efficace.', prerequisite:'Agile Fundamentals' },
  { id:'kanban', x:975, y:420, title:'Kanban Flow', type:'Workshop', icon:'branch', status:'locked', branch:'agile', duration:'1 h 30', difficulty:'Intermedia', xp:200, skills:['Agile +20','Delivery +15'], description:'Visualizza il lavoro, limita il WIP e ottimizza il flusso.', prerequisite:'Scrum' },
  { id:'facilitation', x:1115, y:460, title:'Facilitation', type:'Challenge', icon:'user', status:'locked', branch:'agile', duration:'1 h', difficulty:'Avanzata', xp:300, skills:['Communication +25','Leadership +10'], description:'Progetta e facilita sessioni capaci di generare risultati.', prerequisite:'Kanban Flow' },
  { id:'agile-role', x:1335, y:470, title:'Agile Practitioner', type:'Certification', icon:'award', status:'locked', branch:'agile', kind:'destination', duration:'90 min', difficulty:'Avanzata', xp:1000, skills:['Agile +40'], description:'Certifica le tue competenze pratiche nel lavoro agile.', prerequisite:'Facilitation' },
  { id:'ba-fund', x:795, y:585, title:'Business Analysis', type:'Training', icon:'radar', status:'available', branch:'business', duration:'55 min', difficulty:'Intermedia', xp:100, skills:['Business +20','Analysis +15'], description:'Dai problemi di business a requisiti misurabili e condivisi.', prerequisite:'Product Fundamentals' },
  { id:'requirements', x:950, y:615, title:'Requirements', type:'Assignment', icon:'book', status:'locked', branch:'business', duration:'1 h', difficulty:'Intermedia', xp:200, skills:['Analysis +20','Communication +10'], description:'Raccogli, organizza e valida requisiti con gli stakeholder.', prerequisite:'Business Analysis' },
  { id:'data-analysis', x:1115, y:605, title:'Data Analysis', type:'Project', icon:'radar', status:'locked', branch:'business', duration:'2 h', difficulty:'Avanzata', xp:300, skills:['Data +25','Business +15'], description:'Analizza i dati per trasformarli in decisioni di business.', prerequisite:'Requirements' },
  { id:'ba-role', x:1325, y:625, title:'Business Analyst Ready', type:'Role readiness', icon:'award', status:'locked', branch:'business', kind:'destination', duration:'—', difficulty:'74% readiness', xp:1000, skills:['Business +40','Data +20'], description:'Completa il percorso per dimostrare la readiness da Business Analyst.', prerequisite:'Data Analysis' }
];

const edges = [
  ['welcome','digital','completed'],['digital','customer','completed'],['customer','agile-found','completed'],['agile-found','product-found','completed'],
  ['product-found','discovery','available'],['discovery','customer-research','locked'],['customer-research','user-stories','locked'],['user-stories','po-challenge','locked'],['po-challenge','po-role','locked'],
  ['product-found','scrum','available'],['scrum','kanban','locked'],['kanban','facilitation','locked'],['facilitation','agile-role','locked'],
  ['product-found','ba-fund','available'],['ba-fund','requirements','locked'],['requirements','data-analysis','locked'],['data-analysis','ba-role','locked'],
  ['customer-research','facilitation','cross'],['kanban','user-stories','cross'],['requirements','facilitation','cross']
];

const iconMap = { video:'video',book:'book',target:'target',quiz:'quiz',flag:'flag',user:'user',flame:'flame',award:'award',branch:'branch',radar:'radar' };
const stateLabels = { completed:'Completato',current:'In corso',available:'Disponibile',locked:'Bloccato' };
const stage = document.getElementById('map-stage');
const viewport = document.getElementById('map-viewport');
const nodesLayer = document.getElementById('nodes-layer');
const connections = document.getElementById('connections');
const panel = document.getElementById('mission-panel');
let selectedId = 'discovery';
let scale = .72;
let translate = { x:6, y:-105 };
let isDragging = false;
let dragStart = { x:0, y:0 };
let startTranslate = { x:0, y:0 };
let toastTimer;

function svgIcon(name) { return `<svg aria-hidden="true"><use href="#i-${iconMap[name] || name}"></use></svg>`; }

function renderNodes() {
  nodesLayer.innerHTML = nodeData.map(node => `
    <button class="skill-node ${node.status} ${node.kind || ''}" data-node-id="${node.id}" data-branch="${node.branch}" style="left:${node.x}px;top:${node.y}px" aria-label="${node.title}, ${stateLabels[node.status]}">
      <span class="node-orbit"><span class="node-ring"></span><span class="node-core">${svgIcon(node.icon)}</span>${node.status === 'completed' ? `<span class="node-check">${svgIcon('check')}</span>` : ''}${node.status === 'locked' ? `<span class="node-lock">${svgIcon('lock')}</span>` : ''}</span>
      <span class="node-title">${node.title}</span><span class="node-type">${node.type}</span>
    </button>`).join('');
  document.querySelectorAll('.skill-node').forEach(el => el.addEventListener('click', event => {
    event.stopPropagation();
    openNode(el.dataset.nodeId);
  }));
}

function renderEdges() {
  connections.innerHTML = edges.map(([fromId,toId,status]) => {
    const from = nodeData.find(n => n.id === fromId); const to = nodeData.find(n => n.id === toId);
    const bend = Math.max(55, Math.abs(to.x-from.x)*.42);
    const d = `M ${from.x+30} ${from.y} C ${from.x+bend} ${from.y}, ${to.x-bend} ${to.y}, ${to.x-30} ${to.y}`;
    return `<path class="connector ${status} ${toId === 'discovery' ? 'connector-flow' : ''}" d="${d}" />`;
  }).join('');
}

function renderList() {
  const stageFor = node => node.x < 740 ? '01 · FOUNDATION' : node.x < 1160 ? '02 · SPECIALIZE' : '03 · MASTER';
  let currentStage = '';
  document.getElementById('list-timeline').innerHTML = nodeData.map(node => {
    let heading = '';
    const stageLabel = stageFor(node);
    if (stageLabel !== currentStage) { currentStage = stageLabel; heading = `<div class="list-stage">${stageLabel}</div>`; }
    return `${heading}<div class="list-row ${node.status}" data-list-id="${node.id}"><span class="list-node-icon">${svgIcon(node.status === 'completed' ? 'check' : node.icon)}</span><span class="list-copy"><strong>${node.title}</strong><span>${node.type} · ${node.duration} · +${node.xp} XP</span></span><span class="list-state">${stateLabels[node.status]}</span></div>`;
  }).join('');
  document.querySelectorAll('[data-list-id]').forEach(row => row.addEventListener('click', () => { switchToMap(); openNode(row.dataset.listId); }));
}

function formatSkills(skills) {
  return skills.map(skill => { const parts=skill.match(/^(.*) (\+\d+)$/); return parts ? `<span>${parts[1]} <b>${parts[2]}</b></span>` : `<span>${skill}</span>`; }).join('');
}

function openNode(id) {
  selectedId = id;
  const node = nodeData.find(item => item.id === id);
  if (!node) return;
  panel.classList.remove('closed');
  const badge = document.getElementById('panel-status');
  badge.className = `status-badge ${node.status === 'current' ? 'in-progress' : node.status}`;
  badge.innerHTML = `<i></i>${stateLabels[node.status].toUpperCase()}`;
  document.getElementById('panel-icon').innerHTML = `${svgIcon(node.icon)}<span></span>`;
  document.getElementById('panel-kicker').textContent = `${node.status === 'current' ? 'MISSIONE CORRENTE' : node.status === 'locked' ? 'MISSIONE BLOCCATA' : 'MISSIONE'} · ${node.type.toUpperCase()}`;
  document.getElementById('panel-title').textContent = node.title;
  document.getElementById('panel-description').textContent = node.description;
  document.getElementById('panel-duration').textContent = node.duration;
  document.getElementById('panel-difficulty').textContent = node.difficulty;
  document.getElementById('panel-xp').textContent = `+${node.xp} XP`;
  document.getElementById('panel-skills').innerHTML = formatSkills(node.skills);
  const prereq = document.getElementById('panel-prerequisite');
  prereq.innerHTML = `<span class="section-label">PREREQUISITI</span><div><span class="check-circle">${svgIcon(node.status === 'locked' ? 'lock' : 'check')}</span><p><strong>${node.prerequisite || 'Nessun prerequisito'}</strong><small>${node.status === 'locked' ? 'Da completare per sbloccare la missione' : 'Requisito soddisfatto'}</small></p></div>`;
  const progressWrap = document.getElementById('mission-progress-wrap');
  const action = document.getElementById('mission-action');
  progressWrap.hidden = node.status !== 'current';
  action.disabled = node.status === 'locked' || node.status === 'completed';
  if (node.status === 'current') action.querySelector('span').textContent = 'CONTINUA MISSIONE';
  if (node.status === 'available') action.querySelector('span').textContent = 'INIZIA MISSIONE';
  if (node.status === 'locked') action.querySelector('span').textContent = 'MISSIONE BLOCCATA';
  if (node.status === 'completed') action.querySelector('span').textContent = 'RIVEDI CONTENUTO';
  document.querySelectorAll('.skill-node').forEach(el => el.classList.toggle('selected',el.dataset.nodeId===id));
}

function setTransform(animate=false) {
  stage.style.transition = animate ? 'transform .45s cubic-bezier(.2,.8,.2,1)' : 'none';
  stage.style.transform = `translate(${translate.x}px,${translate.y}px) scale(${scale})`;
  if (animate) setTimeout(() => stage.style.transition='none',500);
}

function focusNode(id, targetScale=Math.max(scale,.76)) {
  const node = nodeData.find(item => item.id === id); if (!node) return;
  scale = Math.min(1.15, targetScale);
  const usableWidth = viewport.clientWidth;
  translate.x = usableWidth*.48 - node.x*scale;
  translate.y = viewport.clientHeight*.5 - node.y*scale;
  setTransform(true);
}

function clampScale(value) { return Math.min(1.25,Math.max(.52,value)); }
function zoom(delta) {
  const old = scale; scale=clampScale(scale+delta);
  const cx=viewport.clientWidth/2, cy=viewport.clientHeight/2;
  translate.x = cx-(cx-translate.x)*(scale/old); translate.y=cy-(cy-translate.y)*(scale/old); setTransform(true);
}

function switchToMap() {
  document.getElementById('map-viewport').hidden=false; document.getElementById('journey-list').hidden=true;
  document.getElementById('map-view-button').classList.add('active'); document.getElementById('list-view-button').classList.remove('active');
  document.getElementById('map-view-button').setAttribute('aria-selected','true'); document.getElementById('list-view-button').setAttribute('aria-selected','false');
  setTimeout(()=>focusNode(selectedId,.76),20);
}

function showToast(title,copy) {
  clearTimeout(toastTimer); document.getElementById('toast-title').textContent=title; document.getElementById('toast-copy').textContent=copy;
  document.getElementById('toast').classList.add('show'); toastTimer=setTimeout(()=>document.getElementById('toast').classList.remove('show'),4500);
}

function completeCurrentMission() {
  const current=nodeData.find(n=>n.id===selectedId); if (!current || current.status!=='current') return;
  current.status='completed'; const next=nodeData.find(n=>n.id==='customer-research'); next.status='available';
  const edge=edges.find(e=>e[0]===current.id && e[1]===next.id); if(edge) edge[2]='available';
  document.getElementById('xp-current').textContent='2.600'; document.getElementById('xp-bar').style.width='86.7%';
  document.getElementById('journey-percent').textContent='47%'; document.querySelector('.journey-ring').style.setProperty('--progress',47);
  renderNodes(); renderEdges(); renderList(); openNode('customer-research'); focusNode('customer-research',.82); showToast('Missione completata!','+150 XP · Customer Research sbloccato');
  setTimeout(() => document.getElementById('celebration-modal').hidden = false, 650);
}

renderNodes(); renderEdges(); renderList(); setTransform(); openNode('discovery');

document.getElementById('zoom-in').addEventListener('click',()=>zoom(.12));
document.getElementById('zoom-out').addEventListener('click',()=>zoom(-.12));
document.getElementById('center-map').addEventListener('click',()=>focusNode('discovery',.82));
document.getElementById('close-panel').addEventListener('click',()=>panel.classList.add('closed'));
document.getElementById('map-view-button').addEventListener('click',switchToMap);
document.getElementById('list-view-button').addEventListener('click',()=>{
  document.getElementById('map-viewport').hidden=true; document.getElementById('journey-list').hidden=false; panel.classList.add('closed');
  document.getElementById('list-view-button').classList.add('active'); document.getElementById('map-view-button').classList.remove('active');
  document.getElementById('list-view-button').setAttribute('aria-selected','true'); document.getElementById('map-view-button').setAttribute('aria-selected','false');
});
document.getElementById('continue-from-list').addEventListener('click',()=>{ switchToMap(); openNode('discovery'); });
document.getElementById('fullscreen-map').addEventListener('click',()=>{ const target=document.querySelector('.map-card'); if(!document.fullscreenElement) target.requestFullscreen?.(); else document.exitFullscreen?.(); });
document.getElementById('toast-close').addEventListener('click',()=>document.getElementById('toast').classList.remove('show'));

document.getElementById('mission-action').addEventListener('click',()=>{
  const node=nodeData.find(n=>n.id===selectedId); if (!node) return;
  if (node.status==='current') { completeCurrentMission(); return; }
  if (node.status==='available') { node.status='current'; renderNodes(); renderList(); openNode(node.id); document.getElementById('mission-progress-label').textContent='0%'; document.getElementById('mission-progress-bar').style.width='0%'; showToast('Missione avviata',`${node.title} · Il viaggio continua`); }
});

viewport.addEventListener('pointerdown',e=>{ if(e.target.closest('.skill-node,.zoom-controls')) return; isDragging=true; dragStart={x:e.clientX,y:e.clientY}; startTranslate={...translate}; viewport.setPointerCapture?.(e.pointerId); });
viewport.addEventListener('pointermove',e=>{ if(!isDragging) return; translate.x=startTranslate.x+(e.clientX-dragStart.x); translate.y=startTranslate.y+(e.clientY-dragStart.y); setTransform(); });
viewport.addEventListener('pointerup',()=>isDragging=false); viewport.addEventListener('pointercancel',()=>isDragging=false);
viewport.addEventListener('wheel',e=>{ e.preventDefault(); zoom(e.deltaY<0?.08:-.08); },{passive:false});

document.querySelectorAll('.path-pill').forEach(pill=>pill.addEventListener('click',()=>{
  document.querySelectorAll('.path-pill').forEach(p=>p.classList.remove('active')); pill.classList.add('active'); const filter=pill.dataset.filter;
  document.querySelectorAll('.skill-node').forEach(node=>node.classList.toggle('hidden-by-filter',filter!=='all' && !['core',filter].includes(node.dataset.branch)));
}));

const search=document.getElementById('node-search');
search.addEventListener('input',()=>{
  const q=search.value.trim().toLowerCase(); document.querySelectorAll('.skill-node').forEach(el=>el.classList.remove('search-hit'));
  if(q.length<2) return; const match=nodeData.find(n=>n.title.toLowerCase().includes(q)); if(match){ const el=document.querySelector(`[data-node-id="${match.id}"]`); el.classList.add('search-hit'); openNode(match.id); focusNode(match.id,.9); }
});
document.addEventListener('keydown',e=>{ if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();} if(e.key==='Escape'){ panel.classList.add('closed'); document.getElementById('coach-popover').hidden=true; } });

document.getElementById('coach-action').addEventListener('click',()=>document.getElementById('coach-popover').hidden=false);
document.getElementById('close-coach').addEventListener('click',()=>document.getElementById('coach-popover').hidden=true);
document.querySelectorAll('.coach-prompts button').forEach(button=>button.addEventListener('click',()=>{ document.querySelector('.coach-popover p').innerHTML=button.textContent.includes('skill')?'Per raggiungere la readiness da Product Owner, concentrati su <strong>Customer Research</strong> e <strong>Product Strategy</strong>. Sono le aree con il gap maggiore.':'Questa missione collega le fondamenta al lavoro sul campo: ti prepara a validare problemi prima di investire in una soluzione.'; }));
window.addEventListener('resize',()=>{ if(window.innerWidth<820 && scale>.72){scale=.68;setTransform();} });
