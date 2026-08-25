const navConfigs = {
  learner: [
    ['dashboard','radar','Dashboard'],['journey','map','Journey'],['missions','target','Missioni','3'],['skills','spark','Skill'],['achievements','award','Traguardi'],['profile','user','Profilo']
  ],
  manager: [
    ['manager-dashboard','radar','Overview'],['journey','map','My Journey'],['team','user','Il mio team','5'],['team-map','branch','Team Map'],['analytics','radar','Analytics'],['profile','user','Profilo']
  ],
  admin: [
    ['admin-dashboard','radar','Dashboard'],['paths','map','Percorsi','6'],['builder','branch','Path Builder'],['library','book','Training Library'],['users','user','Utenti'],['cohorts','target','Cohort'],['analytics','radar','Analytics'],['settings','reset','Impostazioni']
  ]
};

const members = [
  ['Anna Bianchi','AB','Product Designer','67%','2.820','Basso'],
  ['Marco Villa','MV','Business Analyst','54%','2.140','Medio'],
  ['Luca Ricci','LR','Junior PO','38%','1.760','Alto'],
  ['Sara Conti','SC','UX Researcher','72%','3.050','Basso'],
  ['Diego Fontana','DF','Product Analyst','46%','1.980','Medio']
];

const skillProfile = [
  ['Product Thinking','Advanced',82],['Customer Research','Practitioner',68],['Business Analysis','Practitioner',61],['Agile Delivery','Advanced',76],['Data Literacy','Foundation',48],['Leadership','Foundation',42],['Communication','Advanced',79],['Product Strategy','Practitioner',57]
];

const builderNodes = [
  {id:'b1',x:90,y:280,title:'Start',type:'Milestone',icon:'flag'},
  {id:'b2',x:215,y:280,title:'Digital Fundamentals',type:'Training',icon:'book'},
  {id:'b3',x:350,y:280,title:'Product Fundamentals',type:'Milestone',icon:'flag'},
  {id:'b4',x:480,y:185,title:'Product Discovery',type:'Training',icon:'target'},
  {id:'b5',x:480,y:375,title:'Scrum',type:'Training',icon:'branch'},
  {id:'b6',x:610,y:185,title:'Customer Research',type:'Workshop',icon:'user'},
  {id:'b7',x:610,y:375,title:'Kanban Flow',type:'Assignment',icon:'book'},
  {id:'b8',x:680,y:280,title:'Boss Challenge',type:'Challenge',icon:'flame'}
];
const builderEdges = [['b1','b2'],['b2','b3'],['b3','b4'],['b3','b5'],['b4','b6'],['b5','b7'],['b6','b8'],['b7','b8']];
let selectedBuilderNode = 'b4';
let activeRole = 'learner';
let currentSection = 'journey';

function statCard(icon,value,label,trend) {
  return `<article class="content-card stat-card"><span class="stat-icon">${svgIcon(icon)}</span><div><strong>${value}</strong><span>${label}</span><small>${trend}</small></div></article>`;
}

function dashboardTemplate() {
  return `<div class="dashboard-grid">
    <div class="dashboard-main">
      <article class="content-card dashboard-hero"><span class="hero-kicker">CONTINUE YOUR JOURNEY</span><h2>Riparti da Product Discovery</h2><p>Hai già completato il 65% della missione. Continua a scoprire come trasformare problemi reali in opportunità di prodotto validate.</p><div class="hero-mission-meta"><span>PROGRESSO<strong>65%</strong></span><span>TEMPO RIMANENTE<strong>~ 15 min</strong></span><span>RICOMPENSA<strong>+150 XP</strong></span></div><div class="hero-actions"><button class="solid-action" data-action="open-journey">CONTINUA MISSIONE ${svgIcon('chevron')}</button><button class="ghost-action" data-action="coach">✦ Chiedi a EVA</button></div></article>
      <div class="dashboard-stats">${statCard('flame','12','giorni di streak','Il tuo record è 18')}${statCard('check','8','missioni completate','+2 questa settimana')}${statCard('spark','2.450','XP totali','Top 18% della cohort')}${statCard('award','5','badge ottenuti','1 quasi sbloccato')}</div>
      <article class="content-card"><div class="card-head"><h2>Missioni attive</h2><button data-action="missions">VEDI TUTTE →</button></div><div class="card-body quest-list">
        <div class="quest-item"><span class="quest-icon">${svgIcon('target')}</span><span class="quest-copy"><strong>Product Discovery</strong><span>Main quest · 65% completato</span></span><b class="quest-reward">+150 XP</b></div>
        <div class="quest-item"><span class="quest-icon">${svgIcon('video')}</span><span class="quest-copy"><strong>UX Research: field notes</strong><span>Side quest · 18 minuti</span></span><b class="quest-reward">+50 XP</b></div>
        <div class="quest-item"><span class="quest-icon">${svgIcon('flame')}</span><span class="quest-copy"><strong>Completa 2 missioni</strong><span>Weekly quest · 1 di 2</span></span><b class="quest-reward">+200 XP</b></div>
      </div></article>
    </div>
    <div class="dashboard-side">
      <article class="content-card"><div class="card-head"><h3>Prossimo sblocco</h3><span>1 requisito rimasto</span></div><div class="card-body"><div class="next-unlock"><span class="unlock-icon">${svgIcon('user')}</span><div><strong>Customer Research</strong><span>Workshop · 2 ore · +200 XP</span></div></div><div class="unlock-progress"><div><span>Product Discovery</span><b>65%</b></div><div class="progress-bar"><i style="width:65%"></i></div></div></div></article>
      <article class="content-card"><div class="card-head"><h3>Ultimi traguardi</h3><button data-action="achievements">COLLEZIONE →</button></div><div class="card-body badge-strip"><span class="badge-mini"><i>${svgIcon('flag')}</i><span>Foundation</span></span><span class="badge-mini"><i>${svgIcon('spark')}</i><span>First step</span></span><span class="badge-mini"><i>${svgIcon('flame')}</i><span>On fire</span></span><span class="badge-mini"><i>${svgIcon('award')}</i><span>Explorer</span></span></div></article>
      <article class="content-card"><div class="card-head"><h3>Percorso consigliato</h3><span class="status-chip amber">88% MATCH</span></div><div class="card-body next-unlock"><span class="unlock-icon">${svgIcon('target')}</span><div><strong>Product Owner Path</strong><span>Basato su skill, interessi e obiettivi di carriera.</span><button class="ghost-action" data-action="open-journey" style="margin-top:10px">ESPLORA IL RAMO</button></div></div></article>
    </div>
  </div>`;
}

