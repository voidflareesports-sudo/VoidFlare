/* Wypełnianie statycznych sekcji: social, skład, partnerzy, osiągnięcia, rekrutacja, liczniki meczów. */
const socials=DATA.social.map(([n,s,u])=>`<a href="${u}" aria-label="${n}" target="_blank" rel="noopener">${ICONS[s]}</a>`).join("");
$("#soc").innerHTML=socials;$("#soc2").innerHTML=socials;
$("#mk").href=DATA.mediaKit;
$("#rank").textContent=DATA.minRank;$("#avail").textContent=DATA.availability;
let RSEL=0,RTEAM=null,RIV=[],RPOOL=[];
const rcard=(e,i)=>{const sp=sig(e);
 return `<article class="card pl" tabindex="0" role="button" data-rp="${i}">${av(e)}<div class="role">${esc(e.role)}</div><div class="nick">${esc(e.nick)}</div><div class="sig">Najczęściej wybierany</div><div class="sp">${sp}</div><div class="role" style="margin-top:8px;font-size:12px">Statystyki →</div></article>`};
/* zakładka Roster: własne składy (DATA.rosters) + drużyny rywali z rozegranych meczów (gracze z tabel przeciwnika) */
function renderRoster(){const r=DATA.rosters[RSEL];
 RIV=[...new Set(DATA.matches.filter(m=>m.status==="done"&&(m.games||[]).length).flatMap(m=>m.neutral?[m.home,m.opp]:[m.opp]).filter(Boolean))];
 const chip=(at,on,t)=>`<button type="button" class="chip${on?" on":""}" ${at}>${esc(t)}</button>`;
 $("#rtabs").innerHTML=(DATA.rosters.length>1||RIV.length)?`<div class="chips" style="align-items:center"><span class="mut">Rosters</span>${DATA.rosters.map((x,i)=>chip(`data-rs="${i}"`,RTEAM===null&&i===RSEL,x.name)).join("")}${RIV.map((t,i)=>chip(`data-rt="${i}"`,RTEAM===t,t)).join("")}</div>`:"";
 const own=RTEAM===null;
 if(own)$("#fullRoster").innerHTML=r.players.map(card).join("");
 else{RPOOL=poolGen([RTEAM],null,null);$("#fullRoster").innerHTML=RPOOL.length?RPOOL.map(rcard).join(""):'<p class="mut">Brak danych o graczach tej drużyny.</p>'}}
renderRoster();
$("#pt").innerHTML=DATA.partners.length?DATA.partners.map(p=>`<a class="slot" href="${p.url}" target="_blank" rel="noopener">${esc(p.name)}</a>`).join(""):Array(4).fill('<div class="slot">Miejsce na logo</div>').join("");
$("#ach").innerHTML=DATA.achievements.length?DATA.achievements.map(a=>`<div class="card" style="margin-bottom:10px"><b>${esc(a.place)}</b> ${esc(a.name)}</div>`).join(""):'<p class="mut">Brak wpisów. Dodaj je w DATA.achievements.</p>';
const done=DATA.matches.filter(m=>m.status==="done"&&!m.neutral).sort((a,b)=>new Date(b.date)-new Date(a.date));
const upc=DATA.matches.filter(m=>m.status!=="done"&&!m.neutral&&new Date(m.date)>Date.now()).sort((a,b)=>new Date(a.date)-new Date(b.date));
const wins=done.filter(m=>m.us>m.them).length;
$("#mc").textContent=done.length;$("#wr").textContent=done.length?Math.round(wins/done.length*100)+"%":"—";
