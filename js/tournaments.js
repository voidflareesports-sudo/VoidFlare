/* Zakładka Turnieje: lista, drabinka, drużyny, pula zawodników, widok szczegółów. */
/* ===== zakładka Turnieje ===== */
let TSEL=null,TTEAM=null,TMT="VFX",CSEL=[],CSCOPE="t",LASTP=null,POOL=[],TEAMS=[];
const tStatus=t=>t.status==="done"?"Zakończony":t.status==="live"?"W trakcie":"Nadchodzący";
const tm=(n,s,st)=>`<div class="bt${n==="VFX"?" us":""}${st?" "+st:""}"><span>${esc(n||"TBD")}</span><b>${s==null?"–":s}</b></div>`;
function bracketHTML(t){
 if(!t.rounds||!t.rounds.length)return '<p class="mut">Drabinka pojawi się tutaj, gdy dodasz rundy w DATA.tournaments → rounds.</p>';
 return `<div class="br">`+t.rounds.map(r=>`<div class="bc"><h4 class="tt">${esc(r.name)}</h4><div class="bm">`+r.matches.map(m=>{const has=m.sa!=null&&m.sb!=null&&m.sa!==m.sb,wa=has&&m.sa>m.sb,wb=has&&m.sb>m.sa;
  return `<div class="bx">${tm(m.a,m.sa,has?(wa?"w":"l"):"")}${tm(m.b,m.sb,has?(wb?"w":"l"):"")}${m.date?`<div class="mut" style="font-size:12px;padding:4px 10px 2px">${fmt(m.date)}</div>`:""}</div>`}).join("")+`</div></div>`).join("")+`</div>`}
const teamsOf=t=>{const s=new Set(["VFX"]);(t.rounds||[]).forEach(r=>r.matches.forEach(m=>{if(m.a)s.add(m.a);if(m.b)s.add(m.b)}));DATA.matches.forEach(m=>{if(m.tournament===t.name){if(m.opp)s.add(m.opp);if(m.neutral&&m.home)s.add(m.home)}});return[...s]};
/* mecze w turnieju: wybór drużyny (góra) + wszystkie mecze (dół); mecz VFX rysowany jak mecz neutralny (zwycięzca na zielono) */
const asN=m=>m.neutral?m:{...m,neutral:true,home:"VFX"};
const inM=(m,t)=>m.neutral?(m.home===t||m.opp===t):(t==="VFX"||m.opp===t);
const mcard=m=>`<div class="card"><b>${esc(m.neutral?m.home:"VFX")} vs ${esc(m.opp)}</b><div class="mut">${fmt(m.date)}</div></div>`;
const mlist=a=>{if(!a.length)return '<p class="mut">Brak meczów przypisanych do tego turnieju.</p>';
 const up=a.filter(m=>m.status!=="done").sort((x,y)=>new Date(x.date)-new Date(y.date)),dn=a.filter(m=>m.status==="done").sort((x,y)=>new Date(y.date)-new Date(x.date));
 return `<div class="grid">${up.map(mcard).join("")}${dn.map(m=>res(asN(m))).join("")}</div>`};
const hasT=t=>DATA.matches.some(m=>m.status==="done"&&m.tournament===t.name&&(m.games||[]).length);
const shown=e=>e.vfx?baseNick(e.nick):e.nick;
/* pula zawodników: gotowe wpisy z bazy (DATA.pool, db/build.py) – tu tylko wybór drużyn i filtr składu turnieju */
function poolFor(t,scope){return poolGen(teamsOf(t),scope==="t"?t.name:null,t.roster)}
function poolGen(teams,tn,roster){return teams.flatMap(team=>poolOf(tn).filter(e=>e.team===team&&(!roster||!e.vfx||roster.includes(baseNick(e.nick)))))}
const pcard=(e,idx)=>{const sp=sig(e);
 return `<article class="card pl" tabindex="0" role="button" data-pp="${idx}">${av(e)}<div class="role">${esc(e.role)}</div><div class="nick">${esc(e.nick)}</div><div class="sig">Najczęściej wybierany</div><div class="sp">${sp}</div><div class="role" style="margin-top:8px;font-size:12px">Statystyki →</div></article>`};