function missionsTemplate() {
  const cards = nodeData.filter(node => ['current','available','locked'].includes(node.status)).slice(0,8).map(node => `<article class="content-card mission-card ${node.status}" data-node-jump="${node.id}"><div class="mission-card-top"><span class="mission-type-icon">${svgIcon(node.icon)}</span><span class="status-chip ${node.status==='current'?'amber':node.status==='available'?'blue':'gray'}">${stateLabels[node.status]}</span></div><h3>${node.title}</h3><p>${node.description}</p><div class="mission-card-foot"><span>${node.type} · ${node.duration}</span><b>+${node.xp} XP</b></div></article>`).join('');
  return `<div class="mission-page-layout"><div><div class="mission-filters"><button class="filter-button active">Tutte</button><button class="filter-button">Main quest</button><button class="filter-button">Side quest</button><button class="filter-button">Weekly</button><button class="filter-button">Completate</button></div><div class="mission-grid">${cards}</div></div><aside class="content-card"><div class="card-head"><h2>Quest log</h2><span>3 attive</span></div><div class="quest-board">
    <div class="quest-board-item"><div><span class="status-chip amber">MAIN QUEST</span><b class="quest-reward">+500 XP</b></div><h3>Product Foundations</h3><p>Completa tutte le missioni fondamentali del percorso Product.</p><div class="quest-progress-line"><div class="progress-bar"><i style="width:72%"></i></div><span>5 / 7</span></div></div>
    <div class="quest-board-item"><div><span class="status-chip blue">WEEKLY</span><b class="quest-reward">+200 XP</b></div><h3>Momentum builder</h3><p>Completa due missioni entro venerdì.</p><div class="quest-progress-line"><div class="progress-bar"><i style="width:50%"></i></div><span>1 / 2</span></div></div>
    <div class="quest-board-item"><div><span class="status-chip green">TEAM QUEST</span><b class="quest-reward">+300 XP</b></div><h3>Learn together</h3><p>Il team deve completare 20 missioni questa settimana.</p><div class="quest-progress-line"><div class="progress-bar"><i style="width:65%"></i></div><span>13 / 20</span></div></div>
  </div></aside></div>`;
}

function skillsTemplate() {
  const rows = skillProfile.map(([name,level,value]) => `<div class="skill-row"><span class="skill-name"><strong>${name}</strong><span>${value*10} skill points</span></span><div class="progress-bar"><i style="width:${value}%"></i></div><span class="skill-level"><b>${value}%</b>${level}</span></div>`).join('');
  return `<div class="skills-layout"><article class="content-card radar-card"><div class="card-head"><h2>Skill Radar</h2><span>Digital Product Academy</span></div><div class="card-body"><svg class="radar-chart" viewBox="0 0 300 300" aria-label="Radar delle competenze"><polygon class="radar-grid" points="150,30 253,90 253,210 150,270 47,210 47,90"/><polygon class="radar-grid" points="150,66 222,108 222,192 150,234 78,192 78,108"/><polygon class="radar-grid" points="150,102 191,126 191,174 150,198 109,174 109,126"/><path class="radar-axis" d="M150 30v240M47 90l206 120M253 90 47 210"/><polygon class="radar-area" points="150,49 225,107 210,185 150,220 84,188 69,103"/><circle class="radar-point" cx="150" cy="49" r="3"/><circle class="radar-point" cx="225" cy="107" r="3"/><circle class="radar-point" cx="210" cy="185" r="3"/><circle class="radar-point" cx="150" cy="220" r="3"/><circle class="radar-point" cx="84" cy="188" r="3"/><circle class="radar-point" cx="69" cy="103" r="3"/><text class="radar-label" x="150" y="18" text-anchor="middle">PRODUCT</text><text class="radar-label" x="258" y="86">BUSINESS</text><text class="radar-label" x="260" y="224">DATA</text><text class="radar-label" x="150" y="288" text-anchor="middle">LEADERSHIP</text><text class="radar-label" x="7" y="224">AGILE</text><text class="radar-label" x="2" y="86">CUSTOMER</text></svg><div class="skill-legend"><span>Livello medio 3.1</span><span>↑ 12% ultimi 90 giorni</span><span>2 skill quasi avanzate</span></div></div></article><article class="content-card"><div class="card-head"><h2>Le mie competenze</h2><button>ORDINA PER LIVELLO</button></div><div class="card-body skill-bars">${rows}</div></article></div>`;
}

function achievementsTemplate() {
  const badges = [
    ['flag','Foundation Hero','Completa tutte le missioni Foundation.','Ottenuto il 14 maggio',false],['spark','First Step','Completa la tua prima missione.','Ottenuto il 6 aprile',false],['flame','On Fire','Mantieni una serie di 10 giorni.','Ottenuto ieri',false],['award','Explorer','Inizia il tuo primo ramo opzionale.','Ottenuto il 18 maggio',false],['target','Perfect Score','Ottieni il 100% in un assessment.','92% miglior punteggio',true],['user','Mentor','Supporta almeno tre colleghi.','1 di 3 colleghi',true],['branch','Pathfinder','Completa due specializzazioni.','0 di 2 percorsi',true],['check','Completionist','Completa tutti i contenuti opzionali.','4 di 11 opzionali',true]
  ];
  return `<div class="achievement-summary"><article class="content-card achievement-level"><span class="badge-hero">${svgIcon('award')}</span><div><span>COLLECTION LEVEL</span><strong>Rising Explorer</strong><span>5 badge su 18 sbloccati</span></div></article><article class="content-card achievement-stat"><strong>5</strong><span>Badge ottenuti</span></article><article class="content-card achievement-stat"><strong>2</strong><span>Rari</span></article><article class="content-card achievement-stat"><strong>28%</strong><span>Collezione</span></article></div><div class="achievement-grid">${badges.map(([icon,title,copy,meta,locked])=>`<article class="content-card achievement-card ${locked?'locked':''}" ${!locked?'data-action="celebrate"':''}><span class="achievement-emblem">${svgIcon(locked?'lock':icon)}</span><h3>${title}</h3><p>${copy}</p><small>${meta}</small></article>`).join('')}</div>`;
}

function profileTemplate() {
  return `<article class="content-card profile-hero"><span class="profile-avatar-large">AR</span><div class="profile-copy"><h2>Alessia Riva</h2><p>Product Designer · Digital Experience · Milano</p><div class="profile-tags"><span>Product Owner Path</span><span>Specialist</span><span>12 giorni di streak</span></div></div><div class="profile-level"><div class="journey-ring" style="--progress:82"><span><strong>LV. 7</strong><small>2.450 XP</small></span></div></div></article><div class="profile-grid"><div class="dashboard-main"><article class="content-card"><div class="card-body profile-stats"><div><strong>42%</strong><span>Journey completato</span></div><div><strong>8</strong><span>Training completati</span></div><div><strong>5</strong><span>Badge ottenuti</span></div><div><strong>3.1</strong><span>Skill level medio</span></div></div></article><article class="content-card"><div class="card-head"><h2>Product Owner Readiness</h2><span class="status-chip amber">82% READY</span></div><div class="card-body readiness-list">${[['Product skills',90],['Business skills',75],['Leadership',70],['Mandatory training',100],['Assessment score',85]].map(([name,value])=>`<div class="readiness-row"><span>${name}</span><div class="progress-bar"><i style="width:${value}%"></i></div><b>${value}%</b></div>`).join('')}</div></article></div><aside class="content-card"><div class="card-head"><h2>Certificazioni</h2><span>2 attive</span></div><div class="card-body"><div class="cert-item"><span class="cert-seal">${svgIcon('award')}</span><div><strong>Digital Foundations</strong><span>Emessa il 14 maggio 2026</span></div></div><div class="cert-item"><span class="cert-seal">${svgIcon('award')}</span><div><strong>Agile Fundamentals</strong><span>Emessa il 2 giugno 2026</span></div></div><div class="cert-item" style="opacity:.45"><span class="cert-seal">${svgIcon('lock')}</span><div><strong>Product Owner</strong><span>82% readiness</span></div></div></div></aside></div>`;
}

function teamTemplate() {
  return `<div class="kpi-grid"><article class="content-card kpi-card"><span>TEAM MEMBERS</span><strong>12</strong><small>11 attivi questa settimana</small></article><article class="content-card kpi-card"><span>COMPLETION RATE</span><strong>58%</strong><small>↑ 6% vs mese scorso</small></article><article class="content-card kpi-card"><span>AVG. SKILL LEVEL</span><strong>2.8</strong><small>↑ 0.3 in 90 giorni</small></article><article class="content-card kpi-card"><span>AT RISK</span><strong>2</strong><small style="color:#e2837b">Richiedono attenzione</small></article></div><div class="team-layout"><article class="content-card"><div class="card-head"><h2>Progressione del team</h2><button>ESPORTA CSV</button></div><table class="team-table"><thead><tr><th>PERSONA</th><th>JOURNEY</th><th>PROGRESSO</th><th>XP</th><th>RISCHIO</th></tr></thead><tbody>${members.map(([name,initials,role,progress,xp,risk])=>`<tr data-action="member"><td><span class="member-cell"><i class="member-avatar">${initials}</i><span><strong>${name}</strong><span>${role}</span></span></span></td><td>Product Academy</td><td><span class="table-progress"><span class="progress-bar"><i style="width:${progress}"></i></span><b>${progress}</b></span></td><td>${xp}</td><td><i class="risk-dot ${risk==='Basso'?'low':risk==='Medio'?'mid':'high'}"></i>${risk}</td></tr>`).join('')}</tbody></table></article><aside class="content-card"><div class="card-head"><h2>Skill gap prioritari</h2><span>Team Product</span></div><div class="card-body gap-list">${[['Data Literacy',-28],['Product Strategy',-21],['Leadership',-17],['Customer Research',-12]].map(([name,gap])=>`<div class="gap-item"><div><span>${name}</span><b>${gap}%</b></div><div class="progress-bar"><i style="width:${100+gap}%"></i></div></div>`).join('')}<button class="ghost-action" style="margin-top:8px">ASSEGNA TRAINING</button></div></aside></div>`;
}

function teamMapTemplate() {
  return `<div class="content-card" style="min-height:570px;position:relative;overflow:hidden;background-color:#0d0f12;background-image:radial-gradient(circle,rgba(255,255,255,.055) 1px,transparent 1px);background-size:24px 24px"><div class="card-head"><h2>Digital Product Academy · Team overlay</h2><div><span class="status-chip green">12 MEMBERS</span> <button>FILTRA TEAM</button></div></div><div style="position:absolute;inset:50px 0 0;padding:55px;display:flex;align-items:center;justify-content:space-around;gap:30px"><div class="next-unlock"><span class="unlock-icon" style="color:var(--green);border-color:rgba(var(--green-rgb),.4)">${svgIcon('check')}</span><div><strong>Product Fundamentals</strong><span>12 completati</span><div class="badge-strip" style="margin-top:7px"><i class="member-avatar">AB</i><i class="member-avatar">MV</i><i class="member-avatar">SC</i></div></div></div><span style="height:1px;flex:1;background:linear-gradient(90deg,var(--green),var(--accent))"></span><div class="next-unlock"><span class="unlock-icon">${svgIcon('target')}</span><div><strong>Product Discovery</strong><span>7 utenti · 2 in ritardo</span><div class="badge-strip" style="margin-top:7px"><i class="member-avatar">LR</i><i class="member-avatar">DF</i><i class="member-avatar">+5</i></div></div></div><span style="height:1px;flex:1;background:#353941"></span><div class="next-unlock"><span class="unlock-icon" style="color:#777;border-color:#444">${svgIcon('lock')}</span><div><strong>Customer Research</strong><span>3 utenti sbloccati</span></div></div></div><div class="bottleneck" style="position:absolute;bottom:20px;left:20px;right:20px"><strong>Bottleneck rilevato:</strong> il 37% del team rallenta su Product Discovery. Suggerimento: pianifica un workshop con il trainer.</div></div>`;
}