function renderT(){const L=$("#tl"),D=$("#td");if(!L)return;const T=DATA.tournaments||[];
 if(TSEL===null||!T[TSEL]){TSEL=null;D.hidden=true;L.hidden=false;
  L.innerHTML=T.length?`<div class="grid g3">${T.map((t,i)=>`<article class="card pl" tabindex="0" role="button" data-ts="${i}"><div class="role">${tStatus(t)}</div><div class="nick" style="font-size:20px">${esc(t.name)}</div><div class="mut">${t.date?fmt(t.date,true):""}${t.format?" · "+esc(t.format):""}</div><div class="role" style="margin-top:8px;font-size:12px">Drabinka i skład →</div></article>`).join("")}</div>`:'<p class="mut">Brak turniejów. Dodaj je w DATA.tournaments.</p>';return}
 const t=T[TSEL];L.hidden=true;D.hidden=false;TEAMS=teamsOf(t);POOL=poolFor(t,CSCOPE);
 const all=DATA.matches.filter(m=>m.tournament===t.name);if(!TEAMS.includes(TMT))TMT="VFX";const mine=all.filter(m=>inM(m,TMT));
 const chip=(at,on,tx)=>`<button type="button" class="chip${on?" on":""}" ${at}>${tx}</button>`;
 const teams=TEAMS.map((n,i)=>{const c=POOL.filter(e=>e.team===n).length;
  return `<article class="card pl${TTEAM===n?" on":""}" tabindex="0" role="button" aria-expanded="${TTEAM===n}" data-tt="${i}"><div class="nick" style="font-size:18px;margin:0 0 6px">${esc(n)}</div><div class="mut">${c?c+" zawodników":"Brak danych o składzie"}</div></article>`}).join("");
 const tp=TTEAM&&TEAMS.includes(TTEAM)?POOL.map((e,i)=>[e,i]).filter(([e])=>e.team===TTEAM):null;
 const panel=tp?`<h4 class="tt" style="margin-top:22px"><span>Skład</span> <span>${esc(TTEAM)}</span></h4>`+(tp.length?`<div class="grid g5">${tp.map(([e,i])=>pcard(e,i)).join("")}</div>`:'<p class="mut">Brak danych o zawodnikach tej drużyny.</p>'):'<p class="mut" style="margin-top:14px">Kliknij drużynę, aby zobaczyć jej zawodników.</p>';
 D.innerHTML=`<button type="button" class="btn ghost" data-ts="back">← Wszystkie turnieje</button><h3 class="disp" style="font-size:28px;margin:22px 0 4px">${esc(t.name)}</h3><div class="mut"><span>${tStatus(t)}</span>${t.date?" · "+fmt(t.date,true):""}${t.format?" · "+esc(t.format):""}</div>
 <h4 class="tt" style="margin-top:28px">Drabinka</h4>${bracketHTML(t)}
 <h4 class="tt" style="margin-top:28px">Drużyny w turnieju</h4>
 <div class="chips" style="align-items:center;margin-bottom:14px"><span class="mut">Statystyki z:</span>${chip('data-sc="t"',CSCOPE==="t","Ten turniej")}${chip('data-sc="all"',CSCOPE==="all","Wszystkie gry")}</div>
 <div class="grid g5">${teams}</div>${panel}
 <h4 class="tt" style="margin-top:34px"><span>Mecze drużyny</span> <span>${esc(TMT)}</span></h4>
 <div class="chips" style="align-items:center;margin-bottom:14px"><span class="mut">Wybierz drużynę:</span>${TEAMS.map((n,i)=>chip(`data-mt="${i}"`,TMT===n,esc(n))).join("")}</div>${mlist(mine)}
 <h4 class="tt" style="margin-top:34px">Wszystkie mecze w turnieju</h4>${mlist(all)}`}