function analyticsTemplate() {
  return `<div class="kpi-grid"><article class="content-card kpi-card"><span>ACTIVE LEARNERS</span><strong>186</strong><small>↑ 12 questa settimana</small></article><article class="content-card kpi-card"><span>COMPLETION RATE</span><strong>64%</strong><small>↑ 4,2% vs Q2</small></article><article class="content-card kpi-card"><span>AVG. COMPLETION</span><strong>18,4d</strong><small>↓ 2,1 giorni</small></article><article class="content-card kpi-card"><span>ROLE READY</span><strong>37</strong><small>8 questo mese</small></article></div><div class="analytics-layout"><div class="dashboard-main"><article class="content-card chart-card"><div class="card-head"><h2>Completamenti e utenti attivi</h2><span>Ultimi 6 mesi</span></div><div class="chart-area">${[[36,57],[42,64],[49,69],[46,75],[61,83],[72,91]].map(([a,b])=>`<span class="bar-group"><i class="chart-bar secondary" style="height:${b}%"></i><i class="chart-bar" style="height:${a}%"></i></span>`).join('')}</div><div class="chart-labels"><span>Mar</span><span>Apr</span><span>Mag</span><span>Giu</span><span>Lug</span><span>Ago</span></div></article><article class="content-card"><div class="card-head"><h2>Path analytics · distribuzione utenti</h2><span>Digital Product Academy</span></div><div class="heatmap">${Array.from({length:48},(_,i)=>`<i class="heat-cell" style="--heat:${[.05,.08,.12,.18,.24,.35,.5,.7][(i*7+i%3)%8]}"></i>`).join('')}</div><div class="bottleneck"><strong>37% drop-off</strong> sul nodo Product Discovery · 24 utenti fermi da più di 14 giorni.</div></article></div><aside class="dashboard-side"><article class="content-card"><div class="card-head"><h2>Stato percorsi</h2><span>186 learners</span></div><div class="donut-wrap"><div class="large-donut"><span><strong>64%</strong><small>COMPLETION</small></span></div><div class="donut-legend"><span><i style="background:var(--green)"></i>Completati 64%</span><span><i style="background:var(--accent)"></i>In corso 18%</span><span><i style="background:#333740"></i>Inattivi 18%</span></div></div></article><article class="content-card"><div class="card-head"><h2>Percorsi più popolari</h2></div><div class="card-body gap-list">${[['Product Academy',82],['Leadership Academy',68],['Data Academy',54],['Agile Academy',43]].map(([name,value])=>`<div class="gap-item"><div><span>${name}</span><b style="color:var(--accent)">${value}</b></div><div class="progress-bar"><i style="width:${value}%"></i></div></div>`).join('')}</div></article></aside></div>`;
}

function adminDashboardTemplate() {
  return `<div class="kpi-grid"><article class="content-card kpi-card"><span>UTENTI ATTIVI</span><strong>248</strong><small>↑ 18 negli ultimi 30 giorni</small></article><article class="content-card kpi-card"><span>PERCORSI PUBBLICATI</span><strong>6</strong><small>2 draft in revisione</small></article><article class="content-card kpi-card"><span>TRAINING LIBRARY</span><strong>84</strong><small>12 aggiornati questo mese</small></article><article class="content-card kpi-card"><span>COHORT ATTIVE</span><strong>4</strong><small>91 partecipanti</small></article></div><div class="dashboard-grid"><div class="dashboard-main"><article class="content-card chart-card"><div class="card-head"><h2>Learning engagement</h2><span>Ultimi 6 mesi</span></div><div class="chart-area">${[35,48,44,61,70,81].map(v=>`<span class="bar-group"><i class="chart-bar" style="height:${v}%"></i></span>`).join('')}</div><div class="chart-labels"><span>Mar</span><span>Apr</span><span>Mag</span><span>Giu</span><span>Lug</span><span>Ago</span></div></article><article class="content-card"><div class="card-head"><h2>Percorsi da monitorare</h2><button data-action="paths">GESTISCI PERCORSI →</button></div><div class="card-body quest-list"><div class="quest-item"><span class="quest-icon">${svgIcon('map')}</span><span class="quest-copy"><strong>Digital Product Academy</strong><span>186 assegnati · 64% completion</span></span><span class="status-chip green">PUBLISHED</span></div><div class="quest-item"><span class="quest-icon">${svgIcon('map')}</span><span class="quest-copy"><strong>Leadership Academy v2</strong><span>Ultima modifica 2 ore fa</span></span><span class="status-chip amber">REVIEW</span></div><div class="quest-item"><span class="quest-icon">${svgIcon('map')}</span><span class="quest-copy"><strong>Data Academy</strong><span>32 assegnati · 41% completion</span></span><span class="status-chip green">PUBLISHED</span></div></div></article></div><aside class="dashboard-side"><article class="content-card"><div class="card-head"><h3>Quick actions</h3></div><div class="card-body" style="display:grid;gap:7px"><button class="solid-action" data-action="builder">${svgIcon('branch')} CREA NUOVO PERCORSO</button><button class="ghost-action">${svgIcon('book')} AGGIUNGI TRAINING</button><button class="ghost-action">${svgIcon('user')} IMPORTA UTENTI</button><button class="ghost-action">✦ CREA CON AI</button></div></article><article class="content-card"><div class="card-head"><h3>Attività recente</h3></div><div class="card-body quest-list"><div class="quest-item"><span class="member-avatar">LC</span><span class="quest-copy"><strong>Laura ha pubblicato Leadership v2</strong><span>12 minuti fa</span></span></div><div class="quest-item"><span class="member-avatar">MP</span><span class="quest-copy"><strong>Marco ha assegnato 18 utenti</strong><span>1 ora fa</span></span></div><div class="quest-item"><span class="member-avatar">AI</span><span class="quest-copy"><strong>AI ha generato una bozza</strong><span>3 ore fa</span></span></div></div></article></aside></div>`;
}

function pathsTemplate() {
  const paths = [['Digital Product Academy','v3','Published','248','64%','12 ago'],['Leadership Academy','v2','Review','64','52%','Oggi'],['Data Academy','v1','Published','82','41%','18 ago'],['New Hire Journey','v5','Published','36','91%','20 ago'],['Sales Academy','v1','Draft','—','—','Ieri'],['Graduate Program 2026','v2','Archived','25','88%','4 lug']];
  return `<div class="path-list">${paths.map(([name,version,status,users,progress,updated])=>`<article class="path-row"><span class="path-icon">${svgIcon('map')}</span><span class="path-name"><strong>${name}</strong><span>${version} · Ultimo aggiornamento ${updated}</span></span><span class="path-meta"><strong>${users}</strong>utenti</span><span class="path-meta"><strong>${progress}</strong>completion</span><span class="status-chip ${status==='Published'?'green':status==='Review'?'amber':status==='Draft'?'blue':'gray'}">${status}</span><button class="ghost-action" data-action="builder">MODIFICA</button><button class="row-menu">•••</button></article>`).join('')}</div><div class="card-head" style="border:0;padding:22px 0 10px"><h2>Template disponibili</h2><button>VEDI TUTTI</button></div><div class="template-grid">${[['New Hire Journey','Onboarding completo per nuovi assunti','18 nodi'],['Product Academy','Fondamenta e specializzazioni Product','32 nodi'],['Leadership Academy','Crescita manageriale e people skill','24 nodi']].map(([name,copy,nodes])=>`<article class="content-card template-card" data-action="template"><span class="path-icon">${svgIcon('branch')}</span><h3>${name}</h3><p>${copy}</p><small>${nodes} · Duplica e personalizza</small></article>`).join('')}</div>`;
}

function libraryTemplate() {
  return `<div class="kpi-grid"><article class="content-card kpi-card"><span>TOTAL CONTENT</span><strong>84</strong><small>12 aggiornati di recente</small></article><article class="content-card kpi-card"><span>TRAINING</span><strong>31</strong><small>37% della library</small></article><article class="content-card kpi-card"><span>ASSESSMENT</span><strong>18</strong><small>Media score 84%</small></article><article class="content-card kpi-card"><span>LIVE EVENTS</span><strong>7</strong><small>3 in calendario</small></article></div><article class="content-card"><div class="card-head"><h2>Training Library</h2><div><button>IMPORTA CSV</button><button class="solid-action" style="margin-left:8px">+ NUOVO CONTENUTO</button></div></div><table class="team-table"><thead><tr><th>CONTENUTO</th><th>TIPO</th><th>DURATA</th><th>UTILIZZO</th><th>RATING</th></tr></thead><tbody>${nodeData.slice(1,10).map(node=>`<tr><td><span class="member-cell"><i class="path-icon">${svgIcon(node.icon)}</i><span><strong>${node.title}</strong><span>${node.description.slice(0,42)}…</span></span></span></td><td><span class="status-chip gray">${node.type}</span></td><td>${node.duration}</td><td>${Math.floor(node.x/8)} percorsi</td><td>★ ${(4.1+(node.x%8)/10).toFixed(1)}</td></tr>`).join('')}</tbody></table></article>`;
}

function usersTemplate() {
  const expanded=[...members,['Giulia Serra','GS','Scrum Master','63%','2.620','Basso'],['Paolo Neri','PN','Data Analyst','29%','1.240','Alto']];
  return `<article class="content-card"><div class="card-head"><h2>Utenti e assegnazioni</h2><div><button>IMPORTA CSV</button><button class="solid-action" style="margin-left:8px">+ AGGIUNGI UTENTE</button></div></div><table class="team-table"><thead><tr><th>UTENTE</th><th>DIPARTIMENTO</th><th>PERCORSO</th><th>PROGRESSO</th><th>STATO</th></tr></thead><tbody>${expanded.map(([name,initials,role,progress,xp,risk])=>`<tr><td><span class="member-cell"><i class="member-avatar">${initials}</i><span><strong>${name}</strong><span>${role}</span></span></span></td><td>Digital Experience</td><td>Product Academy</td><td><span class="table-progress"><span class="progress-bar"><i style="width:${progress}"></i></span><b>${progress}</b></span></td><td><span class="status-chip ${risk==='Alto'?'amber':'green'}">${risk==='Alto'?'INATTIVO':'ATTIVO'}</span></td></tr>`).join('')}</tbody></table></article>`;
}

function cohortsTemplate() {
  const cohorts=[['Graduate Program September 2026','25','02 set 2026','28 feb 2027','12%'],['Product Academy Q3','32','01 lug 2026','30 nov 2026','46%'],['Leadership Sprint','18','15 ago 2026','15 ott 2026','31%'],['New Hire August','16','04 ago 2026','30 set 2026','72%']];
  return `<div class="template-grid">${cohorts.map(([name,people,start,end,progress])=>`<article class="content-card template-card" style="min-height:180px"><div class="mission-card-top"><span class="path-icon">${svgIcon('user')}</span><span class="status-chip green">ACTIVE</span></div><h3>${name}</h3><p>${people} partecipanti · ${start} → ${end}</p><div class="unlock-progress"><div><span>Progresso medio</span><b>${progress}</b></div><div class="progress-bar"><i style="width:${progress}"></i></div></div><small>Manager: Martina Romano · Mentor assegnato</small></article>`).join('')}</div>`;
}

function settingsTemplate() {
  return `<div class="settings-layout"><nav class="content-card settings-nav"><button class="active">Branding</button><button>Terminologia</button><button>Gamification</button><button>Notifiche</button><button>Localizzazione</button><button>Security & SSO</button></nav><article class="content-card settings-section"><h2>Branding e white label</h2><p>Personalizza l'esperienza per la tua organizzazione.</p><div class="setting-row"><span class="setting-copy"><strong>Nome piattaforma</strong><span>Visualizzato nella navigazione e nelle email</span></span><div class="field" style="margin:0;width:220px"><input value="Evolvi Academy"></div></div><div class="setting-row"><span class="setting-copy"><strong>Colore principale</strong><span>Accent per CTA, progressi e nodi disponibili</span></span><span class="color-options"><button class="color-option active" data-color="amber" style="--swatch:#f5a524"></button><button class="color-option" data-color="blue" style="--swatch:#5aa7ff"></button><button class="color-option" data-color="purple" style="--swatch:#a683ff"></button><button class="color-option" data-color="green" style="--swatch:#69c795"></button></span></div><div class="setting-row"><span class="setting-copy"><strong>Terminologia gamificata</strong><span>Usa “Mission”, “Journey” e “Player” nell'interfaccia</span></span><button class="toggle on"><i></i></button></div><div class="setting-row"><span class="setting-copy"><strong>Leaderboard</strong><span>Mostra classifiche XP individuali e di team</span></span><button class="toggle"><i></i></button></div><div class="setting-row"><span class="setting-copy"><strong>Fog of War</strong><span>Nasconde parzialmente i rami non ancora raggiungibili</span></span><button class="toggle on"><i></i></button></div><div class="setting-row"><span class="setting-copy"><strong>Lingua predefinita</strong><span>Gli utenti possono modificarla dal profilo</span></span><div class="field" style="margin:0;width:150px"><select><option>Italiano</option><option>English</option></select></div></div></article></div>`;
}

function builderTemplate() {
  return `<div class="builder-shell"><aside class="builder-tools"><div class="builder-panel-title"><span>NODE LIBRARY</span></div><div class="builder-tool-group"><span>LEARNING</span><button class="node-tool" data-add-node="Training" data-icon="book">${svgIcon('book')} Training</button><button class="node-tool" data-add-node="Video" data-icon="video">${svgIcon('video')} Video</button><button class="node-tool" data-add-node="Quiz" data-icon="quiz">${svgIcon('quiz')} Quiz</button><button class="node-tool" data-add-node="Assignment" data-icon="book">${svgIcon('book')} Assignment</button></div><div class="builder-tool-group"><span>EXPERIENCE</span><button class="node-tool" data-add-node="Workshop" data-icon="user">${svgIcon('user')} Workshop</button><button class="node-tool" data-add-node="Challenge" data-icon="flame">${svgIcon('flame')} Challenge</button><button class="node-tool" data-add-node="Assessment" data-icon="target">${svgIcon('target')} Assessment</button></div><div class="builder-tool-group"><span>PROGRESSION</span><button class="node-tool" data-add-node="Milestone" data-icon="flag">${svgIcon('flag')} Milestone</button><button class="node-tool" data-add-node="Specialization" data-icon="branch">${svgIcon('branch')} Specialization</button><button class="node-tool" data-add-node="Role" data-icon="award">${svgIcon('award')} Role destination</button></div></aside><div class="builder-canvas" id="builder-canvas"><svg class="builder-lines" id="builder-lines"></svg><div id="builder-nodes"></div></div><aside class="builder-inspector"><div class="builder-panel-title"><span>NODE INSPECTOR</span></div><div class="builder-inspector-content" id="builder-inspector-content"></div></aside></div>`;
}

function getFeature(section) {
  const features = {
    dashboard:['PLAYER OVERVIEW','Bentornata, Alessia','La prossima missione e i tuoi progressi, a colpo d’occhio.',dashboardTemplate,''],
    missions:['QUEST LOG','Missioni','Obiettivi attivi, side quest e sfide della settimana.',missionsTemplate,'<button class="ghost-action">FILTRA</button>'],
    skills:['SKILL PROFILE','Competenze','Scopri cosa stai sviluppando e quali skill potenziare.',skillsTemplate,'<button class="ghost-action">ESPORTA PROFILO</button>'],
    achievements:['ACHIEVEMENT COLLECTION','Traguardi','Ogni badge racconta una tappa della tua crescita.',achievementsTemplate,'<button class="ghost-action">CONDIVIDI PROFILO</button>'],
    profile:['PLAYER PROFILE','Il mio profilo','La tua identità professionale, le certificazioni e la role readiness.',profileTemplate,'<button class="ghost-action">MODIFICA PROFILO</button>'],
    'manager-dashboard':['MANAGER OVERVIEW','Buongiorno, Martina','Progressi, rischi e opportunità di crescita del tuo team.',teamTemplate,'<button class="solid-action">ASSEGNA TRAINING</button>'],
    team:['PEOPLE DEVELOPMENT','Il mio team','Segui la progressione e intervieni dove serve.',teamTemplate,'<button class="ghost-action">FILTRA TEAM</button><button class="solid-action">ASSEGNA TRAINING</button>'],
    'team-map':['TEAM PROGRESSION','Team Map','Visualizza dove si trovano le persone lungo il percorso.',teamMapTemplate,'<button class="ghost-action">Product Team⌄</button>'],
    analytics:['LEARNING INTELLIGENCE','Analytics','Dai dati alle decisioni per migliorare percorsi e competenze.',analyticsTemplate,'<button class="ghost-action">ULTIMI 6 MESI</button><button class="solid-action">ESPORTA REPORT</button>'],
    'admin-dashboard':['LEARNING MANAGEMENT','Dashboard amministrativa','Gestisci contenuti, persone e performance formative.',adminDashboardTemplate,'<button class="solid-action" data-action="builder">+ CREA PERCORSO</button>'],
    paths:['PATH MANAGEMENT','Percorsi formativi','Crea, versiona e pubblica journey di crescita professionale.',pathsTemplate,'<button class="ghost-action">IMPORTA</button><button class="solid-action" data-action="builder">+ NUOVO PERCORSO</button>'],
    builder:['VISUAL PATH BUILDER','Digital Product Academy','Versione 3 · Draft salvato 2 minuti fa',builderTemplate,'<button class="ghost-action">ANTEPRIMA</button><button class="ghost-action" data-action="save">SALVA DRAFT</button><button class="solid-action" data-action="publish">PUBBLICA</button>'],
    library:['CONTENT MANAGEMENT','Training Library','Gestisci tutti i contenuti riutilizzabili nei percorsi.',libraryTemplate,'<button class="solid-action">+ NUOVO CONTENUTO</button>'],
    users:['PEOPLE MANAGEMENT','Utenti','Assegna percorsi, ruoli e cohort alle persone.',usersTemplate,'<button class="ghost-action">IMPORTA CSV</button><button class="solid-action">+ AGGIUNGI UTENTE</button>'],
    cohorts:['COHORT MANAGEMENT','Cohort','Organizza gruppi, scadenze, manager e mentor.',cohortsTemplate,'<button class="solid-action">+ NUOVA COHORT</button>'],
    settings:['ORGANIZATION','Impostazioni','Configura branding, terminologia e regole della piattaforma.',settingsTemplate,'<button class="solid-action" data-action="save">SALVA MODIFICHE</button>']
  };
  return features[section] || features.dashboard;
}

function renderNavigation() {
  const nav = document.getElementById('primary-nav');
  nav.innerHTML = navConfigs[activeRole].map(([section,icon,label,count]) => `<button class="nav-item ${section===currentSection?'active':''}" data-section="${section}">${svgIcon(icon)}<span>${label}</span>${count?`<b class="nav-count">${count}</b>`:''}</button>`).join('');
  document.querySelector('.streak-card').style.display = activeRole === 'admin' ? 'none' : '';
  const profileLink = document.querySelector('.profile-link');
  profileLink.style.display = activeRole === 'admin' ? 'none' : '';
  profileLink.dataset.section = 'profile';
}

function navigateTo(section) {
  currentSection = section;
  const isJourney = section === 'journey';
  const journeyView = document.getElementById('journey-view');
  const featureView = document.getElementById('feature-view');
  journeyView.hidden = !isJourney;
  featureView.hidden = isJourney;
  journeyView.classList.toggle('active',isJourney);
  featureView.classList.toggle('active',!isJourney);
  featureView.classList.toggle('builder-page',section==='builder');
  if (isJourney) {
    document.getElementById('page-area').textContent = activeRole === 'manager' ? 'Manager' : 'La mia formazione';
    document.getElementById('page-context').textContent = 'Digital Product Academy';
    setTimeout(() => setTransform(),20);
  } else {
    const [eyebrow,title,subtitle,template,actions] = getFeature(section);
    document.getElementById('feature-eyebrow').textContent = eyebrow;
    document.getElementById('feature-title').textContent = title;
    document.getElementById('feature-subtitle').textContent = subtitle;
    document.getElementById('feature-actions').innerHTML = actions;
    document.getElementById('feature-content').innerHTML = template();
    document.getElementById('page-area').textContent = activeRole === 'admin' ? 'Administration' : activeRole === 'manager' ? 'Manager workspace' : 'La mia formazione';
    document.getElementById('page-context').textContent = title;
    featureView.scrollTop = 0;
    if (section === 'builder') setTimeout(initBuilder,0);
  }
  renderNavigation();
  document.getElementById('role-popover').hidden = true;
  history.replaceState(null,'',`#/${activeRole}/${section}`);
}

function changeRole(role) {
  activeRole = role;
  document.getElementById('active-role-label').textContent = role === 'learner' ? 'Learner · Product Designer' : role === 'manager' ? 'Manager · Product Team' : 'Administrator · Learning Manager';
  document.querySelectorAll('[data-role]').forEach(button => button.classList.toggle('active',button.dataset.role===role));
  navigateTo(role === 'learner' ? 'dashboard' : role === 'manager' ? 'manager-dashboard' : 'admin-dashboard');
  showToast('Prospettiva aggiornata',role === 'learner' ? 'Vista Learner attiva' : role === 'manager' ? 'Vista Manager attiva' : 'Vista Administrator attiva');
}

function renderBuilderNodes() {
  const layer = document.getElementById('builder-nodes'); if (!layer) return;
  layer.innerHTML = builderNodes.map(node => `<div class="builder-node ${node.id===selectedBuilderNode?'selected':''}" data-builder-id="${node.id}" style="left:${node.x}px;top:${node.y}px"><i class="builder-handle in"></i><span class="builder-node-icon">${svgIcon(node.icon)}</span><span class="builder-node-copy"><strong>${node.title}</strong><span>${node.type}</span></span><i class="builder-handle out"></i></div>`).join('');
  layer.querySelectorAll('.builder-node').forEach(element => {
    element.addEventListener('pointerdown',event => startBuilderDrag(event,element.dataset.builderId));
    element.addEventListener('click',event => { event.stopPropagation(); selectedBuilderNode=element.dataset.builderId; renderBuilderNodes(); renderBuilderInspector(); });
  });
  renderBuilderEdges();
}

function renderBuilderEdges() {
  const canvas=document.getElementById('builder-canvas'); const svg=document.getElementById('builder-lines'); if(!canvas||!svg)return;
  svg.setAttribute('viewBox',`0 0 ${canvas.clientWidth} ${canvas.clientHeight}`);
  svg.innerHTML=builderEdges.map(([fromId,toId])=>{const from=builderNodes.find(n=>n.id===fromId),to=builderNodes.find(n=>n.id===toId);if(!from||!to)return'';const bend=Math.max(18,Math.min(65,(to.x-from.x-134)*.45));return `<path class="builder-edge ${fromId==='b3'?'active':''}" d="M ${from.x+67} ${from.y} C ${from.x+67+bend} ${from.y}, ${to.x-67-bend} ${to.y}, ${to.x-67} ${to.y}"/>`;}).join('');
}

function renderBuilderInspector() {
  const host=document.getElementById('builder-inspector-content'); if(!host)return; const node=builderNodes.find(n=>n.id===selectedBuilderNode)||builderNodes[0];
  host.innerHTML=`<div class="inspector-preview"><span class="builder-node-icon">${svgIcon(node.icon)}</span><div><strong>${node.title}</strong><span>${node.type} node</span></div></div><div class="field"><label>Titolo nodo</label><input id="inspector-title" value="${node.title}"></div><div class="field"><label>Descrizione</label><textarea>Definisci obiettivi, contenuti e risultato atteso della missione.</textarea></div><div class="inspector-two-col"><div class="field"><label>XP reward</label><input type="number" value="150"></div><div class="field"><label>Durata</label><input value="45 min"></div></div><div class="field"><label>Stato iniziale</label><select><option>Locked</option><option>Available</option><option>Optional</option></select></div><div class="field"><label>Prerequisiti</label><div class="rule-chip"><span>Product Fundamentals</span><button>×</button></div></div><div class="field"><label>Regola di sblocco</label><select><option>All prerequisites (AND)</option><option>Any prerequisite (OR)</option><option>Manager approval</option></select></div><button class="ghost-action" style="width:100%">+ AGGIUNGI SKILL</button>`;
  document.getElementById('inspector-title').addEventListener('input',event=>{node.title=event.target.value;const title=document.querySelector(`[data-builder-id="${node.id}"] strong`);if(title)title.textContent=node.title;});
}

function startBuilderDrag(event,id) {
  if(event.button!==0)return; event.preventDefault(); selectedBuilderNode=id; const node=builderNodes.find(n=>n.id===id); const canvas=document.getElementById('builder-canvas'); const rect=canvas.getBoundingClientRect();
  const move=moveEvent=>{node.x=Math.max(72,Math.min(canvas.clientWidth-72,moveEvent.clientX-rect.left));node.y=Math.max(55,Math.min(canvas.clientHeight-40,moveEvent.clientY-rect.top));const el=document.querySelector(`[data-builder-id="${id}"]`);if(el){el.style.left=`${node.x}px`;el.style.top=`${node.y}px`;}renderBuilderEdges();};
  const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);renderBuilderNodes();renderBuilderInspector();};
  window.addEventListener('pointermove',move); window.addEventListener('pointerup',up);
}

function initBuilder() {
  renderBuilderNodes(); renderBuilderInspector();
  document.querySelectorAll('[data-add-node]').forEach(button=>button.addEventListener('click',()=>{const id=`b${Date.now()}`;builderNodes.push({id,x:520+Math.random()*100,y:250+Math.random()*100,title:`Nuovo ${button.dataset.addNode}`,type:button.dataset.addNode,icon:button.dataset.icon});selectedBuilderNode=id;renderBuilderNodes();renderBuilderInspector();showToast('Nodo aggiunto',`${button.dataset.addNode} aggiunto alla mappa`);}));
  document.getElementById('builder-canvas').addEventListener('click',()=>document.querySelectorAll('.builder-node').forEach(n=>n.classList.remove('selected')));
}

document.querySelector('.sidebar').addEventListener('click',event=>{
  const item=event.target.closest('[data-section]'); if(item) navigateTo(item.dataset.section);
});

document.getElementById('feature-view').addEventListener('click',event=>{
  const jump=event.target.closest('[data-node-jump]');
  if(jump){navigateTo('journey');setTimeout(()=>{switchToMap();openNode(jump.dataset.nodeJump);focusNode(jump.dataset.nodeJump,.85);},40);return;}
  const filter=event.target.closest('.filter-button');
  if(filter){filter.parentElement.querySelectorAll('.filter-button').forEach(button=>button.classList.remove('active'));filter.classList.add('active');return;}
  const toggle=event.target.closest('.toggle'); if(toggle){toggle.classList.toggle('on');return;}
  const color=event.target.closest('[data-color]');
  if(color){const colors={amber:['#f5a524','245, 165, 36'],blue:['#5aa7ff','90, 167, 255'],purple:['#a683ff','166, 131, 255'],green:['#69c795','105, 199, 149']};document.documentElement.style.setProperty('--accent',colors[color.dataset.color][0]);document.documentElement.style.setProperty('--accent-rgb',colors[color.dataset.color][1]);document.querySelectorAll('[data-color]').forEach(c=>c.classList.toggle('active',c===color));showToast('Brand aggiornato','Nuovo colore applicato in anteprima');return;}
  const action=event.target.closest('[data-action]')?.dataset.action;
  if(!action)return;
  if(action==='open-journey'){navigateTo('journey');setTimeout(()=>{openNode('discovery');focusNode('discovery',.82);},30);}
  else if(action==='coach') document.getElementById('coach-popover').hidden=false;
  else if(action==='celebrate') document.getElementById('celebration-modal').hidden=false;
  else if(['missions','achievements','paths','builder'].includes(action)) navigateTo(action);
  else if(action==='publish') showToast('Percorso inviato in review','La versione 3 è pronta per l’approvazione');
  else if(action==='save') showToast('Modifiche salvate','Draft aggiornato pochi secondi fa');
  else if(action==='template') showToast('Template duplicato','Una nuova bozza è pronta nel Path Builder');
  else if(action==='member') showToast('Profilo team member','Vista individuale caricata in modalità demo');
});

document.getElementById('role-menu-button').addEventListener('click',event=>{event.stopPropagation();const popover=document.getElementById('role-popover');popover.hidden=!popover.hidden;});
document.querySelectorAll('[data-role]').forEach(button=>button.addEventListener('click',()=>changeRole(button.dataset.role)));
document.addEventListener('click',event=>{if(!event.target.closest('#role-popover,#role-menu-button'))document.getElementById('role-popover').hidden=true;});
document.getElementById('notification-button').addEventListener('click',()=>document.getElementById('notification-drawer').hidden=false);
document.getElementById('close-notifications').addEventListener('click',()=>document.getElementById('notification-drawer').hidden=true);
document.querySelector('.drawer-action').addEventListener('click',()=>{document.querySelectorAll('.notification-list .unread').forEach(item=>item.classList.remove('unread'));showToast('Notifiche aggiornate','Tutto segnato come letto');});
document.getElementById('close-celebration').addEventListener('click',()=>document.getElementById('celebration-modal').hidden=true);
document.getElementById('celebration-action').addEventListener('click',()=>{document.getElementById('celebration-modal').hidden=true;navigateTo('journey');});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){document.getElementById('role-popover').hidden=true;document.getElementById('notification-drawer').hidden=true;document.getElementById('celebration-modal').hidden=true;}});

const hashMatch=location.hash.match(/^#\/(learner|manager|admin)\/([\w-]+)$/);
if(hashMatch){activeRole=hashMatch[1];document.getElementById('active-role-label').textContent=activeRole==='learner'?'Learner · Product Designer':activeRole==='manager'?'Manager · Product Team':'Administrator · Learning Manager';document.querySelectorAll('[data-role]').forEach(button=>button.classList.toggle('active',button.dataset.role===activeRole));navigateTo(hashMatch[2]);}
else { renderNavigation(); }
